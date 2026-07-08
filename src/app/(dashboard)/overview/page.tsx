"use client";

import React, { useMemo, useState } from "react";
import { useClients } from "@/hooks/useClients";
import { useRevenue } from "@/hooks/useRevenue";
import {
  TrendingUp, Users, DollarSign, Activity,
  ArrowUpRight, ArrowDownRight, RefreshCw, Loader2,
} from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

const RevenueLineChart = dynamic(
  () => import("@/components/overview/RevenueLineChart"),
  { ssr: false, loading: () => <div className="h-full w-full flex items-center justify-center"><Loader2 className="h-5 w-5 animate-spin text-[#0A1929]" /></div> }
);

export default function OverviewPage() {
  const { data: clients, isLoading: lc, refetch: rc } = useClients();
  const { data: revenueEvents, isLoading: lr, refetch: rr } = useRevenue();
  const loading = lc || lr;
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([rc(), rr()]);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 700);
  };

  const metrics = useMemo(() => {
    if (!clients || !revenueEvents) return { mrr: 0, activeClients: 0, ltv: 0, growth: 12.5 };
    const active = clients.filter(c => c.status === "active");
    const mrr = active.reduce((s, c) => s + Number(c.monthly_revenue), 0);
    const ltv = revenueEvents.reduce((s, e) => s + e.amount, 0);
    const mid = Math.floor(revenueEvents.length / 2);
    const recent = revenueEvents.slice(mid).reduce((s, e) => s + e.amount, 0);
    const past = revenueEvents.slice(0, mid).reduce((s, e) => s + e.amount, 0);
    const growth = past > 0 ? ((recent - past) / past) * 100 : 14.8;
    return { mrr, activeClients: active.length, ltv, growth: parseFloat(growth.toFixed(1)) };
  }, [clients, revenueEvents]);

  const chartData = useMemo(() => {
    if (!revenueEvents) return [];
    const groups: Record<string, number> = {};
    revenueEvents.forEach(e => {
      const label = new Date(e.occurred_on).toLocaleString("en-US", { month: "short", year: "2-digit" });
      groups[label] = (groups[label] || 0) + e.amount;
    });
    return Object.entries(groups).map(([month, revenue]) => ({ month, revenue: Math.round(revenue) })).slice(-6);
  }, [revenueEvents]);

  const recentTx = useMemo(() =>
    revenueEvents ? [...revenueEvents].sort((a, b) => new Date(b.occurred_on).getTime() - new Date(a.occurred_on).getTime()).slice(0, 5) : []
    , [revenueEvents]);

  const recentClients = useMemo(() => clients?.slice(0, 5) ?? [], [clients]);

  if (loading) return (
    <div className="h-[80vh] flex flex-col items-center justify-center gap-3">
      <Loader2 className="h-7 w-7 animate-spin text-[#0A1929]" />
      <p className="text-[13px] text-slate-500">Loading metrics…</p>
    </div>
  );

  const kpis = [
    {
      label: "Monthly Recurring Revenue",
      value: formatCurrency(metrics.mrr),
      icon: DollarSign,
      change: "+8.2%",
      positive: true,
      accent: "from-[#2563EB]/25 to-transparent",
      iconColor: "text-[#2563EB]",
      iconBg: "bg-[#2563EB]/10 border-[#2563EB]/20",
    },
    {
      label: "Active Client Roster",
      value: String(metrics.activeClients),
      icon: Users,
      change: "+1 this week",
      positive: true,
      accent: "from-[#06B6D4]/20 to-transparent",
      iconColor: "text-[#06B6D4]",
      iconBg: "bg-[#06B6D4]/10 border-[#06B6D4]/20",
    },
    {
      label: "Total Transaction Volume",
      value: formatCurrency(metrics.ltv),
      icon: Activity,
      change: metrics.growth >= 0 ? `+${metrics.growth}%` : `${metrics.growth}%`,
      positive: metrics.growth >= 0,
      accent: "from-[#0A1929]/20 to-transparent",
      iconColor: "text-[#0A1929]",
      iconBg: "bg-[#0A1929]/10 border-[#0A1929]/20",
    },
    {
      label: "Growth Index",
      value: `+${metrics.growth}%`,
      icon: TrendingUp,
      change: "Best performing period",
      positive: true,
      accent: "from-[#0A1929]/20 to-transparent",
      iconColor: "text-[#0A1929]",
      iconBg: "bg-[#0A1929]/10 border-[#0A1929]/20",
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#0A1929] mb-1">
            Dashboard Workspace
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            Analytics Overview
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track real-time MRR aggregates, roster allocations, and client transaction growth.
          </p>
        </div>
        <button
          onClick={handleRefresh}
          className="btn-secondary btn-sm flex items-center gap-2 self-start sm:self-auto"
        >
          <RefreshCw className={cn("h-3.5 w-3.5", isRefreshing && "animate-spin text-[#06B6D4]")} />
          <span>Refresh Data</span>
        </button>
      </div>

      <div className={cn(
        "space-y-8 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        isRefreshing ? "blur-md opacity-25 scale-[0.985] pointer-events-none" : "blur-0 opacity-100 scale-100"
      )}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal-stagger">
          {kpis.map(({ label, value, icon: Icon, change, positive, accent, iconColor, iconBg }) => (
            <div key={label} className="stat-card reveal-on-scroll">
              <div className={`absolute top-0 left-0 right-0 h-20 bg-gradient-to-b ${accent} opacity-20 rounded-t-2xl pointer-events-none`} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 leading-tight max-w-[130px]">
                    {label}
                  </p>
                  <div className={`h-8.5 w-8.5 rounded-xl ${iconBg} border flex items-center justify-center flex-shrink-0 shadow-sm`}>
                    <Icon className={`h-4 w-4 ${iconColor}`} />
                  </div>
                </div>
                <p className="text-[26px] font-extrabold text-slate-900 font-display leading-none mb-3">
                  {value}
                </p>
                <div className="flex items-center gap-1.5">
                  <span className={`inline-flex items-center gap-0.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${positive
                    ? "bg-[#2563EB]/10 text-[#2563EB] border border-[#2563EB]/20"
                    : "bg-red-500/10 text-red-400 border border-red-500/20"
                    }`}>
                    {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                    {change}
                  </span>
                  <span className="text-[10px] text-slate-500">vs last month</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="card rounded-2xl p-6 lg:col-span-2 flex flex-col relative overflow-hidden reveal-on-scroll">
            <div className="absolute top-0 right-0 w-[300px] h-[150px] bg-[#0A1929]/5 blur-[50px] pointer-events-none rounded-full" />
            <div className="mb-6 relative z-10">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#0A1929] mb-0.5">Performance Index</p>
              <h3 className="text-lg font-bold text-slate-900 font-display">Revenue Growth</h3>
              <p className="text-xs text-slate-500 mt-1">Processed monthly cash flow transactions</p>
            </div>
            <div className="flex-1 min-h-[300px] relative z-10">
              <RevenueLineChart data={chartData} />
            </div>
          </div>

          <div className="card rounded-2xl p-6 flex flex-col relative overflow-hidden reveal-on-scroll">
            <div className="absolute top-0 right-0 w-[200px] h-[100px] bg-[#06B6D4]/5 blur-[40px] pointer-events-none rounded-full" />
            <div className="mb-6 relative z-10">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#0A1929] mb-0.5">Activity Logger</p>
              <h3 className="text-lg font-bold text-slate-900 font-display">Recent Payments</h3>
              <p className="text-xs text-slate-500 mt-1">Latest revenue transaction events</p>
            </div>
            <div className="space-y-4 flex-1 relative z-10">
              {recentTx.map(tx => (
                <div key={tx.id} className="flex items-center justify-between py-3 border-b border-slate-200/70 last:border-0 hover:bg-slate-100/60 px-1 rounded-lg transition-colors">
                  <div>
                    <p className="text-xs font-bold text-slate-800">{tx.source}</p>
                    <p className="text-[10px] text-slate-500 mt-1">{formatDate(tx.occurred_on)}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#0E7490] tabular-nums">
                    +{formatCurrency(tx.amount)}
                  </span>
                </div>
              ))}
              {recentTx.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-xs text-slate-500">No revenue events logged yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="card rounded-2xl p-6 relative overflow-hidden reveal-on-scroll">
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#0A1929] mb-0.5">Client list</p>
              <h3 className="text-lg font-bold text-slate-900 font-display">Latest Registry Additions</h3>
            </div>
            <div className="space-y-4">
              {recentClients.map(c => (
                <div key={c.id} className="flex items-center justify-between py-3 border-b border-slate-200/70 last:border-0 hover:bg-slate-100/60 px-1.5 rounded-lg transition-colors">
                  <div className="min-w-0 mr-3">
                    <p className="text-xs font-bold text-slate-800 truncate">{c.name}</p>
                    <p className="text-[10px] text-slate-500 mt-1 truncate">{c.email || "No email address registered"}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs font-extrabold text-slate-800 tabular-nums">
                      {c.monthly_revenue > 0 ? formatCurrency(c.monthly_revenue) : "—"}
                    </span>
                    <span className={`badge ${c.status === "active" ? "badge-active" : c.status === "inactive" ? "badge-inactive" : "badge-lead"}`}>
                      {c.status}
                    </span>
                  </div>
                </div>
              ))}
              {recentClients.length === 0 && (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-xs text-slate-500">No client records found.</p>
                </div>
              )}
            </div>
          </div>

          <div className="card rounded-2xl p-6 relative overflow-hidden reveal-on-scroll">
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#0A1929] mb-0.5">Pipeline analytics</p>
              <h3 className="text-lg font-bold text-slate-900 font-display">Portfolio Distribution</h3>
              <p className="text-xs text-slate-500 mt-1">Allocated roster status metrics</p>
            </div>
            {clients && clients.length > 0 ? (
              <div className="space-y-6">
                {[
                  { label: "Active Retainers", key: "active", color: "bg-gradient-to-r from-[#06B6D4] to-[#0A1929]" },
                  { label: "Prospect Pipeline", key: "lead", color: "bg-gradient-to-r from-[#2563EB] to-[#06B6D4]" },
                  { label: "Inactive Accounts", key: "inactive", color: "bg-gradient-to-r from-slate-400 to-slate-500" },
                ].map(({ label, key, color }) => {
                  const count = clients.filter(c => c.status === key).length;
                  const pct = Math.round((count / clients.length) * 100);
                  return (
                    <div key={key}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-semibold text-slate-500">{label}</span>
                        <span className="text-xs font-bold text-slate-800">
                          {count} <span className="text-slate-400 font-medium">({pct}%)</span>
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                        <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <p className="text-xs text-slate-500">No data available for analytical mapping.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

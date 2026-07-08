"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  Zap,
  Check,
  Database,
  Layers,
  ChevronRight,
  ExternalLink
} from "lucide-react";
import Logo from "@/components/brand/Logo";

export default function LandingPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "clients" | "integrations">("overview");

  useEffect(() => {
    let observer: IntersectionObserver | null = null;
    let idleHandle: number | null = null;

    const init = () => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("revealed");
              observer!.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -5% 0px", threshold: 0.1 }
      );

      document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer!.observe(el));
    };

    if (typeof window !== "undefined") {
      idleHandle = window.setTimeout(init, 100);
    }
    return () => {
      if (observer) observer.disconnect();
      if (idleHandle) clearTimeout(idleHandle);
    };
  }, []);

  const handleDemo = () => {
    document.cookie = "Meridian_demo_mode=true; path=/; max-age=86400";
    window.location.href = "/overview";
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F4F6FA] overflow-hidden text-slate-900">
      <div className="sn-bg" />
      <div className="sn-glow-blue" />
      <div className="sn-glow-purple" />

      <div
        className="absolute top-0 inset-x-0 h-[760px] pointer-events-none z-0"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.18]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="verticalGrid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#0A1929"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient
              id="gridFade"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#0A1929" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#F4F6FA" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="curveFade"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#F4F6FA" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="dotGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
            </radialGradient>
            <mask id="gridMask">
              <rect width="100%" height="100%" fill="url(#gridFade)" />
            </mask>
          </defs>
          <rect
            width="100%"
            height="100%"
            fill="url(#verticalGrid)"
            mask="url(#gridMask)"
          />
        </svg>

        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 160 Q 400 320, 800 200 T 1600 240"
            fill="none"
            stroke="url(#curveFade)"
            strokeWidth="1.5"
          />
          <path
            d="M 0 320 Q 500 180, 1000 420 T 1800 220"
            fill="none"
            stroke="url(#curveFade)"
            strokeWidth="1.5"
          />
        </svg>

        <svg
          className="absolute left-[6%] top-[120px] w-[260px] h-[260px] opacity-50"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g fill="#0A1929" fillOpacity="0.55">
            <circle cx="20" cy="40" r="1.6" />
            <circle cx="60" cy="20" r="2" />
            <circle cx="100" cy="50" r="1.4" />
            <circle cx="140" cy="30" r="1.8" />
            <circle cx="180" cy="60" r="1.2" />
            <circle cx="40" cy="90" r="1.4" />
            <circle cx="80" cy="110" r="2" />
            <circle cx="130" cy="100" r="1.6" />
            <circle cx="170" cy="130" r="1.4" />
            <circle cx="20" cy="150" r="1.8" />
            <circle cx="100" cy="170" r="1.4" />
            <circle cx="150" cy="180" r="1.6" />
          </g>
          <g
            stroke="#06B6D4"
            strokeOpacity="0.25"
            strokeWidth="1"
            fill="none"
          >
            <line x1="20" y1="40" x2="60" y2="20" />
            <line x1="60" y1="20" x2="100" y2="50" />
            <line x1="100" y1="50" x2="140" y2="30" />
            <line x1="140" y1="30" x2="180" y2="60" />
            <line x1="40" y1="90" x2="80" y2="110" />
            <line x1="80" y1="110" x2="130" y2="100" />
            <line x1="130" y1="100" x2="170" y2="130" />
            <line x1="20" y1="150" x2="100" y2="170" />
            <line x1="100" y1="170" x2="150" y2="180" />
          </g>
        </svg>

        <svg
          className="absolute right-[5%] top-[140px] w-[320px] h-[320px] opacity-60"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
              <stop offset="60%" stopColor="#2563EB" stopOpacity="0" />
              <stop offset="80%" stopColor="#2563EB" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="90" fill="url(#ringGlow)" />
          <circle
            cx="100"
            cy="100"
            r="70"
            fill="none"
            stroke="#0A1929"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="2 6"
          />
          <circle
            cx="100"
            cy="100"
            r="50"
            fill="none"
            stroke="#06B6D4"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle cx="100" cy="100" r="2" fill="#0A1929" />
        </svg>

        <svg
          className="absolute left-[10%] bottom-[40px] w-[180px] h-[80px] opacity-50"
          viewBox="0 0 180 80"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="#0A1929" strokeOpacity="0.2" strokeWidth="1">
            <line x1="0" y1="20" x2="180" y2="20" />
            <line x1="0" y1="40" x2="180" y2="40" />
            <line x1="0" y1="60" x2="180" y2="60" />
          </g>
        </svg>

        <svg
          className="absolute right-[12%] bottom-[60px] w-[60px] h-[60px] opacity-50"
          viewBox="0 0 60 60"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g stroke="#06B6D4" strokeOpacity="0.4" strokeWidth="1" fill="none">
            <circle cx="30" cy="30" r="18" />
            <line x1="30" y1="6" x2="30" y2="54" />
            <line x1="6" y1="30" x2="54" y2="30" />
          </g>
          <circle cx="30" cy="30" r="2" fill="#06B6D4" fillOpacity="0.6" />
        </svg>
      </div>

      <header className="sticky top-0 z-50 w-full bg-[#F4F6FA]/70 backdrop-blur-2xl transition-all [mask-image:linear-gradient(to_bottom,black_0%,black_calc(100%-1px),transparent_100%)]">
        <div className="mx-auto flex h-[72px] max-w-[1216px] items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center">
              <Logo size="sm" withWordmark withTile />
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-slate-600">
              <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
              <a href="#demo" className="hover:text-slate-900 transition-colors">Product Demo</a>
              <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="text-[13px] font-semibold px-4 py-2 rounded-full text-slate-600 hover:text-slate-900 transition-colors"
            >
              Sign In
            </Link>
            <button
              onClick={handleDemo}
              className="btn-primary"
            >
              <span>Launch Demo</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>

      <section className="reveal-on-scroll relative z-10 mx-auto max-w-[1216px] px-6 pt-28 pb-16 text-center lg:pt-36">
        <h1 className="text-center font-display text-[44px] font-extrabold leading-[52px] tracking-tight text-slate-900 sm:text-[56px] sm:leading-[64px] md:text-[68px] md:leading-[74px] max-w-[900px] mx-auto">
          Scale your analytics <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-[#0A1929] via-[#06B6D4] to-[#2563EB] bg-clip-text text-transparent">
            without the overhead
          </span>
        </h1>

        <p className="mt-6 text-center text-slate-600 text-lg sm:text-xl leading-8 max-w-[700px] mx-auto">
          Connect your databases, track retainers, evaluate pipelines, and visualize metrics instantly. The easiest workspace to understand your client roster.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleDemo}
            className="btn-primary text-sm px-6 py-3"
          >
            <span>Launch Live Demo</span>
            <Sparkles className="h-4 w-4 text-[#F2EAE0]" />
          </button>
          <Link
            href="/login"
            className="btn-secondary text-sm px-6 py-3"
          >
            <span>Sign In to Your Workspace</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 flex justify-center items-center gap-6 text-[12px] text-slate-600">
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#0A1929]" /> Supabase Protected
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#0A1929]" /> No SQL Required
          </div>
          <div className="flex items-center gap-1.5">
            <Check className="h-4 w-4 text-[#0A1929]" /> Real-time Sync
          </div>
        </div>
      </section>

      <section id="demo" className="reveal-on-scroll relative z-10 mx-auto max-w-[1024px] px-6 py-12">
        <div className="rounded-2xl border border-slate-300 bg-white/60 p-2 shadow-2xl backdrop-blur-md">
          <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-2xl">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-100 border-b border-slate-200">
              <div className="flex items-center gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-2 bg-slate-200 border border-slate-300 px-4 py-1.5 rounded-lg text-[11px] text-slate-600 w-[300px] justify-center select-none font-sans">
                <Logo size="xs" withWordmark={false} className="text-[#0A1929]" />
                <span>meridian.app/dashboard</span>
              </div>
              <div className="w-12" />
            </div>

            <div className="flex min-h-[500px] flex-col lg:flex-row">
              <aside className="w-full lg:w-48 bg-slate-50 border-r border-slate-200 p-3 space-y-1">
                {[
                  { id: "overview", label: "Overview", icon: Layers },
                  { id: "clients", label: "Client Registry", icon: Users },
                  { id: "integrations", label: "Integrations", icon: Database },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-semibold transition-all ${activeTab === item.id
                      ? "bg-[#0A1929]/10 border border-[#0A1929]/20 text-[#06B6D4] shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-transparent"
                      }`}
                  >
                    <item.icon className="h-3.5 w-3.5" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </aside>

              <div className="flex-1 p-6 bg-slate-50 relative overflow-hidden">
                <div className="absolute inset-0 bg-radial-gradient from-purple-500/5 to-transparent pointer-events-none" />

                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 font-display">Overview</h3>
                        <p className="text-[10px] text-slate-500">Live operational stats</p>
                      </div>
                      <span className="text-[9px] font-bold text-[#06B6D4] bg-[#06B6D4]/10 border border-[#06B6D4]/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Running Smoothly
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Active MRR", val: "$48,250", change: "+12.4%", positive: true },
                        { label: "Accounts", val: "24 Active", change: "+2 this week", positive: true },
                        { label: "Transactions", val: "$284,900", change: "+8.1%", positive: true }
                      ].map((card, i) => (
                        <div key={i} className="p-3.5 rounded-lg border border-slate-200 bg-white hover:border-[#0A1929]/20 transition-all">
                          <span className="text-[9px] uppercase tracking-wider font-bold text-slate-500 block mb-1">{card.label}</span>
                          <span className="text-base font-bold text-slate-900 block font-display leading-tight">{card.val}</span>
                          <span className={`text-[9px] font-semibold mt-1 inline-block ${card.positive ? "text-[#06B6D4]" : "text-red-500"}`}>
                            {card.change}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="border border-slate-200 rounded-xl p-4 bg-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">MRR Distribution Graph</span>
                        <div className="flex gap-2">
                          <span className="h-2 w-2 rounded-full bg-[#0A1929]" />
                          <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                        </div>
                      </div>
                      <div className="h-32 w-full flex items-end gap-1.5 pt-4">
                        {[40, 55, 45, 65, 80, 95, 85, 110, 120].map((h, i) => (
                          <div key={i} className="flex-1 flex flex-col justify-end h-full group cursor-pointer">
                            <div
                              className="w-full bg-gradient-to-t from-[#0A1929] to-[#06B6D4] rounded-sm transition-all shadow-md"
                              style={{ height: `${h}%` }}
                            />
                            <span className="text-[8px] text-slate-500 mt-2 text-center block">M{i + 1}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "clients" && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 font-display">Client Registry</h3>
                        <p className="text-[10px] text-slate-500">Manage pipeline retainers</p>
                      </div>
                      <span className="text-[9px] text-slate-500 font-semibold">Showing 4 of 24 clients</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: "Wayne Enterprises", mrr: "$12,500", status: "active", mail: "bruce@wayne.com" },
                        { name: "Stark Industries", mrr: "$15,000", status: "active", mail: "tony@stark.com" },
                        { name: "LexCorp Partners", mrr: "$8,000", status: "lead", mail: "lex@lexcorp.net" },
                        { name: "Oscorp Holdings", mrr: "$0", status: "inactive", mail: "norman@oscorp.org" }
                      ].map((client, i) => (
                        <div key={i} className="p-3.5 border border-slate-200 rounded-xl bg-white hover:border-[#0A1929]/20 transition-all flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-2">
                              <span className="font-bold text-[11px] text-slate-900 truncate max-w-[110px]">{client.name}</span>
                              <span className={`text-[8px] px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${client.status === "active" ? "bg-[#06B6D4]/10 text-[#06B6D4] border border-[#06B6D4]/20" :
                                client.status === "lead" ? "bg-[#0A1929]/10 text-[#0A1929] border border-[#0A1929]/20" :
                                  "bg-slate-200 text-slate-600 border border-slate-300"
                                }`}>
                                {client.status}
                              </span>
                            </div>
                            <span className="text-[9px] text-slate-500 block truncate">{client.mail}</span>
                          </div>
                          <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-between items-center">
                            <span className="text-[8px] text-slate-500 font-bold uppercase">Monthly</span>
                            <span className="text-[11px] font-bold text-slate-900 font-display">{client.mrr}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "integrations" && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 font-display">Integrations</h3>
                      <p className="text-[10px] text-slate-500">Connected database networks</p>
                    </div>

                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { name: "Stripe", desc: "Payments", ok: true },
                        { name: "Postgres", desc: "Data Storage", ok: true },
                        { name: "Hubspot", desc: "CRM Sync", ok: true },
                        { name: "Shopify", desc: "E-Commerce", ok: true },
                        { name: "Segment", desc: "Event tracking", ok: true },
                        { name: "Zendesk", desc: "Support", ok: false },
                        { name: "Quickbooks", desc: "Accounting", ok: false },
                        { name: "PostgreSQL", desc: "Server DB", ok: true }
                      ].map((app, i) => (
                        <div key={i} className="p-3 border border-slate-200 rounded-xl bg-white flex flex-col items-center text-center justify-between hover:border-slate-300 transition-all">
                          <div className="h-7 w-7 rounded-full bg-slate-100 border border-slate-300 flex items-center justify-center font-bold text-[10px] text-[#06B6D4]">
                            {app.name[0]}
                          </div>
                          <span className="text-[10px] font-bold text-slate-900 block mt-1.5 truncate max-w-full">{app.name}</span>
                          <span className={`text-[8px] font-semibold mt-1 ${app.ok ? "text-[#06B6D4]" : "text-slate-400"}`}>
                            {app.ok ? "Active" : "Disabled"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="reveal-on-scroll relative z-10 mx-auto max-w-[1216px] px-6 py-24 border-t border-slate-300 mt-16">
        <div className="mb-16 text-center max-w-[700px] mx-auto">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl font-display">
            See your metrics like never before
          </h2>
          <p className="mt-4 text-slate-600 leading-7 text-sm sm:text-base">
            Everything you need to manage retainers and pipeline status in a single portal, without manual exports.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-slate-300 bg-white/50 hover:bg-white hover:border-[#0A1929]/20 transition-all">
            <div className="h-10 w-10 rounded-xl bg-[#0A1929]/10 border border-[#0A1929]/20 flex items-center justify-center text-[#06B6D4] mb-4.5">
              <TrendingUp className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display mb-2">Automated KPIs</h3>
            <p className="text-slate-600 text-sm leading-6">
              Evaluate MRR, Transaction volumes, growth patterns, and user rosters dynamically directly from your data schema.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-300 bg-white/50 hover:bg-white hover:border-[#0A1929]/20 transition-all">
            <div className="h-10 w-10 rounded-xl bg-[#0A1929]/10 border border-[#0A1929]/20 flex items-center justify-center text-[#06B6D4] mb-4.5">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display mb-2">Flexible Roster</h3>
            <p className="text-slate-600 text-sm leading-6">
              Track contacts, emails, statuses, and monthly retainer values with intuitive, customizable cards.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-slate-300 bg-white/50 hover:bg-white hover:border-[#0A1929]/20 transition-all">
            <div className="h-10 w-10 rounded-xl bg-[#0A1929]/10 border border-[#0A1929]/20 flex items-center justify-center text-[#06B6D4] mb-4.5">
              <Activity className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 font-display mb-2">Filters & Analytics</h3>
            <p className="text-slate-600 text-sm leading-6">
              Perform deep sorting and paging on your dashboard lists instantly. Examine status indexes and download transactions.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="reveal-on-scroll relative z-10 mx-auto max-w-[1216px] px-6 py-16 border-t border-slate-300 mt-8 mb-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
            Pricing plans for any size
          </h2>
          <p className="mt-4 text-slate-600 leading-7 text-sm">
            Unlock professional dashboard metrics. Get started for free today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[800px] mx-auto">
          <div className="p-8 rounded-2xl border border-slate-300 bg-white/50 relative flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-bold text-[#06B6D4] bg-[#06B6D4]/10 border border-[#06B6D4]/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Developer
              </span>
              <div className="mt-6 flex items-baseline text-slate-900">
                <span className="text-4xl font-extrabold font-display tracking-tight">$0</span>
                <span className="ml-1 text-slate-500 text-sm font-semibold">/forever</span>
              </div>
              <p className="mt-4 text-slate-600 text-xs leading-5">
                Explore operational features with mock sandbox configurations and custom lists.
              </p>
              <ul className="mt-6 space-y-3.5 text-xs text-slate-600">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Interactive sandbox demo mode</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Manage custom client registry</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Perform filters and search sorting</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Real-time state cache</li>
              </ul>
            </div>
            <button onClick={handleDemo} className="btn-secondary w-full text-xs font-semibold py-2.5 mt-8">
              Launch Sandbox
            </button>
          </div>

          <div className="p-8 rounded-2xl border border-[#0A1929]/30 bg-[#0A1929]/[0.02] relative flex flex-col justify-between overflow-hidden shadow-lg shadow-purple-900/5">
            <div className="absolute top-0 right-0 bg-[#0A1929] text-[#F2EAE0] font-bold text-[9px] uppercase tracking-wider px-3.5 py-1 rounded-bl-lg font-display">
              Recommended
            </div>
            <div>
              <span className="text-[10px] font-bold text-[#06B6D4] bg-[#06B6D4]/10 border border-[#06B6D4]/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Premium
              </span>
              <div className="mt-6 flex items-baseline text-slate-900">
                <span className="text-4xl font-extrabold font-display tracking-tight">$29</span>
                <span className="ml-1 text-slate-500 text-sm font-semibold">/month</span>
              </div>
              <p className="mt-4 text-slate-600 text-xs leading-5">
                Secure enterprise connection with real-time Supabase auth database schemas.
              </p>
              <ul className="mt-6 space-y-3.5 text-xs text-slate-600">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Secure Supabase Auth & RLS storage</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Live client updates & mutation</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Dedicated analytical graphs</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-[#06B6D4]" /> Administrative profile configuration</li>
              </ul>
            </div>
            <Link href="/login" className="btn-primary w-full text-xs font-semibold py-2.5 mt-8">
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-300 bg-slate-200 py-12 relative z-10 text-slate-600 text-xs text-center font-sans">
        <div className="mx-auto max-w-[1216px] px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center">
            <Logo size="xs" withWordmark className="[&_span]:!text-slate-900" />
          </div>
          <p>© {new Date().getFullYear()} Meridian. All rights reserved. Built with Next.js & Supabase.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-350 transition-colors">Terms of Use</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

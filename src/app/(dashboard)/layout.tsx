"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useUiStore } from "@/store/ui.store";
import { isDemoMode, disableDemoMode, DEMO_PROFILE } from "@/lib/demo-data";
import {
  LayoutDashboard,
  Users,
  LineChart,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Logo from "@/components/brand/Logo";

interface UserProfile {
  full_name: string;
  avatar_url: string;
  role: string;
}

const navItems = [
  { name: "Overview", href: "/overview", icon: LayoutDashboard },
  { name: "Clients", href: "/clients", icon: Users },
  { name: "Analytics", href: "/analytics", icon: LineChart },
  { name: "Settings", href: "/settings", icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUiStore();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    async function loadProfile() {
      if (isDemoMode()) { setProfile(DEMO_PROFILE); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      const { data } = await supabase
        .from("profiles")
        .select("full_name, avatar_url, role")
        .eq("id", user.id)
        .single();
      setProfile(data ?? {
        full_name: user.email?.split("@")[0] || "Admin",
        avatar_url: `https://api.dicebear.com/7.x/shapes/svg?seed=${user.id}`,
        role: "owner",
      });
    }
    loadProfile();
  }, []);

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
        {
          rootMargin: "0px 0px -5% 0px",
          threshold: 0.1,
        }
      );

      document
        .querySelectorAll(".reveal-on-scroll")
        .forEach((el) => observer!.observe(el));
    };

    if (typeof window === "undefined") return;
    const w = window as any;
    if (typeof w.requestIdleCallback === "function") {
      idleHandle = w.requestIdleCallback(init, { timeout: 200 }) as number;
    } else {
      idleHandle = window.setTimeout(init, 0);
    }

    return () => {
      if (observer) observer.disconnect();
      if (idleHandle !== null) {
        if (typeof w.cancelIdleCallback === "function" && idleHandle) {
          w.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
    };
  }, [pathname]);

  const handleLogout = async () => {
    if (isDemoMode()) { disableDemoMode(); }
    else { await supabase.auth.signOut(); }
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen w-full bg-transparent text-slate-900 flex relative">

      <div className="sn-bg" />
      <div className="sn-noise" />
      <div className="sn-glow-blue" />
      <div className="sn-glow-purple" />
      <div className="sn-glow-cream" />

      <aside className={cn(
        "hidden lg:flex flex-col fixed top-0 bottom-0 left-0 z-30 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "border-r border-slate-300 bg-[#F4F6FA]/90 backdrop-blur-2xl",
        sidebarCollapsed ? "w-[72px]" : "w-64"
      )}>
        <button
          onClick={toggleSidebar}
          className="absolute -right-3 top-[24px] h-6.5 w-6.5 rounded-full bg-slate-50 border border-slate-300 hover:border-slate-400 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-all cursor-pointer z-50 shadow-md"
          title={sidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <ChevronLeft className={cn("h-3.5 w-3.5 transition-transform duration-300", sidebarCollapsed && "rotate-180")} />
        </button>

        <div className={cn("h-[72px] flex items-center border-b border-slate-300",
          sidebarCollapsed ? "justify-center px-2" : "justify-between px-5"
        )}>
          <Link href="/overview" className="flex items-center gap-2.5 overflow-hidden min-w-0">
            <Logo size="sm" withWordmark={!sidebarCollapsed} withTile />
          </Link>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-2">
          {navItems.map(({ name, href, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={name}
                href={href}
                title={sidebarCollapsed ? name : undefined}
                className={cn(
                  "flex items-center gap-3 transition-all duration-150 group border border-transparent font-semibold text-[13px]",
                  sidebarCollapsed
                    ? "w-10 h-10 justify-center rounded-xl mx-auto p-0"
                    : "px-4.5 py-3 rounded-xl w-full",
                  active
                    ? "nav-active"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                )}
              >
                <Icon className={cn("h-4 w-4 flex-shrink-0 transition-colors", active ? "text-[#0A1929]" : "text-slate-500 group-hover:text-slate-700")} />
                {!sidebarCollapsed && <span>{name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-300 space-y-2 bg-slate-100/50">
          {!sidebarCollapsed && profile && (
            <div className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/50 border border-slate-200">
              <img
                src={profile.avatar_url}
                alt={profile.full_name}
                className="h-8.5 w-8.5 rounded-full flex-shrink-0 bg-slate-200 border border-slate-300 shadow-sm"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12px] font-bold text-slate-900 truncate leading-tight">{profile.full_name}</p>
                <p className="text-[10px] text-slate-500 capitalize mt-0.5">{profile.role}</p>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center gap-2.5 text-[13px] font-semibold text-slate-600 hover:text-red-500 hover:bg-red-50 border border-transparent transition-all cursor-pointer",
              sidebarCollapsed
                ? "w-10 h-10 justify-center rounded-xl mx-auto p-0"
                : "w-full px-4.5 py-3 rounded-xl"
            )}
            title={sidebarCollapsed ? "Logout" : undefined}
          >
            <LogOut className="h-4 w-4 flex-shrink-0" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 h-16 flex items-center justify-between px-4 bg-[#F4F6FA]/70 backdrop-blur-2xl [mask-image:linear-gradient(to_bottom,black_0%,black_calc(100%-1px),transparent_100%)]">
        <Link href="/overview" className="flex items-center">
          <Logo size="sm" withWordmark withTile />
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 rounded-lg bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <Menu className="h-4.5 w-4.5" />
        </button>
      </header>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 h-full bg-[#F4F6FA] border-r border-slate-300 flex flex-col z-10 animate-fade-in">
            <div className="h-16 flex items-center justify-between px-4 border-b border-slate-300">
              <span className="font-bold text-[14px] font-display text-slate-900 flex items-center">
                <Logo size="xs" withWordmark />
              </span>
              <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 hover:text-slate-900 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-6 space-y-1.5">
              {navItems.map(({ name, href, icon: Icon }) => {
                const active = pathname === href || pathname.startsWith(href + "/");
                return (
                  <Link key={name} href={href} onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all border border-transparent",
                      active ? "nav-active" : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                    )}
                  >
                    <Icon className={cn("h-4 w-4 flex-shrink-0", active ? "text-[#0A1929]" : "text-slate-500")} />
                    {name}
                  </Link>
                );
              })}
            </nav>
            <div className="p-3 border-t border-slate-300 bg-slate-100/50">
              {profile && (
                <div className="flex items-center gap-2.5 px-3 py-2.5 mb-1.5 rounded-xl bg-white/50 border border-slate-200">
                  <img src={profile.avatar_url} alt={profile.full_name} className="h-8.5 w-8.5 rounded-full bg-slate-200 border border-slate-300" />
                  <div>
                    <p className="text-[12px] font-bold text-slate-900 leading-tight">{profile.full_name}</p>
                    <p className="text-[10px] text-slate-500 capitalize mt-0.5">{profile.role}</p>
                  </div>
                </div>
              )}
              <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-slate-600 hover:text-red-500 hover:bg-red-50 transition-all cursor-pointer">
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          </aside>
        </div>
      )}

      <div className={cn(
        "flex-1 flex flex-col min-w-0 transition-all duration-350 ease-[cubic-bezier(0.16,1,0.3,1)]",
        sidebarCollapsed ? "lg:pl-[72px]" : "lg:pl-64"
      )}>
        <main className="flex-1 p-5 lg:p-8 pt-20 lg:pt-8 max-w-[1216px] w-full mx-auto relative z-10">
          {children}
        </main>
      </div>
    </div>
  );
}

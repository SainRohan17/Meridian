"use client";

import React, { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { enableDemoMode } from "@/lib/demo-data";
import { Mail, Lock, ArrowRight, Loader2, Sparkles } from "lucide-react";
import Logo from "@/components/brand/Logo";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"otp" | "password">("password");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const supabase = createClient();

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setMsg(null);

    if (mode === "otp") {
      const { error } = await supabase.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/api/auth/callback` } });
      setMsg(error ? { type: "error", text: error.message } : { type: "success", text: "Magic link sent — check your email." });
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) { setMsg({ type: "error", text: error.message }); }
      else { setMsg({ type: "success", text: "Authenticated. Redirecting…" }); window.location.href = "/overview"; }
    }
    setLoading(false);
  };

  const handleDemo = () => { enableDemoMode(); window.location.href = "/overview"; };

  return (
    <div className="w-full max-w-[380px] animate-fade-in">

      <div className="flex flex-col items-center mb-8">
        <Link href="/" className="group flex flex-col items-center">
          <div className="mb-4 group-hover:scale-105 transition-transform duration-300">
            <Logo size="lg" withWordmark={false} withTile />
          </div>
          <h1 className="text-[22px] font-extrabold font-display tracking-tight text-slate-900 text-center">
            Sign in to Meridian
          </h1>
        </Link>
        <p className="text-[13px] text-slate-600 mt-1.5 text-center">
          Access your client analytics workspace
        </p>
      </div>

      <div className="flex gap-1 p-1 bg-slate-100 rounded-xl border border-slate-300 mb-6">
        {(["password", "otp"] as const).map(m => (
          <button
            key={m}
            type="button"
            onClick={() => { setMode(m); setMsg(null); }}
            className={`flex-1 py-2 text-[12px] font-semibold rounded-lg transition-all cursor-pointer ${mode === m
              ? "bg-gradient-to-b from-[#0A1929] to-[#0A1929] text-white shadow-md shadow-[#0A1929]/15"
              : "text-slate-600 hover:text-slate-900"
              }`}
          >
            {m === "password" ? "Password" : "Magic Link"}
          </button>
        ))}
      </div>

      {msg && (
        <div className={`mb-5 px-4 py-3 rounded-xl text-[12px] font-medium border ${msg.type === "success"
          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700"
          : "bg-red-500/10 border-red-500/30 text-red-700"
          }`}>
          {msg.text}
        </div>
      )}

      <form onSubmit={handleSignIn} className="space-y-4">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Address
          </label>
          <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white/70 focus-within:border-cyan-500/60 focus-within:ring-2 focus-within:ring-cyan-500/15 transition-all">
            <span className="flex items-center justify-center w-11 shrink-0 bg-slate-100/60 border-r border-slate-300 text-slate-400">
              <Mail className="h-4 w-4" />
            </span>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="you@company.com"
              className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
            />
          </div>
        </div>

        {mode === "password" && (
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
              Password
            </label>
            <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white/70 focus-within:border-cyan-500/60 focus-within:ring-2 focus-within:ring-cyan-500/15 transition-all">
              <span className="flex items-center justify-center w-11 shrink-0 bg-slate-100/60 border-r border-slate-300 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full py-3 rounded-xl text-[13px] disabled:opacity-50 disabled:cursor-not-allowed mt-2.5"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>{mode === "otp" ? "Send Magic Link" : "Sign In"}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-slate-300 text-center">
        <p className="text-[11px] text-slate-600 mb-3">
          Explore instantly with simulated sandbox data
        </p>
        <button
          onClick={handleDemo}
          className="btn-secondary w-full py-2.5 rounded-xl text-[12px] text-slate-700 hover:text-slate-900 flex items-center justify-center gap-2"
        >
          <Sparkles className="h-3.5 w-3.5 text-cyan-500" />
          <span>Load Demo Sandbox</span>
        </button>
      </div>
    </div>
  );
}

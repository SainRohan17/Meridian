"use client";

import React, { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useMutation } from "@tanstack/react-query";
import {
  User,
  Mail,
  Shield,
  Image,
  Loader2,
  CheckCircle,
  AlertCircle,
  LogOut
} from "lucide-react";

export default function SettingsPage() {
  const supabase = createClient();
  const [profile, setProfile] = useState({
    full_name: "",
    avatar_url: "",
    role: "owner",
    email: ""
  });

  const [loading, setLoading] = useState(true);
  const [actionSuccess, setActionSuccess] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data, error } = await supabase
            .from("profiles")
            .select("full_name, avatar_url, role")
            .eq("id", user.id)
            .single();

          if (data) {
            setProfile({
              full_name: data.full_name || "",
              avatar_url: data.avatar_url || "",
              role: data.role || "owner",
              email: user.email || ""
            });
          } else {
            setProfile(prev => ({
              ...prev,
              full_name: user.email?.split("@")[0] || "Admin User",
              avatar_url: `https://api.dicebear.com/7.x/shapes/svg?seed=${user.id}`,
              email: user.email || ""
            }));
          }
        }
      } catch (err) {
        console.error("Failed to load settings profiles:", err);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [supabase]);

  const updateProfileMutation = useMutation({
    mutationFn: async (values: { full_name: string; avatar_url: string }) => {
      setActionSuccess(false);
      setActionError(null);

      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User session expired.");

      const { error } = await supabase
        .from("profiles")
        .update({
          full_name: values.full_name,
          avatar_url: values.avatar_url,
          updated_at: new Date().toISOString()
        })
        .eq("id", user.id);

      if (error) throw new Error(error.message);
    },
    onSuccess: () => {
      setActionSuccess(true);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    },
    onError: (err: any) => {
      setActionError(err.message || "Failed to update profile settings.");
    }
  });

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate({
      full_name: profile.full_name,
      avatar_url: profile.avatar_url
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  if (loading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#06B6D4]" />
        <p className="text-sm text-slate-500">Loading settings panel...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in max-w-2xl">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#06B6D4] mb-1">Preferences</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
          System Settings
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Manage your administrator profile, update credential avatars, and terminate browser sessions.
        </p>
      </div>

      <div className="space-y-6">

        <div className="card p-6 rounded-2xl border border-slate-200 bg-slate-100 relative overflow-hidden">
          <h3 className="text-[15px] font-bold text-slate-900 mb-5 font-display">
            Administrator Profile
          </h3>

          {actionSuccess && (
            <div className="mb-5 p-3.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 rounded-xl text-xs flex items-center gap-2">
              <CheckCircle className="h-4 w-4 flex-shrink-0" />
              <span>Profile settings updated successfully! Refreshing dashboard layout...</span>
            </div>
          )}

          {actionError && (
            <div className="mb-5 p-3.5 bg-red-500/10 border border-red-500/20 text-red-700 rounded-xl text-xs flex items-center gap-2">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              <span>{actionError}</span>
            </div>
          )}

          <form onSubmit={handleUpdate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Email Address
                </label>
                <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-200/50 cursor-not-allowed select-none">
                  <span className="flex items-center justify-center w-10 shrink-0 bg-slate-200/60 border-r border-slate-300 text-slate-400">
                    <Mail className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    value={profile.email}
                    disabled
                    className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Access Level Role
                </label>
                <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-slate-200/50 cursor-not-allowed select-none">
                  <span className="flex items-center justify-center w-10 shrink-0 bg-slate-200/60 border-r border-slate-300 text-slate-400">
                    <Shield className="h-4 w-4" />
                  </span>
                  <input
                    type="text"
                    value={profile.role}
                    disabled
                    className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-600 capitalize"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Display Name
              </label>
              <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
                <span className="flex items-center justify-center w-10 shrink-0 bg-slate-50 border-r border-slate-300 text-slate-500">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={profile.full_name}
                  onChange={(e) => setProfile(prev => ({ ...prev, full_name: e.target.value }))}
                  required
                  placeholder="e.g. Alex Carter"
                  className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Avatar Image URL
              </label>
              <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
                <span className="flex items-center justify-center w-10 shrink-0 bg-slate-50 border-r border-slate-300 text-slate-500">
                  <Image className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  value={profile.avatar_url}
                  onChange={(e) => setProfile(prev => ({ ...prev, avatar_url: e.target.value }))}
                  placeholder="e.g. https://api.dicebear.com/7.x/shapes/svg"
                  className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                />
              </div>
              <p className="text-[10px] text-slate-500 mt-1.5 leading-relaxed">
                Provide a public image link (e.g. Unsplash, Dicebear avatars) to display in the system sidebar.
              </p>
            </div>

            <div className="pt-4.5 flex justify-end border-t border-slate-300 mt-6">
              <button
                type="submit"
                disabled={updateProfileMutation.isPending}
                className="btn-primary btn-sm min-w-[120px]"
              >
                {updateProfileMutation.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Save Settings</span>
              </button>
            </div>
          </form>
        </div>

        <div className="card p-6 rounded-2xl border border-red-500/10 relative overflow-hidden bg-red-500/[0.01]">
          <h3 className="text-[15px] font-bold text-slate-900 mb-2 font-display">
            System Session
          </h3>
          <p className="text-xs text-slate-600 mb-5 leading-relaxed">
            Terminate your administration session on this browser. Local sandbox cookies and server auth credentials will be cleared.
          </p>

          <button
            onClick={handleLogout}
            className="px-4 py-2.5 bg-red-50 hover:bg-red-100 active:bg-red-200 border border-red-200 hover:border-red-300 transition-all rounded-xl text-xs font-semibold text-red-600 flex items-center gap-2 cursor-pointer shadow-inner"
          >
            <LogOut className="h-4 w-4" />
            <span>Terminate Active Session</span>
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useClients, Client } from "@/hooks/useClients";
import { createClient } from "@/lib/supabase/client";
import { isDemoMode, DEMO_CLIENTS } from "@/lib/demo-data";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Plus, Edit2, Trash2, X, Loader2, User, Mail, Phone, DollarSign, AlertCircle } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  phone: z.string().regex(/^\+?[0-9]{7,15}$/, "Invalid phone").optional().or(z.literal("")),
  status: z.enum(["active", "inactive", "lead"]),
  monthly_revenue: z.coerce.number().nonnegative().default(0),
});
type FormVals = z.infer<typeof schema>;

function StatusBadge({ status }: { status: "active" | "inactive" | "lead" }) {
  return (
    <span className={`badge ${status === "active" ? "badge-active" : status === "inactive" ? "badge-inactive" : "badge-lead"}`}>
      {status}
    </span>
  );
}

export default function ClientsPage() {
  const { data: clients, isLoading } = useClients();
  const qc = useQueryClient();
  const supabase = createClient();
  const [modal, setModal] = useState<"create" | "edit" | null>(null);
  const [activeClient, setActive] = useState<Client | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [dbErr, setDbErr] = useState<string | null>(null);

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormVals>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", status: "active", monthly_revenue: 0 },
  });

  const invalidate = () => qc.invalidateQueries({ queryKey: ["clients"] });

  const createM = useMutation({
    mutationFn: async (v: FormVals) => {
      if (isDemoMode()) { DEMO_CLIENTS.unshift({ id: `demo-${Date.now()}`, owner_id: "demo-user-001", ...v, email: v.email || null, phone: v.phone || null, created_at: new Date().toISOString() }); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Session expired.");
      const { error } = await supabase.from("clients").insert({ owner_id: user.id, name: v.name, email: v.email || null, phone: v.phone || null, status: v.status, monthly_revenue: v.monthly_revenue });
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { invalidate(); closeModal(); },
    onError: (e: any) => setDbErr(e.message),
  });

  const editM = useMutation({
    mutationFn: async ({ id, v }: { id: string; v: FormVals }) => {
      if (isDemoMode()) { const idx = DEMO_CLIENTS.findIndex(c => c.id === id); if (idx > -1) Object.assign(DEMO_CLIENTS[idx]!, v); return; }
      const { error } = await supabase.from("clients").update({ name: v.name, email: v.email || null, phone: v.phone || null, status: v.status, monthly_revenue: v.monthly_revenue }).eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { invalidate(); closeModal(); },
    onError: (e: any) => setDbErr(e.message),
  });

  const deleteM = useMutation({
    mutationFn: async (id: string) => {
      if (isDemoMode()) { const idx = DEMO_CLIENTS.findIndex(c => c.id === id); if (idx > -1) DEMO_CLIENTS.splice(idx, 1); return; }
      const { error } = await supabase.from("clients").delete().eq("id", id);
      if (error) throw new Error(error.message);
    },
    onSuccess: () => { invalidate(); setDeleteId(null); },
  });

  const openCreate = () => { setModal("create"); setDbErr(null); reset({ name: "", email: "", phone: "", status: "active", monthly_revenue: 0 }); };
  const openEdit = (c: Client) => { setModal("edit"); setActive(c); setDbErr(null); reset({ name: c.name, email: c.email || "", phone: c.phone || "", status: c.status, monthly_revenue: c.monthly_revenue }); };
  const closeModal = () => { setModal(null); setActive(null); reset(); };
  const onSubmit = (v: FormVals) => modal === "create" ? createM.mutate(v) : (activeClient && editM.mutate({ id: activeClient.id, v }));
  const pending = createM.isPending || editM.isPending;

  if (isLoading) return (
    <div className="h-[80vh] flex flex-col items-center justify-center gap-3">
      <Loader2 className="h-7 w-7 animate-spin text-[#06B6D4]" />
      <p className="text-[13px] text-slate-500">Loading client roster…</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#06B6D4] mb-1">Accounts Manager</p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">Client Registry</h1>
          <p className="text-sm text-slate-600 mt-1">
            {clients?.length ?? 0} active portfolio accounts · manage pipeline retainers
          </p>
        </div>
        <button onClick={openCreate} className="btn-primary flex-shrink-0 self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          <span>Add Client</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 reveal-stagger">
        {clients?.map(client => (
          <div key={client.id} className="card card-hover rounded-2xl p-6 flex flex-col justify-between group transition-all duration-300 reveal-on-scroll">
            <div>
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="min-w-0">
                  <h3 className="font-bold text-[15px] text-slate-900 font-display truncate leading-tight group-hover:text-[#06B6D4] transition-colors">
                    {client.name}
                  </h3>
                  <div className="mt-2">
                    <StatusBadge status={client.status} />
                  </div>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-x-1 group-hover:translate-x-0 flex-shrink-0">
                  <button onClick={() => openEdit(client)} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer" title="Edit Client">
                    <Edit2 className="h-3.5 w-3.5" />
                  </button>
                  <button onClick={() => setDeleteId(client.id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-500 hover:text-red-600 transition-colors cursor-pointer" title="Delete Client">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                {client.email && (
                  <div className="flex items-center gap-2.5 text-xs text-slate-500 hover:text-slate-700 transition-colors">
                    <Mail className="h-4 w-4 text-slate-400 flex-shrink-0" />
                    <span className="truncate">{client.email}</span>
                  </div>
                )}
                {client.phone && (
                  <div className="flex items-center gap-2.5 text-xs text-slate-600">
                    <Phone className="h-4 w-4 text-slate-500 flex-shrink-0" />
                    <span>{client.phone}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-300 flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Monthly Retainer</span>
              <span className="text-sm font-extrabold text-slate-900 font-display tabular-nums">
                {client.monthly_revenue > 0 ? formatCurrency(client.monthly_revenue) : "—"}
              </span>
            </div>
          </div>
        ))}

        {clients?.length === 0 && (
          <div className="col-span-full card rounded-2xl py-20 text-center">
            <p className="text-sm text-slate-500">No client accounts created yet. Click "Add Client" to populate the database.</p>
          </div>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={closeModal} />
          <div className="card rounded-2xl w-full max-w-lg p-6 relative z-10 animate-fade-in shadow-2xl bg-white/95 border border-slate-300">
            <button onClick={closeModal} className="absolute top-4.5 right-4.5 p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-900 cursor-pointer transition-colors">
              <X className="h-4 w-4" />
            </button>

            <h3 className="text-[17px] font-bold text-slate-900 font-display mb-1">
              {modal === "create" ? "Add Client Account" : "Edit Client Details"}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              {modal === "create" ? "Record a new client profile in your central registry." : "Update profile particulars for this registry row."}
            </p>

            {dbErr && (
              <div className="mb-5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="h-4 w-4 text-red-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-red-400">{dbErr}</p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Client Name</label>
                <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white/70 focus-within:border-cyan-500/60 focus-within:ring-2 focus-within:ring-cyan-500/15 transition-all">
                  <span className="flex items-center justify-center w-10 shrink-0 bg-slate-100/60 border-r border-slate-300 text-slate-400">
                    <User className="h-4 w-4" />
                  </span>
                  <input type="text" {...register("name")} placeholder="e.g. Wayne Enterprises"
                    className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400" />
                </div>
                {errors.name && <p className="text-[10px] text-red-400 mt-1">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Email Address</label>
                  <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white/70 focus-within:border-cyan-500/60 focus-within:ring-2 focus-within:ring-cyan-500/15 transition-all">
                    <span className="flex items-center justify-center w-10 shrink-0 bg-slate-100/60 border-r border-slate-300 text-slate-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <input type="text" {...register("email")} placeholder="name@domain.com" className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400" />
                  </div>
                  {errors.email && <p className="text-[10px] text-red-400 mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Phone Number</label>
                  <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white/70 focus-within:border-cyan-500/60 focus-within:ring-2 focus-within:ring-cyan-500/15 transition-all">
                    <span className="flex items-center justify-center w-10 shrink-0 bg-slate-100/60 border-r border-slate-300 text-slate-400">
                      <Phone className="h-4 w-4" />
                    </span>
                    <input type="text" {...register("phone")} placeholder="+15550199" className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400" />
                  </div>
                  {errors.phone && <p className="text-[10px] text-red-400 mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Roster Status</label>
                  <select {...register("status")} className="form-input cursor-pointer">
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="lead">Lead</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">Monthly Retainer ($)</label>
                  <div className="flex items-stretch w-full overflow-hidden rounded-xl border border-slate-300 bg-white/70 focus-within:border-cyan-500/60 focus-within:ring-2 focus-within:ring-cyan-500/15 transition-all">
                    <span className="flex items-center justify-center w-10 shrink-0 bg-slate-100/60 border-r border-slate-300 text-slate-400">
                      <DollarSign className="h-4 w-4" />
                    </span>
                    <input type="number" step="any" {...register("monthly_revenue")} placeholder="0" className="flex-1 min-w-0 bg-transparent border-0 outline-none px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400" />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-200 mt-5">
                <button type="button" onClick={closeModal} className="btn-secondary btn-sm">Cancel</button>
                <button type="submit" disabled={pending} className="btn-primary btn-sm disabled:opacity-50">
                  {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  <span>{modal === "create" ? "Create Account" : "Save Changes"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => setDeleteId(null)} />
          <div className="card rounded-2xl w-full max-w-sm p-6 relative z-10 animate-fade-in shadow-2xl bg-white border border-slate-300">
            <h3 className="text-[16px] font-bold text-slate-900 font-display mb-1.5">Delete client account?</h3>
            <p className="text-xs text-slate-500 mb-5">This action is permanent and will drop this registry row. This cannot be undone.</p>
            <div className="flex items-center justify-end gap-2.5">
              <button onClick={() => setDeleteId(null)} className="btn-secondary btn-sm">Cancel</button>
              <button onClick={() => deleteM.mutate(deleteId)} disabled={deleteM.isPending}
                className="btn-sm inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white font-bold rounded-xl transition-colors cursor-pointer disabled:opacity-50">
                {deleteM.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

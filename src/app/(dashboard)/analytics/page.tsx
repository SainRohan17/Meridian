"use client";

import React, { useState, useMemo } from "react";
import { useClients } from "@/hooks/useClients";
import {
  Search,
  ChevronDown,
  ChevronUp,
  User,
  Mail,
  Phone,
  DollarSign,
  Calendar,
  Loader2,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";

type SortField = "name" | "monthly_revenue" | "created_at" | "status";
type SortOrder = "asc" | "desc";

export default function AnalyticsPage() {
  const { data: clients, isLoading, error } = useClients();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const [sortField, setSortField] = useState<SortField>("created_at");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
    setCurrentPage(1);
  };

  const processedClients = useMemo(() => {
    if (!clients) return [];

    return clients
      .filter((client) => {
        const matchQuery =
          client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (client.email && client.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (client.phone && client.phone.includes(searchQuery));

        const matchStatus = statusFilter === "all" || client.status === statusFilter;

        return matchQuery && matchStatus;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        if (typeof valA === "string" && typeof valB === "string") {
          valA = valA.toLowerCase();
          valB = valB.toLowerCase();
        }

        if (valA < valB) return sortOrder === "asc" ? -1 : 1;
        if (valA > valB) return sortOrder === "asc" ? 1 : -1;
        return 0;
      });
  }, [clients, searchQuery, statusFilter, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(processedClients.length / pageSize));

  const paginatedClients = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return processedClients.slice(startIndex, startIndex + pageSize);
  }, [processedClients, currentPage, pageSize]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  if (isLoading) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-3">
        <Loader2 className="h-8 w-8 animate-spin text-[#06B6D4]" />
        <p className="text-sm text-slate-500">Loading portfolio lists...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center gap-3 text-red-400">
        <p className="text-sm font-semibold">Error: {error.message || "Failed to load clients."}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#06B6D4] mb-1">Data Explorer</p>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-display">
          Roster Analytics
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Perform real-time database queries, sort revenue channels, and filter roster status parameters.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            placeholder="Search by client name, email or phone..."
            className="w-full bg-white/70 border border-slate-300 rounded-xl py-3 pl-11 pr-4 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4] transition-all"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/70 border border-slate-300 px-4 py-2.5 rounded-xl">
            <SlidersHorizontal className="h-4 w-4 text-slate-500" />
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="bg-transparent text-sm text-slate-700 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active Only</option>
              <option value="inactive">Inactive Only</option>
              <option value="lead">Leads Only</option>
            </select>
          </div>
        </div>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden border border-slate-300">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-200">
                <th
                  onClick={() => handleSort("name")}
                  className="px-6 py-4.5 text-xs font-bold text-slate-600 uppercase tracking-wider cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Client Name</span>
                    {sortField === "name" && (sortOrder === "asc" ? <ChevronUp className="h-3.5 w-3.5 text-[#06B6D4]" /> : <ChevronDown className="h-3.5 w-3.5 text-[#06B6D4]" />)}
                  </div>
                </th>
                <th className="px-6 py-4.5 text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Contact Details
                </th>
                <th
                  onClick={() => handleSort("status")}
                  className="px-6 py-4.5 text-xs font-bold text-slate-600 uppercase tracking-wider cursor-pointer hover:text-slate-900 transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>Status</span>
                    {sortField === "status" && (sortOrder === "asc" ? <ChevronUp className="h-3.5 w-3.5 text-[#06B6D4]" /> : <ChevronDown className="h-3.5 w-3.5 text-[#06B6D4]" />)}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("monthly_revenue")}
                  className="px-6 py-4.5 text-xs font-bold text-slate-600 uppercase tracking-wider cursor-pointer hover:text-slate-900 transition-colors text-right"
                >
                  <div className="flex items-center justify-end gap-1.5">
                    <span>Monthly Revenue</span>
                    {sortField === "monthly_revenue" && (sortOrder === "asc" ? <ChevronUp className="h-3.5 w-3.5 text-[#06B6D4]" /> : <ChevronDown className="h-3.5 w-3.5 text-[#06B6D4]" />)}
                  </div>
                </th>
                <th
                  onClick={() => handleSort("created_at")}
                  className="px-6 py-4.5 text-xs font-bold text-slate-600 uppercase tracking-wider cursor-pointer hover:text-slate-900 transition-colors text-right"
                >
                  <div className="flex items-center justify-end gap-1.5">
                    <span>Added Date</span>
                    {sortField === "created_at" && (sortOrder === "asc" ? <ChevronUp className="h-3.5 w-3.5 text-[#06B6D4]" /> : <ChevronDown className="h-3.5 w-3.5 text-[#06B6D4]" />)}
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 reveal-stagger">
              {paginatedClients.map((client) => (
                <tr key={client.id} className="hover:bg-slate-100 transition-colors group reveal-on-scroll">
                  <td className="px-6 py-4.5">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 flex-shrink-0 group-hover:border-[#06B6D4]/30 transition-all shadow-inner">
                        <User className="h-4 w-4 text-slate-700" />
                      </div>
                      <span className="text-sm font-bold text-slate-900 truncate max-w-[180px] group-hover:text-[#06B6D4] transition-colors">
                        {client.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4.5">
                    <div className="space-y-1">
                      {client.email && (
                        <div className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-305 transition-colors">
                          <Mail className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
                          <span>{client.email}</span>
                        </div>
                      )}
                      {client.phone && (
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <Phone className="h-3.5 w-3.5 text-slate-500 flex-shrink-0" />
                          <span>{client.phone}</span>
                        </div>
                      )}
                      {!client.email && !client.phone && (
                        <span className="text-xs text-slate-650 italic">No contact registered</span>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4.5">
                    <span className={`inline-flex text-[10px] px-2.5 py-0.5 rounded-full font-bold border uppercase tracking-wider ${client.status === "active"
                      ? "bg-[#06B6D4]/10 border-[#06B6D4]/30 text-[#0E7490]"
                      : client.status === "inactive"
                        ? "bg-slate-500/10 border-slate-500/25 text-slate-600"
                        : "bg-[#0A1929]/10 border-[#0A1929]/25 text-[#0A1929]"
                      }`}>
                      {client.status}
                    </span>
                  </td>

                  <td className="px-6 py-4.5 text-right font-extrabold text-slate-900 text-sm tabular-nums">
                    {client.monthly_revenue > 0 ? formatCurrency(client.monthly_revenue) : "—"}
                  </td>

                  <td className="px-6 py-4.5 text-right text-xs text-slate-450">
                    <div className="flex items-center justify-end gap-2">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      <span className="tabular-nums">{formatDate(client.created_at)}</span>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedClients.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-20 text-slate-500 text-sm">
                    No clients found matching the search filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {processedClients.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-slate-200 bg-slate-100/60">
            <span className="text-xs text-slate-600">
              Showing <span className="font-bold text-slate-900">{(currentPage - 1) * pageSize + 1}</span> to{" "}
              <span className="font-bold text-slate-900">
                {Math.min(currentPage * pageSize, processedClients.length)}
              </span>{" "}
              of <span className="font-bold text-slate-900">{processedClients.length}</span> registry rows
            </span>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer transition-all"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNumber = i + 1;
                return (
                  <button
                    key={pageNumber}
                    onClick={() => handlePageChange(pageNumber)}
                    className={`h-7.5 w-7.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${currentPage === pageNumber
                      ? "bg-[#06B6D4] text-white shadow-sm"
                      : "bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 hover:text-slate-900"
                      }`}
                  >
                    {pageNumber}
                  </button>
                );
              })}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg bg-white border border-slate-300 text-slate-500 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-400 cursor-pointer transition-all"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

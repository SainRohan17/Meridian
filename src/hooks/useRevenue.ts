import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { isDemoMode, DEMO_REVENUE } from "@/lib/demo-data";

export interface RevenueEvent {
  id: string;
  occurred_on: string;
  amount: number;
  source: string;
}

export function useRevenue() {
  const supabase = createClient();

  return useQuery<RevenueEvent[]>({
    queryKey: ["revenue_events"],
    queryFn: async () => {
      if (isDemoMode()) {
        return DEMO_REVENUE as RevenueEvent[];
      }

      const { data, error } = await supabase
        .from("revenue_events")
        .select("*")
        .order("occurred_on", { ascending: true });

      if (error) throw new Error(error.message);

      return (data || []).map((event: any) => ({
        id: event.id,
        occurred_on: event.occurred_on,
        amount: Number(event.amount),
        source: event.source,
      })) as RevenueEvent[];
    },
  });
}

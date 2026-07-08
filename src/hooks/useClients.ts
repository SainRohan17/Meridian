import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { isDemoMode, DEMO_CLIENTS } from "@/lib/demo-data";

export interface Client {
  id: string;
  owner_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  status: "active" | "inactive" | "lead";
  monthly_revenue: number;
  created_at: string;
}

export function useClients() {
  const supabase = createClient();

  return useQuery<Client[]>({
    queryKey: ["clients"],
    queryFn: async () => {
      if (isDemoMode()) {
        return DEMO_CLIENTS as Client[];
      }

      const { data, error } = await supabase
        .from("clients")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw new Error(error.message);
      return data as Client[];
    },
  });
}

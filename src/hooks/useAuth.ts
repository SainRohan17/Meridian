import { useQuery, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";

export function useAuth() {
  const supabase = createClient();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["auth_user"],
    queryFn: async () => {
      const { data: { user }, error } = await supabase.auth.getUser();
      if (error) throw error;
      return user;
    },
  });

  const logout = async () => {
    await supabase.auth.signOut();
    queryClient.setQueryData(["auth_user"], null);
    window.location.href = "/login";
  };

  return { ...query, logout };
}

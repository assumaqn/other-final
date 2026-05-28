import { useQuery } from "@tanstack/react-query";
import { getSales } from "../../service/stockOut/getSales";

export function useSales() {
  const { data, isLoading, error } = useQuery({
    queryFn: getSales,
    queryKey: ["stock-out"],
  });

  return { sales: data ?? [], isLoading, error };
}

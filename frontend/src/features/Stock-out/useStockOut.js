import { useQuery } from "@tanstack/react-query";
import { getStockOut } from "../../service/stockOut/getStockOut";
// import { getStockOut } from "../../service/apiAuth";

export function useStockOut() {
  const { data, isLoading } = useQuery({
    queryKey: ["stockout"],
    queryFn: getStockOut,
  });
  return { data, isLoading };
}

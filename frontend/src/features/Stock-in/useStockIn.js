import { useQuery } from "@tanstack/react-query";
import { getStockin } from "../../service/stockIn/getStockin";
// import { getStockin } from "../../service/apiAuth";

export function useStockIn() {
  const { data, isLoading } = useQuery({
    queryKey: ["stockIn"],
    queryFn: getStockin,
  });
  return { data, isLoading };
}

import { useQuery } from "@tanstack/react-query";
import { getTransaction } from "../../service/Transaction/getTransaction";
// import { getTransaction } from "../../service/apiAuth";

export function useTransaction() {
  const { data, isLoading } = useQuery({
    queryKey: ["transaction"],
    queryFn: getTransaction,
  });
  return { data, isLoading };
}

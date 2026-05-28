import { useQuery } from "@tanstack/react-query";
import { getLowBook } from "../../service/books/getLowBook";

export function useAlertBook() {
  const { data: lowBook, isLoading } = useQuery({
    queryFn: getLowBook,
    queryKey: ["book"],
  });
  return { lowBook, isLoading };
}

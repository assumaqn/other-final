import { useQuery } from "@tanstack/react-query";
import { getBook } from "../../service/books/getBook";

export function useBook(id) {
  const { data, isLoading } = useQuery({
    queryKey: ["book", id],
    queryFn: () => getBook(id),
    enabled: !!id,
  });
  // console.log(data);
  return { data, isLoading };
}

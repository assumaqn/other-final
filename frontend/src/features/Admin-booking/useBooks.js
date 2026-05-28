import { useQuery } from "@tanstack/react-query";
import { getBooks } from "../../service/books/getBooks";

export function useBooks() {
  const { data, isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: getBooks,
  });
  return { data, isLoading };
}

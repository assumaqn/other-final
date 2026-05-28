import { useQuery } from "@tanstack/react-query";
import { getBookByName } from "../../service/books/getBookByName";
// import { getBookByName } from "../../service/apiAuth";

export function useSearchBook(name) {
  return useQuery({
    queryKey: ["books", "search", name],
    queryFn: () => getBookByName(name),
    enabled: !!name,
  });
}

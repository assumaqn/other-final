import { useQuery } from "@tanstack/react-query";

import { getCategoriesAPI } from "../../service/categories/getCategories";

export function useCategories() {
  const {
    data: categories,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategoriesAPI,
  });

  return { categories, isLoading, error };
}

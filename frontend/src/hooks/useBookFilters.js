import { useSearchParams } from "react-router-dom";

export function useBookFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  function setSearch(value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("search", value);
      params.delete("page");
    } else {
      params.delete("search");
    }

    setSearchParams(params);
  }

  function setCategory(value) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set("category", value);
      params.delete("page");
    } else {
      params.delete("category");
    }

    setSearchParams(params);
  }

  return {
    search,
    category,
    setSearch,
    setCategory,
  };
}

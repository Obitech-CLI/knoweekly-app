"use client";

import { childrenNode } from "@/app/types/type";
import { createContext, SetStateAction, useContext, useState } from "react";

type ContextType = {
  search: string;
  setSearch: React.Dispatch<SetStateAction<string>>;
};

const SearchContext = createContext<ContextType | null>(null);

function SearchProvider({ children }: childrenNode) {
  const [search, setSearch] = useState("");

  return (
    <SearchContext.Provider
      value={{
        search,
        setSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("no context available");
  }

  return context;
};

export default SearchProvider;

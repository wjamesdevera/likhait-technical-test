// src/context/CategoriesContext.tsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { fetchCategories } from "../services/api";
import { Category } from "../types";

interface CategoriesContextType {
  categories: Category[];
  loading: boolean;
  error: string | null;
  refreshCategories: () => Promise<void>;
}

const CategoriesContext = createContext<CategoriesContextType | undefined>(
  undefined,
);

export function CategoriesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      setError("Failed to load categories");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const refreshCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
      setError(null);
    } catch (err) {
      setError("Failed to refresh categories");
      console.error(err);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []); // Runs once on mount

  return (
    <CategoriesContext.Provider
      value={{ categories, loading, error, refreshCategories }}
    >
      {children}
    </CategoriesContext.Provider>
  );
}

export function useCategories() {
  const context = useContext(CategoriesContext);
  if (!context) {
    throw new Error("useCategories must be used within CategoriesProvider");
  }
  return context;
}

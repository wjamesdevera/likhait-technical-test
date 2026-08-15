import { useMemo } from "react";
import { Expense } from "../types";

interface CategoryBreakdownItem {
  category: string;
  amount: number;
  count: number;
  category_emoji?: string;
}

export function useCategoryBreakdown(expenses: Expense[]) {
  const categoryData = useMemo(() => {
    return expenses.reduce(
      (acc, expense) => {
        const category = expense.category || "Uncategorized";
        if (!acc[category]) {
          acc[category] = { category, amount: 0, count: 0 };
        }
        acc[category].category_emoji = expense.category_emoji;
        acc[category].amount += Number(expense.amount);
        acc[category].count += 1;
        return acc;
      },
      {} as Record<string, CategoryBreakdownItem>,
    );
  }, [expenses]);

  const categoryBreakdown = useMemo(
    () => Object.values(categoryData).sort((a, b) => b.amount - a.amount),
    [categoryData],
  );

  const total = useMemo(
    () => categoryBreakdown.reduce((sum, cat) => sum + cat.amount, 0),
    [categoryBreakdown],
  );

  const totalCount = useMemo(
    () => categoryBreakdown.reduce((sum, cat) => sum + cat.count, 0),
    [categoryBreakdown],
  );

  return { categoryBreakdown, total, totalCount };
}

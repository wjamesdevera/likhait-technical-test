import React from "react";
import { Expense } from "../types";
import CategoryBreakdown from "./CategoryBreakdown";
import { CalendarExpenseTable } from "./CalendarExpenseTable";
import { COLORS } from "../constants/colors";

interface CategoryBreakdownItem {
  category: string;
  amount: number;
  count: number;
  category_emoji?: string;
}

interface ExpenseHistoryContentProps {
  expenses: Expense[];
  categoryBreakdown: CategoryBreakdownItem[];
  total: number;
  totalCount: number;
  loading: boolean;
  onExpenseUpdated: () => void;
}

export function ExpenseHistoryContent({
  expenses,
  categoryBreakdown,
  total,
  totalCount,
  loading,
  onExpenseUpdated,
}: ExpenseHistoryContentProps) {
  const loadingStyle: React.CSSProperties = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "48px",
    fontSize: "18px",
    color: COLORS.secondary.s08,
  };

  return (
    <div>
      {loading ? (
        <div style={loadingStyle}>Loading...</div>
      ) : (
        <>
          <CategoryBreakdown
            categories={categoryBreakdown}
            total={total}
            totalCount={totalCount}
          />
          <div style={{ marginTop: "32px" }}>
            <CalendarExpenseTable
              expenses={expenses}
              onExpenseUpdated={onExpenseUpdated}
            />
          </div>
        </>
      )}
    </div>
  );
}

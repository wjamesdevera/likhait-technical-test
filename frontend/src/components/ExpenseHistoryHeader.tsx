import React from "react";
import YearNavigation from "./YearNavigation";
import { Button } from "../vibes";
import { COLORS } from "../constants/colors";

interface ExpenseHistoryHeaderProps {
  currentYear: number;
  onYearChange: (year: number) => void;
  onAddExpenseClick: () => void;
  onAddCategoryClick: () => void;
}

export function ExpenseHistoryHeader({
  currentYear,
  onYearChange,
  onAddExpenseClick,
  onAddCategoryClick,
}: ExpenseHistoryHeaderProps) {
  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "24px",
    justifyContent: "space-between",
  };

  const leftHeaderStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: "24px",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "40px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
    flexShrink: 0,
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: ".5rem",
    flexDirection: "column",
  };

  return (
    <div style={headerStyle}>
      <div style={leftHeaderStyle}>
        <h1 style={titleStyle}>Expense History</h1>
        <YearNavigation currentYear={currentYear} onYearChange={onYearChange} />
      </div>
      <div style={buttonGroupStyle}>
        <Button variant="primary" onClick={onAddExpenseClick}>
          Add Expense
        </Button>
        <Button variant="secondary" onClick={onAddCategoryClick}>
          + Add Category
        </Button>
      </div>
    </div>
  );
}

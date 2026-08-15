import React, { useState, useEffect } from "react";
import { getExpenses, createExpense, createCategory } from "../services/api";
import { CategoryFormData, Expense, ExpenseFormData } from "../types";
import { MonthNavigation } from "../components/MonthNavigation";
import { ExpenseHistoryHeader } from "../components/ExpenseHistoryHeader";
import { ExpenseHistoryContent } from "../components/ExpenseHistoryContent";
import { ExpenseForm } from "../components/ExpenseForm";
import { Modal } from "../vibes";
import { COLORS } from "../constants/colors";
import { CategoryForm } from "../components/CategoryForm";
import { useCategories } from "../context/CategoriesContext";
import { useUrlState } from "../hooks/useUrlState";
import { useCategoryBreakdown } from "../hooks/useCategoryBreakdown";

const HistoryPage: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const { year, month, onYearChange, onMonthChange } = useUrlState();
  const { categories, refreshCategories } = useCategories();
  const { categoryBreakdown, total, totalCount } =
    useCategoryBreakdown(expenses);

  useEffect(() => {
    fetchExpenses();
  }, [year, month]);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const data = await getExpenses(year, month);
      setExpenses(data);
    } catch (error) {
      console.error("Error fetching expenses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (data: ExpenseFormData) => {
    try {
      await createExpense(data, categories);
      setIsExpenseModalOpen(false);
      fetchExpenses();
    } catch (error) {
      console.error("Error creating expense:", error);
      throw error;
    }
  };

  const handleAddCategory = async (data: CategoryFormData) => {
    try {
      await createCategory(data.name, data.emoji);
      setIsCategoryModalOpen(false);
      await refreshCategories();
    } catch (error) {
      console.error("Error creating category:", error);
      throw error;
    }
  };

  const pageStyle: React.CSSProperties = {
    padding: "48px 64px",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  return (
    <div style={pageStyle}>
      <ExpenseHistoryHeader
        currentYear={year}
        onYearChange={onYearChange}
        onAddExpenseClick={() => setIsExpenseModalOpen(true)}
        onAddCategoryClick={() => setIsCategoryModalOpen(true)}
      />

      <MonthNavigation
        currentMonth={month}
        currentYear={year}
        onMonthChange={onMonthChange}
      />

      <ExpenseHistoryContent
        expenses={expenses}
        categoryBreakdown={categoryBreakdown}
        total={total}
        totalCount={totalCount}
        loading={loading}
        onExpenseUpdated={fetchExpenses}
      />

      <Modal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        title="Add New Category"
      >
        <CategoryForm
          onSubmit={handleAddCategory}
          onCancel={() => setIsCategoryModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isExpenseModalOpen}
        onClose={() => setIsExpenseModalOpen(false)}
        title="Add New Expense"
      >
        <ExpenseForm
          onSubmit={handleAddExpense}
          onCancel={() => setIsExpenseModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default HistoryPage;

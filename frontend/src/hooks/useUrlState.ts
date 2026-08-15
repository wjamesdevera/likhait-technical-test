import { useState, useEffect } from "react";

interface YearMonth {
  year: number;
  month: number;
}

export function useUrlState(initialYear?: number, initialMonth?: number) {
  const [yearMonth, setYearMonth] = useState<YearMonth>(() => {
    const params = new URLSearchParams(window.location.search);
    const currentDate = new Date();

    return {
      year:
        initialYear ||
        (params.get("year")
          ? parseInt(params.get("year")!)
          : currentDate.getFullYear()),
      month:
        initialMonth ||
        (params.get("month")
          ? parseInt(params.get("month")!)
          : currentDate.getMonth() + 1),
    };
  });

  const updateURL = (year: number, month: number) => {
    const params = new URLSearchParams();
    params.set("year", year.toString());
    params.set("month", month.toString());
    const newURL = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, "", newURL);
  };

  useEffect(() => {
    updateURL(yearMonth.year, yearMonth.month);
  }, [yearMonth]);

  const handleYearChange = (year: number) => {
    setYearMonth((prev) => ({ ...prev, year }));
  };

  const handleMonthChange = (month: number) => {
    setYearMonth((prev) => ({ ...prev, month }));
  };

  return {
    year: yearMonth.year,
    month: yearMonth.month,
    onYearChange: handleYearChange,
    onMonthChange: handleMonthChange,
  };
}

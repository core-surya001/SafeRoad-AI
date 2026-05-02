import React, { createContext, useContext, useState, useEffect } from 'react';

type FilterState = {
  region: string;
  city: string;
  timeRange: string;
  weather: string;
  severity: string;
};

type FilterContextType = {
  filters: FilterState;
  setFilter: (key: keyof FilterState, value: string) => void;
  dataMultiplier: number;
};

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [filters, setFilters] = useState<FilterState>({
    region: 'All Regions',
    city: 'All Cities',
    timeRange: 'Last 30 Days',
    weather: 'All Weather',
    severity: 'All Severity',
  });

  const [dataMultiplier, setDataMultiplier] = useState(1);

  const setFilter = (key: keyof FilterState, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Generate a random multiplier when filters change to simulate data fetching
  useEffect(() => {
    const newMultiplier = 0.4 + Math.random() * 0.8; // random between 0.4 and 1.2
    setDataMultiplier(newMultiplier);
  }, [filters]);

  return (
    <FilterContext.Provider value={{ filters, setFilter, dataMultiplier }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilterContext() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilterContext must be used within a FilterProvider');
  }
  return context;
}

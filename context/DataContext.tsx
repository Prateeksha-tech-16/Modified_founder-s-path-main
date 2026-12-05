
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

import { supabase } from '../services/supabase';
import {
  CompanyData,
  FounderProfile,
  MarketingIdea,
} from '../types';

interface DataContextType {
  companies: CompanyData[];
  founders: FounderProfile[];
  marketingStrategies: MarketingIdea[];
  loading: boolean;
  error: string | null;
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [companies, setCompanies] = useState<CompanyData[]>([]);
  const [founders, setFounders] = useState<FounderProfile[]>([]);
  const [marketingStrategies, setMarketingStrategies] = useState<MarketingIdea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [companyResult, founderResult, marketingResult] =
        await Promise.all([
          supabase.from('companies').select('data'),
          supabase.from('founders').select('data'),
          supabase.from('marketing_strategies').select('data'),
        ]);

      if (companyResult.error) throw companyResult.error;
      if (founderResult.error) throw founderResult.error;
      if (marketingResult.error) throw marketingResult.error;

      setCompanies(companyResult.data.map((row) => row.data as CompanyData));
      setFounders(founderResult.data.map((row) => row.data as FounderProfile));
      setMarketingStrategies(
        marketingResult.data.map((row) => row.data as MarketingIdea)
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
      console.error('Supabase data loading error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <DataContext.Provider
      value={{
        companies,
        founders,
        marketingStrategies,
        loading,
        error,
        refreshData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useAppData() {
  const context = useContext(DataContext);

  if (!context) {
    throw new Error('useAppData must be used inside DataProvider');
  }

  return context;
}

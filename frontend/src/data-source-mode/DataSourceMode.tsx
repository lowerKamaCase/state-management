import { createContext, useContext, useState, type ReactNode } from 'react';

export type DataSourceMode = 'http' | 'indexeddb';

interface DataSourceModeValue {
  readonly mode: DataSourceMode;
  readonly setMode: (mode: DataSourceMode) => void;
}

const DataSourceModeContext = createContext<DataSourceModeValue | null>(null);

export function DataSourceModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<DataSourceMode>('http');

  return (
    <DataSourceModeContext.Provider value={{ mode, setMode }}>
      {children}
    </DataSourceModeContext.Provider>
  );
}

export function useDataSourceMode() {
  const value = useContext(DataSourceModeContext);
  if (!value) {
    throw new Error('DataSourceModeProvider is missing');
  }
  return value;
}

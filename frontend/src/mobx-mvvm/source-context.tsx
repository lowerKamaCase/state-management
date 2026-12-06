import { createContext, useContext, type ReactNode } from 'react';
import { useMvvmDataSource, type MvvmDataSource } from './data-source';

const SourceContext = createContext<MvvmDataSource | null>(null);
export function MvvmSourceProvider({ children }: { children: ReactNode }) {
  return (
    <SourceContext.Provider value={useMvvmDataSource()}>
      {children}
    </SourceContext.Provider>
  );
}

export function useMvvmSource(): MvvmDataSource {
  const source = useContext(SourceContext);
  if (!source) {
    throw new Error('MvvmSourceProvider is missing');
  }
  return source;
}

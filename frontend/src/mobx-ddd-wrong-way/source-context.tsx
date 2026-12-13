import { createContext, useContext, type ReactNode } from 'react';
import { useDddDataSource, type DddDataSource } from './data-source';

const SourceContext = createContext<DddDataSource | null>(null);
export function DddSourceProvider({ children }: { children: ReactNode }) {
  return (
    <SourceContext.Provider value={useDddDataSource()}>
      {children}
    </SourceContext.Provider>
  );
}
export function useDddSource(): DddDataSource {
  const source = useContext(SourceContext);
  if (!source) {
    throw new Error('DddSourceProvider is missing');
  }
  return source;
}

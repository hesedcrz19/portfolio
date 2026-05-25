import { createContext, useContext } from 'react';

export const SchemeContext = createContext();

export function useScheme() {
  const context = useContext(SchemeContext);

  if (!context) throw new Error('useScheme must be used within SchemeProvider');

  return context;
}

import { SchemeContext } from './useScheme';
import { useEffect, useState } from 'react';
import { SCHEMES } from '@/consts/schemesConst.js';

export function SchemeProvider({ children }) {
  const [scheme, setScheme] = useState(() => {
    return (
      localStorage.getItem('scheme') ??
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? SCHEMES.DARK : SCHEMES.LIGHT)
    );
  });

  const newScheme = (scheme) => {
    setScheme(scheme);
    localStorage.setItem('scheme', scheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-scheme', scheme);
  }, [scheme]);

  return <SchemeContext.Provider value={{ scheme, newScheme }}>{children}</SchemeContext.Provider>;
}

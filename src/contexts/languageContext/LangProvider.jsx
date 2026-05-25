import { LANGUAGES } from '@/consts/languagesConst.js';
import { LangContext } from './useLang.js';

export function LangProvider({ lang = LANGUAGES.DEFAULT, children }) {
  console.log(lang);
  return <LangContext.Provider value={{ lang }}>{children}</LangContext.Provider>;
}

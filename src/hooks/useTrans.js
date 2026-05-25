import { useLang } from '@/contexts/languageContext/useLang';
import { TRANSLATIONS, LANGUAGES } from '@/consts/languagesConst';

export function useTrans() {
  const { lang } = useLang();

  const trans = TRANSLATIONS[lang] ?? TRANSLATIONS[LANGUAGES.ENGLISH];
  const existsTrans = (lang) => TRANSLATIONS[lang];
  const t = (path = '') => {
    return path.split('.').reduce((acc, key) => acc?.[key], trans) ?? path;
  };

  return { t, existsTrans };
}

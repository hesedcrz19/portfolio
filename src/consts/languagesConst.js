import { spanishTrans } from '../i18n/spanish.js';
import { englishTrans } from '../i18n/english.js';

export const LANGUAGES = {
  SPANISH: 'es',
  ENGLISH: 'en',
  DEFAULT: 'en',
};

export const TRANSLATIONS = {
  [LANGUAGES.SPANISH]: spanishTrans,
  [LANGUAGES.ENGLISH]: englishTrans,
};

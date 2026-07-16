import Header from '../components/Header.jsx';
import Contact from '@/components/Contact.jsx';
import { LANGUAGES, TRANSLATIONS } from '@/consts/languagesConst.js';
import { Outlet, useParams } from 'react-router';
import { LangProvider } from '@/contexts/languageContext/LangProvider.jsx';
import { SchemeProvider } from '@/contexts/schemeContext/SchemeProvider.jsx';
import { RedirectToLang } from '@/components/RedirectToLang.jsx';

export default function MainLayout() {
  const { lang } = useParams();

  return (
    <LangProvider lang={lang}>
      <SchemeProvider>
        <Header />
        <main>
          {TRANSLATIONS[lang] ? <Outlet /> : <RedirectToLang language={LANGUAGES.SPANISH} />}
        </main>
        <footer>
          <Contact />
        </footer>
      </SchemeProvider>
    </LangProvider>
  );
}

import Header from '../components/Header.jsx';
import Contact from '@/components/Contact.jsx';
import Page404 from '@/pages/Page404.jsx';
import { LANGUAGES, TRANSLATIONS } from '@/consts/languagesConst.js';
import { Outlet, useParams } from 'react-router';
import { LangProvider } from '@/contexts/languageContext/LangProvider.jsx';
import { SchemeProvider } from '@/contexts/schemeContext/SchemeProvider.jsx';

export default function MainLayout() {
  const { lang } = useParams();

  return (
    <LangProvider lang={TRANSLATIONS[lang] ? lang : LANGUAGES.DEFAULT}>
      <SchemeProvider>
        <Header />
        <main>{TRANSLATIONS[lang] ? <Outlet /> : <Page404 />}</main>
        <footer>
          <Contact />
        </footer>
      </SchemeProvider>
    </LangProvider>
  );
}

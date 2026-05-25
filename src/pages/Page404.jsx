import './page404.css';
import { useTrans } from '@/hooks/useTrans';
import { useLang } from '@/contexts/languageContext/useLang';
import { Link } from 'react-router';

export default function Page404() {
  const { t } = useTrans();
  const { lang } = useLang();

  return (
    <section id="page404">
      <h1>404</h1>
      <p>{t('404.paragraph')}</p>
      <Link to={`/${lang}`}>{t('404.link')}</Link>
    </section>
  );
}

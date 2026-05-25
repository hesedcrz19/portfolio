import './hero.css';
import { motion } from 'motion/react';
import { useTrans } from '@/hooks/useTrans.js';
import { useLang } from '@/contexts/languageContext/useLang';
import { Link } from 'react-router';

const links = [
  {
    Svg: () => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <path d="M160.2 25C152.3 6.1 131.7-3.9 112.1 1.4l-5.5 1.5c-64.6 17.6-119.8 80.2-103.7 156.4 37.1 175 174.8 312.7 349.8 349.8 76.3 16.2 138.8-39.1 156.4-103.7l1.5-5.5c5.4-19.7-4.7-40.3-23.5-48.1l-97.3-40.5c-16.5-6.9-35.6-2.1-47 11.8l-38.6 47.2C233.9 335.4 177.3 277 144.8 205.3L189 169.3c13.9-11.3 18.6-30.4 11.8-47L160.2 25z" />
      </svg>
    ),
    text: 'hero.contactMe',
    href: 'contact',
  },
  {
    Svg: () => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
        <path d="M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-277.5c0-17-6.7-33.3-18.7-45.3L258.7 18.7C246.7 6.7 230.5 0 213.5 0L64 0zM325.5 176L232 176c-13.3 0-24-10.7-24-24L208 58.5 325.5 176z" />
      </svg>
    ),
    text: 'CV',
    href: 'skills',
  },
];

export default function Hero() {
  const { t } = useTrans();
  const { lang } = useLang();

  return (
    <section id="about">
      <article className="hero-content">
        <h1>{t('hero.h1')}</h1>
        <p className="description">
          {t('hero.description.before')}
          <span>frontend,</span> <span>backend</span>
          {t('hero.description.separator')}
          <span>{t('hero.description.designUX-UI')}</span>
          {t('hero.description.after')}
        </p>
        <div className="links">
          {links.map(({ text, href, Svg }, i) => (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (i * 2) / 10 + 0.9 }}
              key={i}
            >
              <Link to={`/${lang}/${href}`} className="link">
                {t(text)}
                <Svg />
              </Link>
            </motion.div>
          ))}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <a href="/text.txt" className="link">
              PDF
            </a>
          </motion.div>
        </div>
      </article>
    </section>
  );
}

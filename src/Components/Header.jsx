import './header.css';
import { LANGUAGES } from '@/consts/languagesConst.js';
import { SCHEMES } from '@/consts/schemesConst.js';
import { motion } from 'motion/react';
import { stagger } from 'motion';
import { Link, useLocation, useNavigate } from 'react-router';
import { useState } from 'react';
import { useTrans } from '@/hooks/useTrans.js';
import { useLang } from '@/contexts/languageContext/useLang.js';
import { useScheme } from '@/contexts/schemeContext/useScheme.js';

const ulVariants = {
  hidden: { boxShadow: null },
  visible: {
    boxShadow: 'var(--inner-shadow)',
    transition: { duration: 0.5, delayChildren: stagger(0.1, { startDelay: 0.5 }) },
  },
};
const linkVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const links = [
  {
    href: 'about',
    label: 'header.aboutMe',
  },
  {
    href: 'skills',
    label: 'header.skills',
  },
  {
    href: 'projects',
    label: 'header.projects',
  },
];

const configVariants = {
  hidden: {},
  visible: {},
};
const configPopupVariants = {
  hidden: { display: 'none', opacity: 0, scale: 0, top: 0 },
  visible: { display: 'flex', opacity: 1, scale: 1, top: '100%' },
};

export default function Header() {
  const [langOpen, setLangOpen] = useState(false);
  const [schemeOpen, setSchemeOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { t } = useTrans();
  const { lang } = useLang();
  const { scheme, newScheme } = useScheme();

  const actualScheme = scheme === SCHEMES.DARK ? t('header.dark') : t('header.light');

  const setNewLang = (e, lang) => {
    e.stopPropagation();
    const newPath = `/${lang}/${pathname.split('/').slice(2).join('/')}`;
    navigate(newPath);
    setLangOpen(false);
  };

  const changeScheme = (e, scheme) => {
    e.stopPropagation();
    newScheme(scheme);
    setSchemeOpen(false);
  };

  return (
    <header id="header">
      <nav>
        <motion.ul variants={ulVariants} initial={'hidden'} animate={'visible'}>
          <motion.li variants={linkVariants}>
            <motion.button
              className="lang"
              variants={configVariants}
              initial={schemeOpen ? 'visible' : 'hidden'}
              animate={langOpen ? 'visible' : 'hidden'}
              whileHover={'visible'}
              onClick={() => {
                setLangOpen((prev) => !prev);
              }}
            >
              {lang === LANGUAGES.SPANISH ? 'Español' : 'English'}
              <motion.ul className="lang-popup" variants={configPopupVariants}>
                <button onClick={(e) => setNewLang(e, LANGUAGES.SPANISH)}>Español</button>
                <button onClick={(e) => setNewLang(e, LANGUAGES.ENGLISH)}>English</button>
              </motion.ul>
            </motion.button>
          </motion.li>

          {links.map(({ href, label }, i) => {
            return (
              <motion.li variants={linkVariants} key={i}>
                <Link to={`/${lang}/${href}`}>{t(label)}</Link>
              </motion.li>
            );
          })}

          <motion.li className="scheme" variants={linkVariants}>
            <motion.button
              className="scheme"
              variants={configVariants}
              initial={schemeOpen ? 'visible' : 'hidden'}
              animate={schemeOpen ? 'visible' : 'hidden'}
              whileHover={'visible'}
              onClick={() => {
                setSchemeOpen((prev) => !prev);
              }}
            >
              {actualScheme}
              <motion.ul className="scheme-popup" variants={configPopupVariants}>
                <button onClick={(e) => changeScheme(e, SCHEMES.DARK)}>{t('header.dark')}</button>
                <button onClick={(e) => changeScheme(e, SCHEMES.LIGHT)}>{t('header.light')}</button>
              </motion.ul>
            </motion.button>
          </motion.li>
        </motion.ul>
      </nav>
    </header>
  );
}

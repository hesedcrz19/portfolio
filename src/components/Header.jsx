import './header.css';
import { LANGUAGES_TEXT, LANGUAGES_LIST } from '@/consts/languagesConst.js';
import { SCHEMES_LIST, SCHEMES_TEXT } from '@/consts/schemesConst.js';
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

  const setNewLang = (e, lang) => {
    const newPath = `/${lang}/${pathname.split('/').slice(2).join('/')}`;
    navigate(newPath);
    setLangOpen(false);
  };

  const changeScheme = (e, scheme) => {
    newScheme(scheme);
    setSchemeOpen(false);
  };

  return (
    <header id="header">
      <nav>
        <motion.ul variants={ulVariants} initial={'hidden'} animate={'visible'}>
          <motion.li variants={linkVariants}>
            <motion.div
              variants={configVariants}
              initial={schemeOpen ? 'visible' : 'hidden'}
              animate={langOpen ? 'visible' : 'hidden'}
              whileHover={'visible'}
            >
              <button
                className="lang"
                onClick={() => {
                  setLangOpen((prev) => !prev);
                }}
              >
                {t(LANGUAGES_TEXT[lang])}
              </button>
              <motion.ul className="lang-popup" variants={configPopupVariants}>
                {LANGUAGES_LIST.map(([lang, text]) => (
                  <button onClick={(e) => setNewLang(e, lang)} key={lang}>
                    {t(text)}
                  </button>
                ))}
              </motion.ul>
            </motion.div>
          </motion.li>

          {links.map(({ href, label }, i) => {
            return (
              <motion.li variants={linkVariants} key={i}>
                <Link to={`/${lang}/${href}`}>{t(label)}</Link>
              </motion.li>
            );
          })}

          <motion.li className="scheme" variants={linkVariants}>
            <motion.div
              variants={configVariants}
              initial={schemeOpen ? 'visible' : 'hidden'}
              animate={schemeOpen ? 'visible' : 'hidden'}
              whileHover={'visible'}
            >
              <button
                className="scheme"
                onClick={() => {
                  setSchemeOpen((prev) => !prev);
                }}
              >
                {t(SCHEMES_TEXT[scheme])}
              </button>
              <motion.ul className="scheme-popup" variants={configPopupVariants}>
                {SCHEMES_LIST.map(([scheme, text]) => (
                  <button onClick={(e) => changeScheme(e, scheme)} key={scheme}>
                    {t(text)}
                  </button>
                ))}
              </motion.ul>
            </motion.div>
          </motion.li>
        </motion.ul>
      </nav>
    </header>
  );
}

import { motion } from 'motion/react';
import { useTrans } from '@/hooks/useTrans';
import { useState } from 'react';

const cvStates = {
  see: 'see',
  download: 'download',
};

export function CvButton() {
  const { t } = useTrans();
  const [cvState, setCvState] = useState(cvStates.see);
  const [optionsOpen, setOptionsOpen] = useState(false);

  const changeState = () => {
    setOptionsOpen(false);
    const newState = cvState === cvStates.see ? cvStates.download : cvStates.see;
    setCvState(newState);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="link"
    >
      <div className="cv-container">
        <a
          href="/JoséHesedCruzHernández_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          download={cvState === cvStates.download}
        >
          {cvState === cvStates.see ? t('hero.seeCV') : t('hero.downloadCV')}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512">
            <path d="M64 0C28.7 0 0 28.7 0 64L0 448c0 35.3 28.7 64 64 64l256 0c35.3 0 64-28.7 64-64l0-277.5c0-17-6.7-33.3-18.7-45.3L258.7 18.7C246.7 6.7 230.5 0 213.5 0L64 0zM325.5 176L232 176c-13.3 0-24-10.7-24-24L208 58.5 325.5 176z" />
          </svg>
        </a>
        <button onClick={() => setOptionsOpen((state) => !state)} className="more-options">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#1f1f1f"
            className={optionsOpen ? 'open' : 'close'}
          >
            <path d="M480-360 280-560h400L480-360Z" />
          </svg>
        </button>
      </div>
      <ul className={optionsOpen ? 'open' : 'close'}>
        <li>
          <button onClick={changeState} disabled={!optionsOpen}>
            {cvState === cvStates.see ? t('hero.downloadCV') : t('hero.seeCV')}
          </button>
        </li>
      </ul>
    </motion.div>
  );
}

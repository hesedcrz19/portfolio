import { motion, stagger } from 'motion/react';
import { SKILLS_LIST } from '../consts/skillsConst.js';
import { useTrans } from '@/hooks/useTrans.js';

const articleVariants = {
  hidden: {
    opacity: 0,
    scale: 0.7,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.2,
      delayChildren: stagger(0.1, { startDelay: 0.2 }),
    },
  },
};
const titleVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2 },
  },
};
const techsVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, delayChildren: stagger(0.05, { startDelay: 0.1 }) },
  },
};
const techVariants = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', duration: 0.3 },
  },
};
const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.6,
  },
  visible: {
    opacity: 1,
    scale: 1,
  },
};

export function Project({ title, description, techs, image, webUrl, gitHubUrl, inDevelopment }) {
  const { t } = useTrans();
  const techsInfo = SKILLS_LIST.filter((tech) => techs.includes(tech.text));

  return (
    <motion.article
      className="project"
      variants={articleVariants}
      initial={'hidden'}
      whileInView={'visible'}
      viewport={{ once: true, margin: '-100px 0px' }}
    >
      <header>
        <motion.div className="title-container" variants={titleVariants}>
          <h3>{title}</h3>
          {inDevelopment ? <p>{t('projects.inDevelopment')}</p> : <></>}
        </motion.div>
        <motion.p className="description" variants={titleVariants}>
          {t(description)}
        </motion.p>
      </header>
      <motion.div className="technologies" variants={techsVariants}>
        {t('projects.technologies')}:
        <ul>
          {techsInfo.map(({ text, color, accent, Svg }, i) => (
            <motion.li
              style={{ '--icon-color': color, '--accent': accent }}
              key={i}
              variants={techVariants}
            >
              {text}
              <Svg aria-hidden />
            </motion.li>
          ))}
        </ul>
      </motion.div>
      <div className="img-container">
        <motion.img src={image} alt={title} variants={imageVariants} />
        <div className="img-layer">
          <ul className="img-links">
            <li>
              <a href={webUrl} target="_blank" rel="noopener noreferrer">
                Web
                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960">
                  <path d="M325-111.5q-73-31.5-127.5-86t-86-127.5Q80-398 80-480.5t31.5-155q31.5-72.5 86-127t127.5-86Q398-880 480.5-880t155 31.5q72.5 31.5 127 86t86 127Q880-563 880-480.5T848.5-325q-31.5 73-86 127.5t-127 86Q563-80 480.5-80T325-111.5ZM480-162q26-36 45-75t31-83H404q12 44 31 83t45 75Zm-104-16q-18-33-31.5-68.5T322-320H204q29 50 72.5 87t99.5 55Zm208 0q56-18 99.5-55t72.5-87H638q-9 38-22.5 73.5T584-178ZM170-400h136q-3-20-4.5-39.5T300-480q0-21 1.5-40.5T306-560H170q-5 20-7.5 39.5T160-480q0 21 2.5 40.5T170-400Zm216 0h188q3-20 4.5-39.5T580-480q0-21-1.5-40.5T574-560H386q-3 20-4.5 39.5T380-480q0 21 1.5 40.5T386-400Zm268 0h136q5-20 7.5-39.5T800-480q0-21-2.5-40.5T790-560H654q3 20 4.5 39.5T660-480q0 21-1.5 40.5T654-400Zm-16-240h118q-29-50-72.5-87T584-782q18 33 31.5 68.5T638-640Zm-234 0h152q-12-44-31-83t-45-75q-26 36-45 75t-31 83Zm-200 0h118q9-38 22.5-73.5T376-782q-56 18-99.5 55T204-640Z" />
                </svg>
              </a>
            </li>
            <li>
              <a href={gitHubUrl} target="_blank" rel="author noopener noreferrer">
                GitHub
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                  <path d="M216.5 362.5c-66-8-112.5-55.5-112.5-117 0-25 9-52 24-70-6.5-16.5-5.5-51.5 2-66 20-2.5 47 8 63 22.5 19-6 39-9 63.5-9s44.5 3 62.5 8.5c15.5-14 43-24.5 63-22 7 13.5 8 48.5 1.5 65.5 16 19 24.5 44.5 24.5 70.5 0 61.5-46.5 108-113.5 116.5 17 11 28.5 35 28.5 62.5l0 52C323 491.5 335.5 500 350.5 494 441 459.5 512 369 512 257 512 115.5 397 0 255.5 0S0 115.5 0 257c0 111 70.5 203 165.5 237.5 13.5 5 26.5-4 26.5-17.5l0-40c-7 3-16 5-24 5-33 0-52.5-18-66.5-51.5-5.5-13.5-11.5-21.5-23-23-6-.5-8-3-8-6 0-6 10-10.5 20-10.5 14.5 0 27 9 40 27.5 10 14.5 20.5 21 33 21s20.5-4.5 32-16c8.5-8.5 15-16 21-21z" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </motion.article>
  );
}

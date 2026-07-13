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

export function Project({ title, description, techs, image, url, inDevelopment }) {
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
          {inDevelopment ?? <p>{t('projects.inDevelopment')}</p>}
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
      <a href={url} target="_blank" rel="noopener noreferrer">
        <motion.img src={image} alt={title} variants={imageVariants} />
      </a>
    </motion.article>
  );
}

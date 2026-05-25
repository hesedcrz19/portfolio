import './skills.css';
import { motion, stagger } from 'motion/react';
import { SKILLS } from '../consts/skillsConst.js';
import { useTrans } from '@/hooks/useTrans';

const containerVariants = {
  hidden: {
    transition: { delayChildren: stagger(0.05, { from: 'last' }) },
  },
  visible: {
    transition: { delayChildren: stagger(0.05) },
  },
};
const viewport = { once: true, margin: '-100px 0px' };
const titleVariants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
  },
};
const iconsVariants = {
  hidden: {
    opacity: 0,
    scale: 0.5,
    transition: { type: 'spring' },
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring' },
  },
};

const sections = [
  {
    label: 'Frontend',
    skills: SKILLS.frontEnd,
  },
  {
    label: 'Backend',
    skills: SKILLS.backEnd,
  },
  {
    label: 'skills.others',
    skills: SKILLS.others,
  },
];

export default function Skills() {
  const { t } = useTrans();
  return (
    <section id="skills">
      {sections.map(({ label, skills }) => (
        <motion.section
          key={label}
          variants={containerVariants}
          initial={'hidden'}
          animate={'hidden'}
          whileInView={'visible'}
          viewport={viewport}
        >
          <motion.h2 variants={titleVariants}>{t(label)}</motion.h2>
          <div className="grid">
            {skills.map(({ Svg, text, color, accent }, i) => (
              <motion.article
                style={{ '--icon-color': color, '--accent': accent }}
                variants={iconsVariants}
                key={i}
              >
                <Svg aria-hidden />
                {text}
              </motion.article>
            ))}
          </div>
        </motion.section>
      ))}
    </section>
  );
}

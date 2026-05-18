import './skills.css';
import { motion } from 'motion/react';
import { SKILLS } from '../const';

const inView = {
  opacity: 1,
  scale: 1,
  transition: {
    duration: 0.2,
    opacity: {
      duration: 0.3,
    },
  },
};

const initial = { opacity: 0, scale: 0.5 };

export default function Skills() {
  return (
    <section id="skills">
      <motion.section
        className="frontend"
        initial={initial}
        whileInView={inView}
        viewport={{ once: true }}
      >
        <h2>Frontend</h2>
        <div className="grid">
          {SKILLS.frontEnd.map(({ Svg, text, color }, i) => (
            <article style={{ '--icon-color': color }} key={i}>
              <Svg aria-hidden />
              {text}
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="backend"
        initial={initial}
        whileInView={inView}
        viewport={{ once: true }}
      >
        <h2>Backend</h2>
        <div className="grid">
          {SKILLS.backEnd.map(({ Svg, text, color }, i) => (
            <article style={{ '--icon-color': color }} key={i}>
              <Svg aria-hidden />
              {text}
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section
        className="others"
        initial={initial}
        whileInView={inView}
        viewport={{ once: true }}
      >
        <h2>Others</h2>
        <div className="grid">
          {SKILLS.others.map(({ Svg, text, color }, i) => (
            <article style={{ '--icon-color': color }} key={i}>
              <Svg aria-hidden />
              {text}
            </article>
          ))}
        </div>
      </motion.section>
    </section>
  );
}

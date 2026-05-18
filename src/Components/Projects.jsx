import './projects.css';
import image from '../assets/website-image.jpg';
import { motion } from 'motion/react';
import { SKILLS_LIST } from '../const';

const technologies1 = [
  'CSS',
  'JavaScript',
  'React',
  'Zustand',
  'React router',
  'NodeJs',
  'Express',
];
const technologiesList1 = SKILLS_LIST.filter((technology) =>
  technologies1.includes(technology.text),
);

export default function Projects() {
  return (
    <section id="projects">
      <motion.div
        className="stripe"
        initial={{ height: 0 }}
        whileInView={{ height: '100%' }}
        transition={{ duration: 1, delay: 0.3 }}
        viewport={{ once: true }}
      ></motion.div>
      <motion.div
        className="stripe"
        initial={{ height: 0 }}
        whileInView={{ height: '100%' }}
        transition={{ duration: 1, delay: 0.4 }}
        viewport={{ once: true }}
      ></motion.div>

      <motion.h2
        initial={{ boxShadow: null, opacity: 0, y: 10 }}
        whileInView={{ boxShadow: 'var(--inner-shadow)', opacity: 1, y: 0 }}
        transition={{
          duration: 0.5,
          boxShadow: {
            duration: 0.5,
            delay: 0.5,
          },
        }}
        viewport={{ once: true }}
      >
        Projects
      </motion.h2>

      <motion.article
        className="project"
        initial={{ opacity: 0, scale: 0.7 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        viewport={{ once: true }}
      >
        <header>
          <h3>FakeStore</h3>
          <p className="description">
            Find the product that you want, filter by title, category or price and order the
            products by price.
          </p>
        </header>
        <div className="technologies">
          Technologies:
          <ul>
            {technologiesList1.map(({ text, color, accent, Svg }, i) => (
              <li style={{ '--icon-color': color, '--accent': accent }} key={i}>
                {text}
                <Svg aria-hidden />
              </li>
            ))}
          </ul>
        </div>
        <a href="">
          <img src={image} alt="" />
        </a>
      </motion.article>
    </section>
  );
}

import './projects.css';
import { motion } from 'motion/react';
import { Project } from './Project';
import { PROJECTS } from '../consts/projectsConst.js';
import { useTrans } from '@/hooks/useTrans';

export default function Projects() {
  const { t } = useTrans();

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
        {t('projects.projects')}
      </motion.h2>

      {PROJECTS.map(({ title, description, techs, image, url }, i) => (
        <Project
          key={i}
          title={title}
          description={description}
          image={image}
          techs={techs}
          url={url}
        />
      ))}
    </section>
  );
}

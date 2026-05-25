import Hero from '../components/Hero.jsx';
import Skills from '../components/skills.jsx';
import Projects from '../components/Projects.jsx';
import { useParams } from 'react-router';
import { useEffect } from 'react';

export default function Home() {
  const { id } = useParams();

  useEffect(() => {
    if (!id) return;
    const element = document.getElementById(id);
    if (!element) return;
    element.scrollIntoView({ behavior: 'smooth' });
  }, [id]);
  return (
    <>
      <Hero />
      <Skills />
      <Projects />
    </>
  );
}

import {
  CSS_SVG,
  EXPRESS_SVG,
  GIT_SVG,
  HTML_SVG,
  JS_SVG,
  TS_SVG,
  NODE_SVG,
  REACT_ROUTER_SVG,
  REACT_SVG,
  VITE_SVG,
  VITEST_SVG,
  ZUSTAND_SVG,
} from '../components/Icons.jsx';

export const SKILLS = {
  frontEnd: [
    {
      Svg: HTML_SVG,
      text: 'HTML',
      color: '#e34c26',
      accent: '#eee',
    },
    {
      Svg: CSS_SVG,
      text: 'CSS',
      color: '#264de4',
      accent: '#eee',
    },
    {
      Svg: JS_SVG,
      text: 'JavaScript',
      color: '#F0DB4F',
      accent: '#fff',
    },
    {
      Svg: TS_SVG,
      text: 'Typescript',
      color: '#3178C6',
      accent: '#eee',
    },
    {
      Svg: REACT_SVG,
      text: 'React',
      color: '#61DBFB',
      accent: '#444',
    },
  ],
  backEnd: [
    {
      Svg: NODE_SVG,
      text: 'NodeJs',
      color: '#68A063',
      accent: '#eee',
    },
    {
      Svg: EXPRESS_SVG,
      text: 'Express',
      color: '#000',
      accent: '#eee',
    },
  ],
  others: [
    {
      Svg: GIT_SVG,
      text: 'Git',
      color: '#F1502F',
      accent: '#eee',
    },
    {
      Svg: VITE_SVG,
      text: 'Vite',
      color: '#863BFF',
      accent: '#eee',
    },
    {
      Svg: VITEST_SVG,
      text: 'Vitest',
      color: '#EBB02D',
      accent: '#eee',
    },
    {
      Svg: ZUSTAND_SVG,
      text: 'Zustand',
      color: '#e3692d',
      accent: '#eee',
    },
    {
      Svg: REACT_ROUTER_SVG,
      text: 'React router',
      color: '#ca4245',
      accent: '#eee',
    },
  ],
};

export let SKILLS_LIST = [];

for (const category in SKILLS) {
  const skills = SKILLS[category];
  SKILLS_LIST = SKILLS_LIST.concat(skills);
}

import SkillCard from './SkillCard';

import htmlLogo from '../assets/html.png';
import cssLogo from '../assets/css.png';
import jsLogo from '../assets/js.png';
import bootstrapLogo from '../assets/bootstrap.png';
import nodeLogo from '../assets/nodejs.png';
import reactLogo from '../assets/react.png';
import phpLogo from '../assets/php.png';
import laravelLogo from '../assets/laravel.png';
import javaLogo from '../assets/java.png';
import springLogo from '../assets/spring.png';
import vueLogo from '../assets/vue.png';
import tailwindLogo from '../assets/tailwind.png';

const skills = [
  { name: 'HTML', color: '#f97316', percent: 90, logo: htmlLogo },
  { name: 'CSS', color: '#3b82f6', percent: 85, logo: cssLogo },
  { name: 'JavaScript', color: '#facc15', percent: 70, logo: jsLogo },
  { name: 'Bootstrap', color: '#a855f7', percent: 80, logo: bootstrapLogo },
  { name: 'Tailwind', color: '#22d3ee', percent: 80, logo: tailwindLogo },
  { name: 'Node JS', color: '#22c55e', percent: 60, logo: nodeLogo },
  { name: 'React', color: '#22d3ee', percent: 40, logo: reactLogo },
  { name: 'Vue', color: '#22c550', percent: 30, logo: vueLogo },
  { name: 'PHP', color: '#cbd5e1', percent: 85, logo: phpLogo },
  { name: 'Laravel', color: '#ef4444', percent: 35, logo: laravelLogo },
  { name: 'Java', color: '#0ea5e9', percent: 50, logo: javaLogo },
  { name: 'Spring Boot', color: '#4ade80', percent: 60, logo: springLogo },
];

export default function SkillsGrid() {
  return (
    <div className="bg-gray-800 p-6 rounded-2xl text-center text-cyan-300 pb-12">
      <h2 className="text-xl font-bold mb-6">Mis habilidades de software</h2>
      <div className=" flex flex-wrap justify-center gap-6">
        {skills.map((skill, index) => (
          <SkillCard key={index} {...skill} />
        ))}
      </div>
    </div>
  );
}

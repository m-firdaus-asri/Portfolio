import React from 'react';
import { motion } from 'framer-motion';
import { SiAngular, SiCss3, SiFlutter, SiHtml5, SiJavascript, SiMysql } from 'react-icons/si';
import csharpLogo from '../assets/projects/csharp.png';
import figmaLogo from '../assets/projects/Figma.png';
import firebaseLogo from '../assets/projects/Firebase.png';
import gitLogo from '../assets/projects/Git.png';
import laravelLogo from '../assets/projects/Laravel.png';
import mauiLogo from '../assets/projects/maui.png';
import phpLogo from '../assets/projects/php.png';
import postgresLogo from '../assets/projects/Postgresql.png';
import reactLogo from '../assets/projects/React.png';
import tailwindLogo from '../assets/projects/Tailwind.png';
import visualStudioLogo from '../assets/projects/vs.png';
import vsCodeLogo from '../assets/projects/vscode.png';

const skills = [
  { label: 'JavaScript', icon: SiJavascript, color: '#9b7200' },
  { label: 'React', image: reactLogo },
  { label: 'HTML', icon: SiHtml5, color: '#e34f26' },
  { label: 'CSS', icon: SiCss3, color: '#1572b6' },
  { label: 'Tailwind CSS', image: tailwindLogo },
  { label: 'Angular', icon: SiAngular, color: '#c3002f' },
  { label: 'PHP', image: phpLogo },
  { label: 'Laravel', image: laravelLogo },
  { label: 'MySQL', icon: SiMysql, color: '#4479a1' },
  { label: 'PostgreSQL', image: postgresLogo },
  { label: 'Firebase', image: firebaseLogo },
  { label: 'C#', image: csharpLogo },
  { label: '.NET MAUI', image: mauiLogo },
  { label: 'Flutter', icon: SiFlutter, color: '#027bb5' },
  { label: 'Git', image: gitLogo },
  { label: 'Figma', image: figmaLogo },
  { label: 'VS Code', image: vsCodeLogo },
  { label: 'Visual Studio', image: visualStudioLogo },
];

export default function Skills({ variants }) {
  return (
    <section className="stack-section section-wrap" id="stack" aria-labelledby="skills-title">
      <div className="section-heading">
        <h2 id="skills-title">Technical skills</h2>
      </div>

      <motion.ul
        className="skill-list"
        role="list"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={variants}
      >
        {skills.map(({ label, image, icon: Icon, color }) => (
          <li className="skill-item" key={label}>
            {Icon ? (
              <Icon className="skill-logo" color={color} aria-hidden="true" />
            ) : (
              <img className="skill-logo" src={image} alt="" width="48" height="48" loading="lazy" />
            )}
            <span className="skill-name">{label}</span>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}

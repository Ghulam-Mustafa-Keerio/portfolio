'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiArrowDown, FiArrowRight } from 'react-icons/fi';
import { SiPython, SiPytorch, SiFastapi, SiDocker } from 'react-icons/si';
import FloatingParticles from './FloatingParticles';

const roles = ['AI Engineer', 'Machine Learning Engineer', 'Generative AI Developer'];
const techBadges = [
  { icon: SiPython, label: 'Python' },
  { icon: SiPytorch, label: 'PyTorch' },
  { icon: SiFastapi, label: 'FastAPI' },
  { icon: SiDocker, label: 'Docker' },
];

export default function Hero() {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const timer = setTimeout(() => {
      if (!isDeleting && displayText.length < role.length) {
        setDisplayText(role.slice(0, displayText.length + 1));
      } else if (!isDeleting) {
        setIsDeleting(true);
      } else if (displayText.length > 0) {
        setDisplayText(role.slice(0, displayText.length - 1));
      } else {
        setIsDeleting(false);
        setCurrentRole((previous) => (previous + 1) % roles.length);
      }
    }, isDeleting ? 45 : displayText.length === role.length ? 1500 : 85);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentRole]);

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(59,130,246,0.07),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.06),transparent_60%)]" />
      </div>
      <FloatingParticles />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
        <div className="text-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-7">
            <span className="inline-flex rounded-full border border-blue-200 dark:border-blue-900 px-4 py-2 text-sm text-blue-700 dark:text-blue-300">
              BSc Data Science Graduate · Pakistan
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
            <span className="text-slate-900 dark:text-white">Ghulam Mustafa</span>
            <span className="block text-gradient">Building practical AI systems.</span>
          </motion.h1>
          <div className="h-12 mb-5">
            <p className="text-2xl sm:text-3xl font-semibold text-blue-700 dark:text-blue-300">
              {displayText}<span className="animate-pulse">|</span>
            </p>
          </div>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed">
            I design and build AI-powered applications, machine-learning workflows, and backend services — from model experimentation to usable software.
          </motion.p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {techBadges.map(({ icon: Icon, label }) => (
              <span key={label} className="glass px-4 py-2 rounded-full inline-flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                <Icon />{label}
              </span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <button onClick={() => scrollToSection('#projects')}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2">
              Explore projects <FiArrowRight />
            </button>
            <button onClick={() => scrollToSection('#contact')}
              className="px-8 py-4 border border-slate-300 dark:border-slate-600 rounded-lg font-semibold text-slate-800 dark:text-white hover:border-blue-500 transition">
              Get in touch
            </button>
          </div>
          <div className="flex justify-center gap-4">
            <a href="https://github.com/Ghulam-Mustafa-Keerio" target="_blank" rel="noopener noreferrer"
              aria-label="GitHub" className="glass p-4 rounded-lg"><FiGithub size={23} /></a>
            <a href="https://www.linkedin.com/in/ghulammustafakeerio" target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn" className="glass p-4 rounded-lg"><FiLinkedin size={23} /></a>
          </div>
        </div>
      </div>
      <button aria-label="Scroll to about section" onClick={() => scrollToSection('#about')}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-slate-500">
        <FiArrowDown size={24} />
      </button>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiBookOpen, FiCode, FiLayers } from 'react-icons/fi';

const education = {
  degree: 'Bachelor of Science in Data Science',
  institution: 'Quaid-e-Awam University of Engineering, Science & Technology (QUEST)',
  status: 'Completed',
  focus: 'Data science, machine learning, statistical analysis, and applied AI',
};

const focusAreas = [
  'Applied machine learning and model evaluation',
  'Generative AI, LLM applications, and retrieval-augmented generation',
  'Python backend development and API integration',
  'Deployable data and AI applications',
];

export default function Experience() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="experience" ref={ref} className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 mb-3">Background</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Education & <span className="text-gradient">Engineering Focus</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            Academic foundation and the technical areas reflected in my project work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.article initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7 bg-slate-50 dark:bg-slate-900/60">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"><FiBookOpen size={22} /></span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Education</h3>
            </div>
            <p className="text-xl font-semibold text-slate-900 dark:text-white mb-3">{education.degree}</p>
            <p className="text-slate-700 dark:text-slate-300 mb-4">{education.institution}</p>
            <span className="inline-flex px-3 py-1 rounded-full text-sm bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300 mb-4">{education.status}</span>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{education.focus}</p>
          </motion.article>

          <motion.article initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7 bg-slate-50 dark:bg-slate-900/60">
            <div className="flex items-center gap-3 mb-6">
              <span className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300"><FiLayers size={22} /></span>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Technical Focus</h3>
            </div>
            <ul className="space-y-4">
              {focusAreas.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 dark:text-slate-300">
                  <FiCode className="mt-1 flex-shrink-0 text-blue-600 dark:text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

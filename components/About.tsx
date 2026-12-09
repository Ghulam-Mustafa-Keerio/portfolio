'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCheckCircle } from 'react-icons/fi';

const capabilities = [
  'Develop machine-learning workflows and evaluate model behaviour.',
  'Build AI-enabled applications with APIs and backend services.',
  'Integrate language models into practical software workflows.',
  'Connect model inference, data processing, and user-facing interfaces.',
];

export default function About() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" ref={ref} className="py-20 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 mb-3">About</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Turning AI concepts into <span className="text-gradient">working software.</span>
          </h2>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <motion.div initial={{ opacity: 0, x: -18 }} animate={isInView ? { opacity: 1, x: 0 } : {}}>
            <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300 mb-5">
              I am Ghulam Mustafa, a BSc Data Science graduate from QUEST University. My project work focuses on applied machine learning, Generative AI, and backend development.
            </p>
            <p className="leading-relaxed text-slate-600 dark:text-slate-400">
              I enjoy working across the AI application lifecycle: understanding a problem, preparing data, experimenting with models, building APIs, and presenting results through usable interfaces. I value clear documentation, reproducible evaluation, and honest reporting of system limitations.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 18 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-7">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-5">What I build</h3>
            <ul className="space-y-4">
              {capabilities.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 dark:text-slate-300">
                  <FiCheckCircle className="mt-1 flex-shrink-0 text-blue-600 dark:text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

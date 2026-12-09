'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiGithub, FiLinkedin, FiExternalLink } from 'react-icons/fi';

const contactLinks = [
  {
    label: 'GitHub',
    value: '@Ghulam-Mustafa-Keerio',
    href: 'https://github.com/Ghulam-Mustafa-Keerio',
    description: 'Explore source code, project documentation, and engineering work.',
    icon: FiGithub,
  },
  {
    label: 'LinkedIn',
    value: 'Ghulam Mustafa',
    href: 'https://www.linkedin.com/in/ghulammustafakeerio',
    description: 'Connect about AI engineering, collaboration, and professional opportunities.',
    icon: FiLinkedin,
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="contact"
      ref={ref}
      className="py-20 bg-gradient-to-b from-white to-blue-50/20 dark:from-[#0a0a0a] dark:to-slate-900"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400 mb-3">
            Contact
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Let&apos;s discuss meaningful engineering work.
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl mx-auto">
            For roles, technical discussions, or collaboration, reach me through the professional profiles below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {contactLinks.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -3 }}
              className="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/60 p-7 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300">
                  <link.icon size={24} />
                </span>
                <FiExternalLink className="text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-1">{link.label}</h3>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-3">{link.value}</p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{link.description}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

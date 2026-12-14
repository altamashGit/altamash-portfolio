import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Users } from 'lucide-react';
import { EXPERIENCE } from '../constants.tsx';

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-neutral-950/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Work <span className="text-gradient">Experience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            DevOps internship experience and community volunteering in cloud and container technologies.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-8 hover:border-emerald-500/30 transition-all flex flex-col"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-emerald-400 shrink-0">
                    {idx === 0 ? <Briefcase className="w-6 h-6" /> : <Users className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <p className="text-emerald-400 font-medium">{item.organization}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-neutral-500 whitespace-nowrap pt-2">{item.period}</span>
              </div>

              <ul className="space-y-3 mb-6 flex-grow">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-gray-400 text-sm leading-relaxed">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mt-auto">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 rounded-md bg-neutral-900 border border-neutral-800 text-[10px] font-mono text-gray-500 uppercase tracking-wider"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

import { motion } from 'framer-motion';
import {
  BookOpen,
  Code2,
  Puzzle,
  Sparkles,
  Users,
  Zap,
} from 'lucide-react';
import { strengthsList } from '../data/profile';

const iconMap = {
  Zap,
  Puzzle,
  Sparkles,
  Users,
  BookOpen,
  Code2,
};

export default function Strengths() {
  return (
    <section
      id="strengths"
      className="section-spacing relative bg-white/55 dark:bg-[#1C1728]/70 border-y border-[#61269B]/8 dark:border-[#EDE0FF]/8"
    >
      <div className="portfolio-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 sm:mb-12 max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-[#EDE0FF] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#61269B] dark:bg-[#61269B]/35 dark:text-[#EDE0FF]">
            WHAT I BRING TO THE TABLE
          </span>
          <h2 className="section-heading mt-3 font-bold text-[#292333] dark:text-white">
            Core Strengths &amp; <span className="gradient-text">Work Ethic</span>
          </h2>
        </motion.div>

        {/* Six Responsive Strength Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengthsList.map((item, index) => {
            const Icon = iconMap[item.icon] || Sparkles;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="glass-card group relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#61269B]/30 hover:shadow-xl hover:shadow-[#61269B]/12 min-w-0"
              >
                <span
                  className="absolute inset-x-6 top-0 h-0.5 rounded-full bg-gradient-to-r from-transparent via-[#8B5CF6]/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDE0FF] text-[#61269B] transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-[#61269B] group-hover:to-[#4B187E] group-hover:text-white group-hover:shadow-md dark:bg-[#61269B]/35 dark:text-[#EDE0FF]">
                  <Icon className="h-5.5 w-5.5" />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-[#292333] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5F5670] dark:text-[#BDB3CF]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

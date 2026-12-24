import { motion } from 'framer-motion';
import {
  Atom,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Database,
  FileCode2,
  FileTerminal,
  GitBranch,
  Github,
  Globe,
  Hexagon,
  Layers,
  Layout,
  Palette,
  RefreshCw,
  Route,
  Server,
  ShieldCheck,
  Terminal,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';
import { skillCategories } from '../data/skills';

const iconMap = {
  Atom,
  Braces,
  Cloud,
  Code2,
  Coffee,
  Database,
  FileCode2,
  FileTerminal,
  GitBranch,
  Github,
  Globe,
  Hexagon,
  Layers,
  Layout,
  Palette,
  RefreshCw,
  Route,
  Server,
  ShieldCheck,
  Terminal,
  Wind,
  Wrench,
  Zap,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-spacing relative bg-white/55 dark:bg-[#1C1728]/70 border-y border-[#61269B]/8 dark:border-[#EDE0FF]/8"
    >
      <div className="portfolio-container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-10 sm:mb-12 max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-[#EDE0FF] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#61269B] dark:bg-[#61269B]/35 dark:text-[#EDE0FF]">
            MY TECH STACK
          </span>
          <h2 className="section-heading mt-3 font-bold text-[#292333] dark:text-white">
            Technologies &amp; <span className="gradient-text">Tools I Work With</span>
          </h2>
          <p className="body-fluid mt-3 text-[#5F5670] dark:text-[#BDB3CF]">
            Core languages, frameworks, databases and concepts I use to build complete web applications.
          </p>
        </motion.div>

        {/* Balanced Responsive Category Grid */}
        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map((category, categoryIdx) => {
            const CategoryIcon = iconMap[category.icon] || Code2;
            // Balanced bento grid spans on desktop (6 columns):
            // Row 1: Frontend (3) + Backend (3)
            // Row 2: Programming (2) + Database (1.5->2) + Tools (2) -> wait, clean: 3 + 3, then 2 + 2 + 2?
            // Better: Frontend (3), Backend (3), Programming (3), Database (3), Tools & Concepts (6)
            const spanClass =
              category.id === 'tools'
                ? 'md:col-span-2 lg:col-span-6'
                : 'lg:col-span-3';

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: categoryIdx * 0.06 }}
                className={`glass-card group rounded-3xl p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#61269B]/28 hover:shadow-xl hover:shadow-[#61269B]/10 ${spanClass} min-w-0`}
              >
                <div className="mb-5 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#61269B] to-[#4B187E] text-white shadow-md shadow-[#61269B]/20">
                    <CategoryIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-[#292333] dark:text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs font-medium text-[#5F5670] dark:text-[#BDB3CF]">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                {/* Responsive Skill Chips Grid */}
                <div
                  className={`grid gap-2.5 sm:gap-3 ${
                    category.id === 'tools'
                      ? 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7'
                      : 'grid-cols-2 sm:grid-cols-3'
                  }`}
                >
                  {category.skills.map((skill) => {
                    const SkillIcon = iconMap[skill.icon] || Code2;
                    return (
                      <motion.div
                        key={`${category.id}-${skill.name}`}
                        whileHover={{ y: -3, scale: 1.02 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                        className="flex items-center gap-2.5 rounded-2xl border border-[#61269B]/10 bg-[#F7F3FF]/90 px-3 py-2.5 transition hover:border-[#61269B]/30 hover:bg-white hover:shadow-sm dark:border-[#EDE0FF]/10 dark:bg-[#171321]/75 dark:hover:border-[#C084FC]/35 dark:hover:bg-[#2A223D] min-w-0"
                      >
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white shadow-xs dark:bg-[#2A223D]"
                          style={{ color: skill.accent }}
                        >
                          <SkillIcon className="h-4 w-4" />
                        </span>
                        <span className="text-xs sm:text-[13px] font-semibold leading-tight text-[#292333] dark:text-[#F4EFFF] break-words">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, Github } from 'lucide-react';
import { projectsData } from '../data/projects';
import ProjectPreview from './ProjectPreview';
import ProjectModal from './ProjectModal';

const filterOptions = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full Stack' },
  { id: 'interactive', label: 'Frontend & Game' },
];

export default function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = projectsData.filter((project) => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'interactive') return project.id === 'swarajya-game';
    return project.id !== 'swarajya-game';
  });

  return (
    <section id="projects" className="section-spacing relative">
      <div className="portfolio-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 sm:mb-10 max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-[#EDE0FF] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#61269B] dark:bg-[#61269B]/35 dark:text-[#EDE0FF]">
            MY RECENT WORK
          </span>
          <h2 className="section-heading mt-3 font-bold text-[#292333] dark:text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="body-fluid mt-3 text-[#5F5670] dark:text-[#BDB3CF]">
            Some projects I have built using modern technologies.
          </p>
        </motion.div>

        {/* Interactive Filter Tabs */}
        <div
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter projects"
        >
          {filterOptions.map((option) => {
            const isSelected = selectedFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedFilter(option.id)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  isSelected
                    ? 'text-white'
                    : 'border border-[#61269B]/18 bg-white/80 text-[#4B187E] hover:bg-[#EDE0FF] dark:border-[#EDE0FF]/18 dark:bg-[#211B30]/80 dark:text-[#EDE0FF] dark:hover:bg-[#61269B]/35'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#61269B] to-[#4B187E] shadow-md shadow-[#61269B]/25"
                  />
                )}
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Project Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16 } }}
                transition={{ duration: 0.32, delay: index * 0.04 }}
                className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#61269B]/32 hover:shadow-2xl hover:shadow-[#61269B]/15 min-w-0"
              >
                {/* Application Preview Illustration */}
                <div className="relative aspect-[16/10] min-h-[175px] w-full overflow-hidden border-b border-[#61269B]/10 dark:border-[#EDE0FF]/10">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectPreview type={project.previewType} name={project.name} />
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-[#171321]/78 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {project.tag}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6 min-w-0">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#61269B] dark:text-[#C084FC]">
                    {project.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#292333] dark:text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5F5670] dark:text-[#BDB3CF]">
                    {project.shortDescription}
                  </p>

                  {/* Technology Badges */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[#EDE0FF]/80 px-2.5 py-1 text-[11px] font-semibold text-[#4B187E] dark:bg-[#61269B]/35 dark:text-[#EDE0FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="project-card-actions mt-auto flex flex-wrap items-center gap-2 pt-5">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#61269B] to-[#4B187E] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:brightness-110 whitespace-nowrap"
                    >
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      <span>Live Demo</span>
                    </a>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#61269B]/20 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#4B187E] transition hover:bg-[#EDE0FF] dark:border-[#EDE0FF]/20 dark:bg-[#171321]/70 dark:text-[#EDE0FF] dark:hover:bg-[#61269B]/40 whitespace-nowrap"
                      >
                        <Github className="h-3.5 w-3.5 shrink-0" />
                        <span>GitHub</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#61269B]/20 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#4B187E] transition hover:bg-[#EDE0FF] dark:border-[#EDE0FF]/20 dark:bg-[#171321]/70 dark:text-[#EDE0FF] dark:hover:bg-[#61269B]/40 whitespace-nowrap cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5 shrink-0" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}

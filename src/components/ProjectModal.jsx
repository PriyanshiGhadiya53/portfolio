import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#171321]/70 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#61269B]/18 bg-white shadow-2xl dark:border-[#EDE0FF]/18 dark:bg-[#211B30]"
          >
            {/* Slim Top Bar with Unobstructed Close Button */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#61269B]/10 bg-[#F7F3FF]/90 px-4 py-3 sm:px-6 dark:border-[#EDE0FF]/10 dark:bg-[#1A1527]">
              <p className="truncate font-mono text-[11px] font-semibold uppercase tracking-widest text-[#61269B] dark:text-[#C084FC]">
                {project.category}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#61269B]/20 bg-white text-[#4B187E] transition hover:bg-[#61269B] hover:text-white dark:border-[#EDE0FF]/20 dark:bg-[#2A223D] dark:text-[#EDE0FF] dark:hover:bg-[#61269B] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto p-4 sm:p-6">
              {/* Preview Banner */}
              <div className="aspect-[16/9] min-h-[170px] max-h-60 w-full overflow-hidden rounded-2xl border border-[#61269B]/10 shadow-sm dark:border-[#EDE0FF]/10">
                <ProjectPreview type={project.previewType} name={project.name} />
              </div>

              <h3
                id="project-modal-title"
                className="mt-5 font-display text-2xl sm:text-3xl font-bold text-[#292333] dark:text-white"
              >
                {project.name}
              </h3>

              <p className="body-fluid mt-3 text-[#5F5670] dark:text-[#BDB3CF]">
                {project.description}
              </p>

              {/* Key Features */}
              <div className="mt-6">
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#4B187E] dark:text-[#EDE0FF]">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 rounded-xl bg-[#F7F3FF] p-2.5 text-sm text-[#292333] dark:bg-[#171321]/75 dark:text-[#F4EFFF]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#61269B] dark:text-[#C084FC]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mt-6">
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#4B187E] dark:text-[#EDE0FF]">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#EDE0FF] px-3 py-1 text-xs font-semibold text-[#4B187E] dark:bg-[#61269B]/40 dark:text-[#EDE0FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 border-t border-[#61269B]/10 pt-5 dark:border-[#EDE0FF]/10">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 sm:flex-none"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Open Live Demo</span>
                </a>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 sm:flex-none"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Source on GitHub</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-secondary sm:ml-auto"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

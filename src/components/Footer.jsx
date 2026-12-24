import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, personalInfo } from '../data/profile';

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <footer className="relative overflow-hidden border-t border-[#EDE0FF]/12 bg-[#171321] text-[#F4EFFF]">
        <div
          className="pointer-events-none absolute -top-24 right-1/4 h-56 w-56 rounded-full bg-[#61269B]/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="portfolio-container relative py-12 sm:py-14">
          <div className="grid gap-8 md:grid-cols-12 md:items-start">
            {/* Brand */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#61269B] to-[#8B5CF6] font-display text-lg font-extrabold text-white">
                  PG
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold uppercase tracking-wide text-white">
                    {personalInfo.name}
                  </p>
                  <p className="text-xs font-medium text-[#C084FC]">
                    {personalInfo.shortRole}
                  </p>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#BDB3CF]">
                Crafting responsive, user-friendly full-stack web applications with clean code and thoughtful design.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EDE0FF]">
                Quick Links
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      className="text-[#BDB3CF] transition hover:text-[#EDE0FF]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct & Social */}
            <div className="md:col-span-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#EDE0FF]">
                Connect
              </h3>
              <a
                href={`mailto:${personalInfo.email}`}
                className="mt-4 inline-flex items-center gap-2 text-sm text-[#BDB3CF] transition hover:text-white break-all"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#C084FC]" />
                <span>{personalInfo.email}</span>
              </a>

              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE0FF]/18 bg-white/5 text-[#EDE0FF] transition hover:border-[#8B5CF6] hover:bg-[#61269B]"
                >
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#EDE0FF]/18 bg-white/5 text-[#EDE0FF] transition hover:border-[#8B5CF6] hover:bg-[#61269B]"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#EDE0FF]/10 pt-6 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-[#BDB3CF]">
              &copy; {currentYear} {personalInfo.name}. All Rights Reserved.
            </p>
            <p className="text-xs text-[#BDB3CF]/80">
              {personalInfo.location}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.75, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#61269B] to-[#4B187E] text-white shadow-lg shadow-[#61269B]/40 ring-2 ring-white/40 transition hover:-translate-y-1 hover:brightness-110 dark:ring-[#EDE0FF]/20 cursor-pointer"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

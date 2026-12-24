import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { navLinks, personalInfo } from '../data/profile';

export default function Navbar({ theme, toggleTheme, activeSection, onResumeClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav shadow-sm py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="portfolio-container flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="group inline-flex items-center gap-2 shrink-0"
          aria-label={`${personalInfo.name} - Go to Home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#61269B] to-[#4B187E] font-display text-lg font-extrabold tracking-tight text-white shadow-md shadow-[#61269B]/25 transition-transform duration-200 group-hover:scale-105">
            PG
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-[#292333] dark:text-[#F4EFFF]">
            {personalInfo.brandMark}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 rounded-full border border-[#61269B]/10 bg-white/70 px-2 py-1.5 backdrop-blur-md dark:border-[#EDE0FF]/12 dark:bg-[#211B30]/75"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`relative rounded-full px-3 xl:px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#61269B] dark:text-white'
                    : 'text-[#5F5670] hover:text-[#61269B] dark:text-[#BDB3CF] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#EDE0FF] dark:bg-[#61269B]/70"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#61269B]/15 bg-white/85 text-[#4B187E] transition hover:bg-[#EDE0FF] dark:border-[#EDE0FF]/15 dark:bg-[#211B30]/90 dark:text-[#EDE0FF] dark:hover:bg-[#61269B]/40 cursor-pointer"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  <Sun className="h-[18px] w-[18px]" />
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex"
                >
                  <Moon className="h-[18px] w-[18px]" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Desktop / Tablet Resume Button */}
          <a
            href={personalInfo.resumePath}
            download="Priyanshi_Ghadiya_Resume.pdf"
            onClick={onResumeClick}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#61269B] to-[#4B187E] px-4 py-2.5 text-xs xl:text-sm font-semibold text-white shadow-md shadow-[#61269B]/25 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#61269B]/35 whitespace-nowrap"
          >
            <Download className="h-4 w-4 shrink-0" />
            <span>Resume</span>
          </a>

          {/* Mobile Hamburger Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-drawer"
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-[#61269B]/15 bg-white/90 text-[#4B187E] transition hover:bg-[#EDE0FF] dark:border-[#EDE0FF]/15 dark:bg-[#211B30]/90 dark:text-[#EDE0FF] dark:hover:bg-[#61269B]/40 cursor-pointer"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[72px] z-40 bg-[#171321]/45 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-navigation-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-0 right-0 top-full z-50 border-b border-[#61269B]/12 bg-[#F7F3FF]/98 px-4 pb-6 pt-3 shadow-2xl backdrop-blur-xl dark:border-[#EDE0FF]/12 dark:bg-[#171321]/98 lg:hidden"
            >
              <ul className="mx-auto flex max-w-md flex-col gap-1.5">
                {navLinks.map((link, index) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03 }}
                    >
                      <a
                        href={`#${link.id}`}
                        onClick={(e) => handleLinkClick(e, link.id)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition ${
                          isActive
                            ? 'bg-[#61269B] text-white shadow-sm'
                            : 'text-[#292333] hover:bg-[#EDE0FF] dark:text-[#F4EFFF] dark:hover:bg-[#61269B]/30'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            isActive ? 'bg-[#EDE0FF]' : 'bg-[#61269B]/30 dark:bg-[#EDE0FF]/30'
                          }`}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mx-auto mt-4 max-w-md border-t border-[#61269B]/10 pt-4 dark:border-[#EDE0FF]/10">
                <a
                  href={personalInfo.resumePath}
                  download="Priyanshi_Ghadiya_Resume.pdf"
                  onClick={(e) => {
                    onResumeClick(e);
                    setIsOpen(false);
                  }}
                  className="btn-primary w-full"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

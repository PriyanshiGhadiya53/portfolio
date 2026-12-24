import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Education from './components/Education';
import Strengths from './components/Strengths';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { navLinks, personalInfo } from './data/profile';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });
  const [activeSection, setActiveSection] = useState('home');
  const [resumeToast, setResumeToast] = useState(null);

  // Sync theme with <html> class and localStorage
  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      try {
        localStorage.setItem('pg-theme', next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  // Track active section while scrolling
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -50% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Verify the PDF exists and download it with the clean filename
  const handleResumeClick = useCallback(async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(personalInfo.resumePath, { method: 'GET' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && !contentType.includes('text/html')) {
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = blobUrl;
        link.download = personalInfo.resumeFileName;
        link.rel = 'noopener';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
        return;
      }
      setResumeToast(
        'Resume PDF could not be found. Please check that the PDF file is present in the public folder.'
      );
    } catch {
      setResumeToast(
        'Unable to download the resume PDF right now. Please try again.'
      );
    }
  }, []);

  useEffect(() => {
    if (!resumeToast) return;
    const id = setTimeout(() => setResumeToast(null), 6000);
    return () => clearTimeout(id);
  }, [resumeToast]);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Skip Navigation Link for Accessibility */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#61269B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        activeSection={activeSection}
        onResumeClick={handleResumeClick}
      />

      <main>
        <Hero onResumeClick={handleResumeClick} />
        <About onResumeClick={handleResumeClick} />
        <Skills />
        <Projects />
        <Journey />
        <Education />
        <Strengths />
        <Contact />
      </main>

      <Footer />

      {/* Informative Resume Toast (only shown if public/resume.pdf is missing) */}
      <AnimatePresence>
        {resumeToast && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-5 left-4 right-4 z-[80] mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-[#61269B]/25 bg-white p-4 text-sm text-[#292333] shadow-2xl dark:border-[#EDE0FF]/20 dark:bg-[#211B30] dark:text-[#F4EFFF]"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#61269B] dark:text-[#C084FC]" />
            <p className="flex-1 leading-snug">{resumeToast}</p>
            <button
              type="button"
              onClick={() => setResumeToast(null)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#5F5670] hover:bg-[#EDE0FF] hover:text-[#4B187E] dark:text-[#BDB3CF] dark:hover:bg-[#61269B]/40 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Braces,
  Database,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Atom,
  Server,
} from 'lucide-react';
import { personalInfo } from '../data/profile';

function useTypingEffect(words, typingSpeed = 85, deletingSpeed = 48, pauseMs = 1700) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setText(words[0]);
      return;
    }

    const currentWord = words[wordIndex % words.length];
    let timeoutId;

    if (!isDeleting && text === currentWord) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeoutId = setTimeout(
        () => {
          setText(
            isDeleting
              ? currentWord.slice(0, text.length - 1)
              : currentWord.slice(0, text.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}

const floatingIcons = [
  {
    id: 'react',
    label: 'React.js',
    Icon: Atom,
    color: 'text-sky-500',
    position: '-top-3 -left-3 sm:-left-6',
    delay: 0,
  },
  {
    id: 'node',
    label: 'Node.js',
    Icon: Server,
    color: 'text-emerald-600 dark:text-emerald-400',
    position: 'top-12 -right-3 sm:-right-7',
    delay: 0.7,
  },
  {
    id: 'db',
    label: 'MongoDB',
    Icon: Database,
    color: 'text-purple-700 dark:text-purple-300',
    position: 'top-[42%] -left-5 sm:-left-10',
    delay: 1.2,
  },
  {
    id: 'js',
    label: 'JavaScript',
    Icon: Braces,
    color: 'text-amber-500',
    position: '-bottom-3 right-6 sm:right-8',
    delay: 1.8,
  },
];

export default function Hero({ onResumeClick }) {
  const typedRole = useTypingEffect(personalInfo.typingRoles);

  /**
   * Easy-to-Replace Profile Image:
   * To show your real profile photo, place your photo inside `src/assets/`
   * (e.g. `src/assets/profile.jpg`), import it at the top of this file,
   * and replace `profileImageSrc = null` with your imported image.
   */
  const profileImageSrc = null;

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-24 lg:pb-12"
    >
      {/* Animated Gradient Mesh & Subtle Grid Backdrop */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-pattern opacity-45" />
        <div className="animate-float-slow absolute -top-24 -left-24 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#EDE0FF]/90 blur-3xl dark:bg-[#61269B]/35" />
        <div className="animate-float-delayed absolute top-1/3 -right-24 h-72 w-72 sm:h-[28rem] sm:w-[28rem] rounded-full bg-[#C084FC]/30 blur-3xl dark:bg-[#4B187E]/45" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-[#61269B]/10 blur-3xl dark:bg-[#8B5CF6]/15" />
      </div>

      <div className="portfolio-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Introduction */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#61269B]/18 bg-white/85 px-4 py-1.5 text-xs sm:text-sm font-semibold text-[#61269B] shadow-sm backdrop-blur-md dark:border-[#EDE0FF]/20 dark:bg-[#211B30]/85 dark:text-[#EDE0FF]"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>Full Stack Developer &bull; Open to Opportunities</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#61269B] dark:text-[#C084FC]"
            >
              HELLO, I&apos;M
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.14 }}
              className="hero-heading mt-2 font-extrabold uppercase tracking-tight text-[#292333] dark:text-white"
            >
              <span className="block">{personalInfo.firstName}</span>
              <span className="gradient-text block">{personalInfo.lastName}</span>
            </motion.h1>

            {/* Animated Typing Role */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="mt-4 flex min-h-[2.2rem] items-center justify-center lg:justify-start"
            >
              <span className="font-display text-lg sm:text-2xl font-bold text-[#4B187E] dark:text-[#EDE0FF]">
                {typedRole}
                <span className="typing-cursor" aria-hidden="true" />
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="body-fluid mt-4 max-w-xl text-[#5F5670] dark:text-[#BDB3CF]"
            >
              {personalInfo.heroSupportingText}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="hero-actions mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                className="btn-primary"
              >
                <span>View My Work</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.resumePath}
                download="Priyanshi_Ghadiya_Resume.pdf"
                onClick={onResumeClick}
                className="btn-secondary"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-[#61269B] transition hover:bg-[#EDE0FF] dark:text-[#EDE0FF] dark:hover:bg-[#61269B]/30"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#61269B]/18 bg-white text-[#4B187E] shadow-sm transition hover:-translate-y-0.5 hover:border-[#61269B] hover:bg-[#61269B] hover:text-white dark:border-[#EDE0FF]/18 dark:bg-[#211B30] dark:text-[#EDE0FF] dark:hover:bg-[#61269B]"
              >
                <Github className="h-[19px] w-[19px]" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#61269B]/18 bg-white text-[#4B187E] shadow-sm transition hover:-translate-y-0.5 hover:border-[#61269B] hover:bg-[#61269B] hover:text-white dark:border-[#EDE0FF]/18 dark:bg-[#211B30] dark:text-[#EDE0FF] dark:hover:bg-[#61269B]"
              >
                <Linkedin className="h-[19px] w-[19px]" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email to Priyanshi Ghadiya"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#61269B]/18 bg-white text-[#4B187E] shadow-sm transition hover:-translate-y-0.5 hover:border-[#61269B] hover:bg-[#61269B] hover:text-white dark:border-[#EDE0FF]/18 dark:bg-[#211B30] dark:text-[#EDE0FF] dark:hover:bg-[#61269B]"
              >
                <Mail className="h-[19px] w-[19px]" />
              </a>
              <span className="ml-1 hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#5F5670] dark:text-[#BDB3CF]">
                <MapPin className="h-3.5 w-3.5 text-[#61269B] dark:text-[#C084FC]" />
                Ahmedabad, India
              </span>
            </motion.div>
          </div>

          {/* Right Column: Profile Illustration / Placeholder Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center min-w-0"
          >
            <div className="hero-visual-wrapper relative w-full max-w-[320px] sm:max-w-[370px] lg:max-w-[400px]">
              {/* Subtle Glowing Halo */}
              <div
                className="absolute inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#61269B]/45 via-[#8B5CF6]/30 to-[#EDE0FF]/60 blur-2xl dark:from-[#61269B]/60 dark:via-[#A855F7]/30 dark:to-[#4B187E]/50"
                aria-hidden="true"
              />

              {/* Main Visual Card */}
              <div className="relative flex w-full flex-col overflow-hidden rounded-[2.2rem] border border-[#61269B]/18 bg-gradient-to-br from-[#FFFFFF] via-[#F7F3FF] to-[#EDE0FF] p-4 sm:p-5 shadow-2xl shadow-[#61269B]/15 dark:border-[#EDE0FF]/18 dark:from-[#261F38] dark:via-[#1E182D] dark:to-[#2D1D48]">
                {/* Top Window Chrome Dots */}
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#61269B]/70" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]/60" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C084FC]/70" />
                  </div>
                  <span className="rounded-full bg-white/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#61269B] dark:bg-[#171321]/80 dark:text-[#EDE0FF]">
                    developer.jsx
                  </span>
                </div>

                {/* Profile Image Placeholder / Photo Frame */}
                <div className="relative mx-auto flex min-h-[205px] sm:min-h-[235px] w-full flex-col items-center justify-center overflow-hidden rounded-[1.5rem] border border-dashed border-[#61269B]/30 bg-gradient-to-b from-[#EDE0FF]/65 to-[#FFFFFF]/90 px-4 py-6 dark:border-[#EDE0FF]/25 dark:from-[#61269B]/28 dark:to-[#171321]/70">
                  {profileImageSrc ? (
                    <img
                      src={profileImageSrc}
                      alt={`${personalInfo.name} — Full Stack Developer`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <>
                      {/* Geometric Developer Avatar Illustration */}
                      <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#61269B] via-[#7C3AED] to-[#4B187E] shadow-xl shadow-[#61269B]/35 ring-4 ring-white dark:ring-[#211B30]">
                        <span className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                          PG
                        </span>
                        <span className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#EDE0FF] text-[#61269B] shadow-sm dark:border-[#211B30]">
                          <Braces className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="mt-3 font-display text-sm font-bold text-[#4B187E] dark:text-[#EDE0FF]">
                        Priyanshi Ghadiya
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#5F5670] dark:text-[#BDB3CF]">
                        Profile Photo Placeholder
                      </p>
                    </>
                  )}
                </div>

                {/* Decorative Code Snippet Strip */}
                <div className="mt-3 rounded-2xl border border-[#61269B]/12 bg-[#171321] p-3.5 text-left font-mono text-[11px] sm:text-xs leading-relaxed text-[#EDE0FF] shadow-inner">
                  <div className="text-[#C084FC]">
                    const <span className="text-white">developer</span> = {'{'}
                  </div>
                  <div className="pl-3">
                    role: <span className="text-[#A5F3FC]">&apos;Full Stack&apos;</span>,
                  </div>
                  <div className="pl-3">
                    stack: <span className="text-[#FDE68A]">[&apos;React&apos;, &apos;Node&apos;, &apos;Mongo&apos;]</span>
                  </div>
                  <div className="text-[#C084FC]">{'};'}</div>
                </div>
              </div>

              {/* Floating Tech Icon Badges (desktop & tablet+) */}
              {floatingIcons.map(({ id, label, Icon, color, position, delay }) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { duration: 0.4, delay: 0.4 + delay * 0.15 },
                    scale: { duration: 0.4, delay: 0.4 + delay * 0.15 },
                    y: { duration: 4.5 + delay * 0.5, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className={`floating-badge-desktop absolute ${position} flex items-center gap-2 rounded-2xl border border-[#61269B]/14 bg-white/95 px-3 py-2 shadow-lg shadow-[#61269B]/12 backdrop-blur-md dark:border-[#EDE0FF]/18 dark:bg-[#211B30]/95`}
                >
                  <Icon className={`h-4 w-4 shrink-0 ${color}`} />
                  <span className="text-xs font-semibold text-[#292333] dark:text-[#F4EFFF] whitespace-nowrap">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-10 hidden sm:flex justify-center"
        >
          <a
            href="#about"
            onClick={(e) => scrollToSection(e, 'about')}
            className="group inline-flex flex-col items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#5F5670] transition hover:text-[#61269B] dark:text-[#BDB3CF] dark:hover:text-[#EDE0FF]"
            aria-label="Scroll down to About section"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#61269B]/20 bg-white/80 group-hover:border-[#61269B] dark:border-[#EDE0FF]/20 dark:bg-[#211B30]/80"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

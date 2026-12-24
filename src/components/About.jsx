import { motion } from 'framer-motion';
import { Code2, Download, GraduationCap, MapPin, User } from 'lucide-react';
import { personalInfo } from '../data/profile';

export default function About({ onResumeClick }) {
  const details = [
    {
      icon: Code2,
      label: 'Developer Role',
      value: personalInfo.shortRole,
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
    },
    {
      icon: GraduationCap,
      label: 'Education Status',
      value: personalInfo.educationStatus,
    },
  ];

  return (
    <section id="about" className="section-spacing relative">
      <div className="portfolio-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-12 text-center lg:text-left"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EDE0FF] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#61269B] dark:bg-[#61269B]/35 dark:text-[#EDE0FF]">
            ABOUT ME
          </span>
          <h2 className="section-heading mt-3 font-bold text-[#292333] dark:text-white">
            Building Digital Experiences{' '}
            <span className="gradient-text">with Code.</span>
          </h2>
        </motion.div>

        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="glass-card relative h-full overflow-hidden rounded-3xl p-6 sm:p-7">
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#EDE0FF] blur-2xl dark:bg-[#61269B]/30"
                aria-hidden="true"
              />

              <div className="relative flex flex-col items-center text-center sm:flex-row sm:text-left gap-4 pb-6 border-b border-[#61269B]/10 dark:border-[#EDE0FF]/10">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#61269B] to-[#4B187E] font-display text-2xl font-extrabold text-white shadow-lg shadow-[#61269B]/25">
                  <User className="h-9 w-9" aria-hidden="true" />
                  <span className="sr-only">{personalInfo.name}</span>
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold text-[#292333] dark:text-white">
                    {personalInfo.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#61269B] dark:text-[#C084FC]">
                    {personalInfo.title}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#5F5670] dark:text-[#BDB3CF]">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Available for internships &amp; projects
                  </p>
                </div>
              </div>

              <dl className="mt-6 space-y-4">
                {details.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3.5 rounded-2xl bg-[#F7F3FF]/90 p-3.5 dark:bg-[#171321]/70"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#61269B] shadow-sm dark:bg-[#2A223D] dark:text-[#EDE0FF]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-xs font-medium uppercase tracking-wider text-[#5F5670] dark:text-[#BDB3CF]">
                        {label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#292333] dark:text-[#F4EFFF] break-words">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-6">
                <a
                  href={personalInfo.resumePath}
                  download="Priyanshi_Ghadiya_Resume.pdf"
                  onClick={onResumeClick}
                  className="btn-primary w-full"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col justify-center min-w-0"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#61269B] dark:text-[#C084FC]">
                Who I Am
              </p>

              <div className="mt-4 space-y-4">
                {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={`body-fluid ${
                      idx === 0
                        ? 'text-lg sm:text-xl font-medium leading-relaxed text-[#292333] dark:text-[#F4EFFF]'
                        : 'text-[#5F5670] dark:text-[#BDB3CF]'
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Focus Pillars */}
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    title: 'Frontend Craft',
                    text: 'Responsive, clean & accessible React interfaces.',
                  },
                  {
                    title: 'Backend APIs',
                    text: 'RESTful services with Node.js, Express & JWT auth.',
                  },
                  {
                    title: 'Data & Cloud',
                    text: 'MongoDB modeling & Cloudinary media uploads.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-[#61269B]/12 bg-[#F7F3FF] p-4 transition hover:-translate-y-0.5 hover:border-[#61269B]/30 dark:border-[#EDE0FF]/12 dark:bg-[#171321]/75"
                  >
                    <h3 className="font-display text-sm font-bold text-[#4B187E] dark:text-[#EDE0FF]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#5F5670] dark:text-[#BDB3CF]">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

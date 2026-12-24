import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { educationDetails } from '../data/profile';

export default function Education() {
  return (
    <section id="education" className="section-spacing relative">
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
            MY EDUCATION
          </span>
          <h2 className="section-heading mt-3 font-bold text-[#292333] dark:text-white">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        {/* Featured Education Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.52 }}
          className="mx-auto max-w-4xl"
        >
          <div className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
            {/* Accent Bar & Soft Glow */}
            <div
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#61269B] via-[#8B5CF6] to-[#C084FC]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#EDE0FF]/80 blur-3xl dark:bg-[#61269B]/30"
              aria-hidden="true"
            />

            <div className="relative grid gap-8 md:grid-cols-12 md:items-center">
              {/* Institution Info */}
              <div className="md:col-span-7 min-w-0">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#61269B] to-[#4B187E] text-white shadow-lg shadow-[#61269B]/25">
                  <GraduationCap className="h-7 w-7" />
                </div>

                <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold leading-snug text-[#292333] dark:text-white">
                  {educationDetails.program}
                </h3>

                <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#61269B] dark:text-[#C084FC]">
                  {educationDetails.institution}
                </p>

                <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-[#5F5670] dark:text-[#BDB3CF]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#61269B] dark:text-[#C084FC]" />
                  <span>{educationDetails.location}</span>
                </p>
              </div>

              {/* Academic Score Cards */}
              <div className="grid gap-4 sm:grid-cols-2 md:col-span-5 md:grid-cols-1 min-w-0">
                {educationDetails.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-[#61269B]/14 bg-[#F7F3FF]/95 p-5 shadow-xs dark:border-[#EDE0FF]/14 dark:bg-[#171321]/80"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#5F5670] dark:text-[#BDB3CF]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5F5670]/85 dark:text-[#BDB3CF]/85">
                        {item.note}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Award className="h-4.5 w-4.5 text-[#61269B] dark:text-[#C084FC]" />
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#4B187E] dark:text-[#EDE0FF]">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

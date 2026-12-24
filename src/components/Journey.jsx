import { motion } from 'framer-motion';
import { journeySteps } from '../data/profile';

export default function Journey() {
  return (
    <section
      id="journey"
      className="section-spacing relative bg-white/55 dark:bg-[#1C1728]/70 border-y border-[#61269B]/8 dark:border-[#EDE0FF]/8"
    >
      <div className="portfolio-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <span className="inline-flex items-center rounded-full bg-[#EDE0FF] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-[#61269B] dark:bg-[#61269B]/35 dark:text-[#EDE0FF]">
            MY DEVELOPMENT JOURNEY
          </span>
          <h2 className="section-heading mt-3 font-bold text-[#292333] dark:text-white">
            Learning &amp; Growing <span className="gradient-text">Step by Step</span>
          </h2>
          <p className="body-fluid mt-3 text-[#5F5670] dark:text-[#BDB3CF]">
            Key milestones in my journey from web fundamentals to deploying full-stack applications.
          </p>
        </motion.div>

        {/* Vertical Animated Timeline */}
        <div className="relative mx-auto max-w-4xl">
          {/* Spine Line */}
          <div
            className="absolute bottom-0 left-[19px] top-0 w-0.5 rounded-full bg-gradient-to-b from-[#61269B] via-[#8B5CF6] to-[#EDE0FF] lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-7 sm:space-y-8">
            {journeySteps.map((step, index) => {
              const isLeft = index % 2 === 0;
              return (
                <li
                  key={step.id}
                  className="relative grid grid-cols-1 lg:grid-cols-2 lg:gap-10"
                >
                  {/* Node Marker */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="absolute left-0 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#F7F3FF] bg-gradient-to-br from-[#61269B] to-[#4B187E] font-mono text-xs font-bold text-white shadow-md shadow-[#61269B]/30 dark:border-[#1C1728] lg:left-1/2 lg:-translate-x-1/2"
                  >
                    {step.stage}
                  </motion.span>

                  {/* Timeline Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, x: 0 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: 0.04 }}
                    className={`pl-14 lg:pl-0 ${
                      isLeft
                        ? 'lg:col-start-1 lg:pr-8 lg:text-right'
                        : 'lg:col-start-2 lg:pl-8 lg:text-left'
                    }`}
                  >
                    <div className="glass-card rounded-3xl p-5 sm:p-6 transition hover:-translate-y-0.5 hover:border-[#61269B]/28">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#61269B] dark:text-[#C084FC]">
                        Milestone {step.stage}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#292333] dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5F5670] dark:text-[#BDB3CF]">
                        {step.description}
                      </p>
                      <div
                        className={`mt-3.5 flex flex-wrap gap-1.5 ${
                          isLeft ? 'lg:justify-end' : 'lg:justify-start'
                        }`}
                      >
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-[#EDE0FF]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#4B187E] dark:bg-[#61269B]/35 dark:text-[#EDE0FF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

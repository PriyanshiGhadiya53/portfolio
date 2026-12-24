import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/profile';

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [mailtoNotice, setMailtoNotice] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (mailtoNotice) setMailtoNotice(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      const firstErrorField = Object.keys(validationErrors)[0];
      const fieldEl = document.getElementById(`contact-${firstErrorField}`);
      if (fieldEl) fieldEl.focus();
      return;
    }

    const bodyLines = [
      `Hello Priyanshi,`,
      ``,
      formData.message.trim(),
      ``,
      `---`,
      `Name: ${formData.fullName.trim()}`,
      `Email: ${formData.email.trim()}`,
    ].join('\n');

    const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      formData.subject.trim()
    )}&body=${encodeURIComponent(bodyLines)}`;

    setMailtoNotice(true);
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable; user can still click mailto link
    }
  };

  return (
    <section id="contact" className="section-spacing relative overflow-hidden">
      {/* Decorative Soft Orb */}
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-72 w-72 rounded-full bg-[#EDE0FF]/90 blur-3xl dark:bg-[#61269B]/25"
        aria-hidden="true"
      />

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
            LET&apos;S CONNECT
          </span>
          <h2 className="section-heading mt-3 font-bold text-[#292333] dark:text-white">
            Start a <span className="gradient-text">Conversation</span>
          </h2>
          <p className="body-fluid mt-3 text-[#5F5670] dark:text-[#BDB3CF]">
            Have an opportunity, project idea or collaboration in mind? Let&apos;s build something meaningful together.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6 min-w-0"
          >
            <div className="glass-card rounded-3xl p-5 sm:p-7 h-full flex flex-col justify-between overflow-hidden">
              <div>
                <h3 className="font-display text-xl font-bold text-[#292333] dark:text-white">
                  {personalInfo.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#61269B] dark:text-[#C084FC]">
                  {personalInfo.title}
                </p>

                <div className="mt-6 space-y-3.5">
                  {/* Email */}
                  <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#F7F3FF] p-3.5 dark:bg-[#171321]/75 min-w-0">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="flex items-center gap-3 min-w-0 group"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#61269B] shadow-xs dark:bg-[#2A223D] dark:text-[#EDE0FF]">
                        <Mail className="h-4.5 w-4.5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5F5670] dark:text-[#BDB3CF]">
                          Email
                        </span>
                        <span className="block text-[13px] sm:text-sm font-semibold text-[#292333] group-hover:text-[#61269B] dark:text-[#F4EFFF] dark:group-hover:text-[#C084FC] break-all">
                          {personalInfo.email}
                        </span>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title={copiedEmail ? 'Copied!' : 'Copy email'}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#61269B]/15 bg-white text-[#61269B] transition hover:bg-[#EDE0FF] dark:border-[#EDE0FF]/15 dark:bg-[#2A223D] dark:text-[#EDE0FF] cursor-pointer"
                    >
                      {copiedEmail ? (
                        <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* Phone */}
                  <a
                    href={personalInfo.phoneHref}
                    className="flex items-center gap-3 rounded-2xl bg-[#F7F3FF] p-3.5 transition hover:bg-[#EDE0FF]/70 dark:bg-[#171321]/75 dark:hover:bg-[#2A223D]/80"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#61269B] shadow-xs dark:bg-[#2A223D] dark:text-[#EDE0FF]">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5F5670] dark:text-[#BDB3CF]">
                        Phone
                      </span>
                      <span className="block text-sm font-semibold text-[#292333] dark:text-[#F4EFFF]">
                        {personalInfo.phone}
                      </span>
                    </div>
                  </a>

                  {/* Location */}
                  <div className="flex items-center gap-3 rounded-2xl bg-[#F7F3FF] p-3.5 dark:bg-[#171321]/75">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#61269B] shadow-xs dark:bg-[#2A223D] dark:text-[#EDE0FF]">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#5F5670] dark:text-[#BDB3CF]">
                        Location
                      </span>
                      <span className="block text-sm font-semibold text-[#292333] dark:text-[#F4EFFF]">
                        {personalInfo.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-7 border-t border-[#61269B]/10 pt-5 dark:border-[#EDE0FF]/10">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#5F5670] dark:text-[#BDB3CF]">
                  Connect on Social
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#61269B]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#4B187E] transition hover:-translate-y-0.5 hover:bg-[#61269B] hover:text-white dark:border-[#EDE0FF]/20 dark:bg-[#171321]/75 dark:text-[#EDE0FF] dark:hover:bg-[#61269B]"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#61269B]/20 bg-white px-4 py-2.5 text-sm font-semibold text-[#4B187E] transition hover:-translate-y-0.5 hover:bg-[#61269B] hover:text-white dark:border-[#EDE0FF]/20 dark:bg-[#171321]/75 dark:text-[#EDE0FF] dark:hover:bg-[#61269B]"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form (mailto) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 min-w-0"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div className="min-w-0">
                  <label
                    htmlFor="contact-fullName"
                    className="mb-1.5 block text-sm font-semibold text-[#292333] dark:text-[#F4EFFF]"
                  >
                    Full Name <span className="text-[#61269B] dark:text-[#C084FC]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                    className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#292333] placeholder:text-[#5F5670]/60 transition focus:border-[#61269B] focus:outline-none focus:ring-2 focus:ring-[#61269B]/20 dark:bg-[#171321]/85 dark:text-[#F4EFFF] dark:placeholder:text-[#BDB3CF]/50 ${
                      errors.fullName
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-[#61269B]/18 dark:border-[#EDE0FF]/18'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div className="min-w-0">
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-sm font-semibold text-[#292333] dark:text-[#F4EFFF]"
                  >
                    Email Address <span className="text-[#61269B] dark:text-[#C084FC]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#292333] placeholder:text-[#5F5670]/60 transition focus:border-[#61269B] focus:outline-none focus:ring-2 focus:ring-[#61269B]/20 dark:bg-[#171321]/85 dark:text-[#F4EFFF] dark:placeholder:text-[#BDB3CF]/50 ${
                      errors.email
                        ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                        : 'border-[#61269B]/18 dark:border-[#EDE0FF]/18'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-sm font-semibold text-[#292333] dark:text-[#F4EFFF]"
                >
                  Subject <span className="text-[#61269B] dark:text-[#C084FC]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project idea, internship opportunity, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#292333] placeholder:text-[#5F5670]/60 transition focus:border-[#61269B] focus:outline-none focus:ring-2 focus:ring-[#61269B]/20 dark:bg-[#171321]/85 dark:text-[#F4EFFF] dark:placeholder:text-[#BDB3CF]/50 ${
                    errors.subject
                      ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-[#61269B]/18 dark:border-[#EDE0FF]/18'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-sm font-semibold text-[#292333] dark:text-[#F4EFFF]"
                >
                  Message <span className="text-[#61269B] dark:text-[#C084FC]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about what you'd like to discuss..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`w-full resize-y rounded-2xl border bg-white px-4 py-3 text-sm text-[#292333] placeholder:text-[#5F5670]/60 transition focus:border-[#61269B] focus:outline-none focus:ring-2 focus:ring-[#61269B]/20 dark:bg-[#171321]/85 dark:text-[#F4EFFF] dark:placeholder:text-[#BDB3CF]/50 ${
                    errors.message
                      ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20'
                      : 'border-[#61269B]/18 dark:border-[#EDE0FF]/18'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Honest mailto notice */}
              {mailtoNotice && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#61269B]/20 bg-[#EDE0FF]/70 p-3.5 text-xs sm:text-sm text-[#4B187E] dark:border-[#C084FC]/30 dark:bg-[#61269B]/25 dark:text-[#EDE0FF]"
                >
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Opening your email app with your message addressed to{' '}
                    <strong>{personalInfo.email}</strong>. Please press send inside your email client to deliver it.
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-xs text-[#5F5670] dark:text-[#BDB3CF]">
                  Clicking Send Message opens your default email app.
                </p>
                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto px-7"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

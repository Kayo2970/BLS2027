import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { WHATSAPP_NUMBER, GOOGLE_SCRIPT_URL } from '../constants';

const SUBJECT_OPTIONS = [
  'General Inquiry',
  'Sponsorship Opportunity',
  'Startup Expo & Pitch',
  'Delegate Registration',
  'Academic Partnership',
  'Media Partnership',
  'Join Waitlist',
];

const ContactForm: React.FC = () => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const state = location.state as { plan?: string; waitlist?: string } | null;
    if (!state) return;

    if (state.waitlist) {
      setFormData((prev) => ({
        ...prev,
        subject: 'Join Waitlist',
        message: `I am interested in joining the priority waitlist for: ${state.waitlist.replace('Waitlist: ', '')}`,
      }));
    } else if (state.plan) {
      setFormData((prev) => ({
        ...prev,
        subject: 'Sponsorship Opportunity',
        message: `We would like to explore the ${state.plan} partnership tier for Bharat Lead Summit 2027.`,
      }));
    }
  }, [location.state]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setErrorMsg(null);
    setSubmitted(false);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMsg('Please complete your name, email address, and message before submitting.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      if (GOOGLE_SCRIPT_URL && (GOOGLE_SCRIPT_URL as string) !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: formData.subject,
            message: trimmedMessage,
          }),
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json',
          },
        });
      }

      const whatsappMessage = `*New Inquiry from BLS 2027 Website*%0A%0A*Name:* ${encodeURIComponent(
        trimmedName
      )}%0A*Email:* ${encodeURIComponent(trimmedEmail)}%0A*Subject:* ${encodeURIComponent(
        formData.subject
      )}%0A*Message:* ${encodeURIComponent(trimmedMessage)}`;
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting form', error);
      const fallbackMessage = encodeURIComponent(
        `Hi, I tried to contact the BLS 2027 team via the website. My name is ${trimmedName}.`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${fallbackMessage}`, '_blank', 'noopener,noreferrer');
      setErrorMsg('Could not log your message automatically, so we opened WhatsApp directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0.2, y: 40, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="summit-card summit-card-shimmer"
    >
      <div className="tricolor-bar h-1 w-full" />
      <div className="p-6 sm:p-8 md:p-10">
        <div className="mb-8 pb-6 border-b border-hairline">
          <span className="font-mono-code text-xs uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-semibold">
            Direct Inquiry
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-ink mt-1">
            Send Us a Message
          </h3>
          <p className="text-sm text-ink-secondary mt-2">
            Submit your inquiry below. Your message is logged with our desk and opens WhatsApp for immediate follow-up.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-6 flex items-start gap-3 p-4 rounded-lg bg-saffron-50 border border-saffron-200 text-saffron-900 dark:bg-saffron-400/15 dark:border-saffron-400/30 dark:text-orange-200 text-sm"
          >
            <AlertCircle size={18} className="text-saffron-600 dark:text-saffron-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {submitted && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 p-4 rounded-lg bg-indiaGreen-50 border border-indiaGreen-200 text-indiaGreen-700 dark:bg-emerald-400/15 dark:border-emerald-400/30 dark:text-emerald-300 text-sm"
          >
            <CheckCircle2 size={18} className="text-indiaGreen-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <span>
              Inquiry recorded and WhatsApp opened in a new tab. Our organizing team will respond shortly.
            </span>
          </div>
        )}

        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <label htmlFor="contact-name" className="block text-sm font-semibold text-ink">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-canvas dark:bg-[#081338] border border-hairline dark:border-[#243E8F] text-ink dark:text-slate-100 placeholder:text-ink-muted dark:placeholder:text-slate-400 focus:outline-none focus:border-saffron-600 dark:focus:border-saffron-400 focus:ring-2 focus:ring-saffron-600/15 dark:focus:ring-saffron-400/25 transition-all"
                placeholder="Aarav Sharma"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="contact-email" className="block text-sm font-semibold text-ink">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-canvas dark:bg-[#081338] border border-hairline dark:border-[#243E8F] text-ink dark:text-slate-100 placeholder:text-ink-muted dark:placeholder:text-slate-400 focus:outline-none focus:border-saffron-600 dark:focus:border-saffron-400 focus:ring-2 focus:ring-saffron-600/15 dark:focus:ring-saffron-400/25 transition-all"
                placeholder="aarav@venture.in"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-subject" className="block text-sm font-semibold text-ink">
              Inquiry Topic
            </label>
            <select
              id="contact-subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-canvas dark:bg-[#081338] border border-hairline dark:border-[#243E8F] text-ink dark:text-slate-100 focus:outline-none focus:border-saffron-600 dark:focus:border-saffron-400 focus:ring-2 focus:ring-saffron-600/15 dark:focus:ring-saffron-400/25 transition-all"
            >
              {SUBJECT_OPTIONS.map((option) => (
                <option
                  key={option}
                  value={option}
                  className="bg-surface text-ink dark:bg-[#081338] dark:text-slate-100"
                >
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="contact-message" className="block text-sm font-semibold text-ink">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              className="w-full px-4 py-3 rounded-lg bg-canvas dark:bg-[#081338] border border-hairline dark:border-[#243E8F] text-ink dark:text-slate-100 placeholder:text-ink-muted dark:placeholder:text-slate-400 focus:outline-none focus:border-saffron-600 dark:focus:border-saffron-400 focus:ring-2 focus:ring-saffron-600/15 dark:focus:ring-saffron-400/25 transition-all resize-y"
              placeholder="Share your questions, startup showcase details, or partnership goals..."
              required
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-tactile w-full py-3.5 px-6 bg-saffron-600 hover:bg-saffron-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <span>Submitting Inquiry</span>
                <Loader2 className="animate-spin" size={18} />
              </>
            ) : (
              <>
                <span>Send via WhatsApp &amp; Log Inquiry</span>
                <Send size={18} />
              </>
            )}
          </button>

          <p className="text-xs text-center text-ink-muted pt-1">
            Submitting logs your request and opens WhatsApp to connect directly with our organizing desk.
          </p>
        </form>
      </div>
    </motion.div>
  );
};

export default ContactForm;

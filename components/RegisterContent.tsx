import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  ChevronRight,
  Loader2,
  Star,
  AlertCircle,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import {
  REGISTRATION_CATEGORIES,
  PASS_TIERS,
  PAYMENT_PORTAL_URL,
  GOOGLE_SCRIPT_URL,
} from '../constants';

const RegisterContent: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedPass, setSelectedPass] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    organization: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCategorySelect = (id: string) => {
    setSelectedCategory(id);
    setSelectedPass(null);
    setFormError(null);
    setTimeout(() => {
      document.getElementById('pass-selection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handlePassSelect = (id: string) => {
    setSelectedPass(id);
    setFormError(null);
    setTimeout(() => {
      document.getElementById('register-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormError(null);
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory || !selectedPass) {
      setFormError('Please select a delegate category and pass tier first.');
      return;
    }

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const organization = formData.organization.trim();

    if (!name || !email || !phone || !organization) {
      setFormError('Please fill in all required delegate details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid phone number (at least 10 digits).');
      return;
    }

    processSubmission({ name, email, phone, organization });
  };

  const processSubmission = async (cleanData: typeof formData) => {
    setIsSubmitting(true);
    const categoryName = REGISTRATION_CATEGORIES.find((c) => c.id === selectedCategory)?.title;
    const passName = PASS_TIERS.find((p) => p.id === selectedPass)?.name;
    const passPrice = PASS_TIERS.find((p) => p.id === selectedPass)?.price;

    try {
      if (GOOGLE_SCRIPT_URL && (GOOGLE_SCRIPT_URL as string) !== 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL') {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          body: JSON.stringify({
            ...cleanData,
            category: categoryName,
            pass: passName,
            price: passPrice,
            subject: 'Delegate Registration',
          }),
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
        });
      }

      window.location.href = PAYMENT_PORTAL_URL;
      setFormData({ name: '', email: '', phone: '', organization: '' });
      setSelectedCategory(null);
      setSelectedPass(null);
    } catch (error) {
      console.error('Submission error', error);
      window.location.href = PAYMENT_PORTAL_URL;
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredPasses = PASS_TIERS.filter((pass) => {
    if (selectedCategory === 'student') return true;
    if (selectedCategory === 'academic') return ['gold', 'platinum'].includes(pass.id);
    if (selectedCategory === 'industry') return ['platinum'].includes(pass.id);
    return false;
  });

  const activeCategoryObj = REGISTRATION_CATEGORIES.find((c) => c.id === selectedCategory);
  const activePassObj = PASS_TIERS.find((p) => p.id === selectedPass);

  return (
    <div className="bg-canvas relative overflow-hidden min-h-[100dvh] border-t border-hairline">
      <div className="absolute inset-0 bg-grid-architectural opacity-50 pointer-events-none" />

      <div className="relative z-10">
        <SectionWrapper>
          {/* Step Progress Strip */}
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-hairline">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-ember-600 font-semibold">
                Step 01 / Delegate Profile
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mt-1">
                Choose Your <span className="text-ember-600">Category</span>
              </h2>
            </div>
            <p className="text-ink-secondary max-w-md text-sm md:text-base">
              Select your participant track to view eligible passes and proceed to the official RUAS payment portal.
            </p>
          </div>

          {/* Step 1: Profile Selection */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {REGISTRATION_CATEGORIES.map((cat, idx) => {
              const isSelected = selectedCategory === cat.id;
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`summit-card p-7 cursor-pointer flex flex-col justify-between transition-all ${
                    isSelected
                      ? 'border-ember-600 ring-2 ring-ember-600/15'
                      : 'summit-card-accent'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center border transition-colors ${
                          isSelected
                            ? 'bg-ember-600 text-white border-ember-600'
                            : 'bg-subtle text-ink border-hairline'
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <span className="font-mono-code text-xs text-ink-muted uppercase tracking-wider">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-ink mb-2">{cat.title}</h3>
                    <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
                      {cat.description}
                    </p>

                    <ul className="space-y-2.5 mb-8">
                      {cat.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                          <Check size={15} className="text-ember-600 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className={`btn-tactile w-full py-3 px-4 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 transition-colors ${
                      isSelected
                        ? 'bg-ember-600 text-white'
                        : 'bg-subtle text-ink hover:bg-ink hover:text-white border border-hairline'
                    }`}
                  >
                    {isSelected ? 'Category Selected' : 'Select Category'}
                    <ChevronRight size={16} />
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Step 2: Pass Selection */}
          <AnimatePresence>
            {selectedCategory && (
              <motion.div
                id="pass-selection"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="mb-16 pt-12 border-t border-hairline scroll-mt-24"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                  <div>
                    <span className="font-mono-code text-xs uppercase tracking-wider text-ember-600 font-semibold">
                      Step 02 / Summit Access
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-ink mt-1">
                      Select Your <span className="text-ember-600">Pass Tier</span>
                    </h2>
                  </div>
                  <p className="text-sm text-ink-secondary">
                    Showing eligible passes for <span className="font-semibold text-ink">{activeCategoryObj?.title}</span>.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPasses.map((pass) => {
                    const isSelected = selectedPass === pass.id;
                    const isPlatinum = pass.id === 'platinum';

                    return (
                      <div
                        key={pass.id}
                        onClick={() => handlePassSelect(pass.id)}
                        className={`summit-card p-7 cursor-pointer flex flex-col justify-between relative transition-all ${
                          isSelected
                            ? 'border-ember-600 ring-2 ring-ember-600/15'
                            : 'summit-card-accent'
                        }`}
                      >
                        {isPlatinum && (
                          <div className="absolute -top-3 right-6 bg-ember-600 text-white px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold uppercase tracking-wider flex items-center gap-1 shadow-sm">
                            <Star size={11} fill="currentColor" /> Best Value
                          </div>
                        )}

                        <div>
                          <div className="pb-6 mb-6 border-b border-hairline">
                            <span
                              className={`inline-block px-3 py-1 rounded-lg text-xs font-mono-code font-semibold uppercase tracking-wider mb-4 ${pass.accent}`}
                            >
                              {pass.name}
                            </span>
                            <div className="flex items-baseline gap-2">
                              <span className="font-mono-code text-4xl font-bold text-ink tracking-tight">
                                {pass.price}
                              </span>
                              <span className="font-mono-code text-xs text-ink-muted uppercase">
                                + 18% GST
                              </span>
                            </div>
                          </div>

                          <ul className="space-y-3 mb-8">
                            {pass.perks.map((perk, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                                <Check size={15} className="text-ember-600 shrink-0 mt-0.5" />
                                <span>{perk}</span>
                              </li>
                            ))}

                            {selectedCategory === 'student' && pass.id === 'silver' && (
                              <li className="flex items-start gap-2.5 text-sm text-ink-secondary">
                                <Check size={15} className="text-ember-600 shrink-0 mt-0.5" />
                                <span>Access to Micro-Panels</span>
                              </li>
                            )}

                            {selectedCategory === 'student' &&
                              (pass.id === 'gold' || pass.id === 'platinum') && (
                                <li className="flex items-start gap-2.5 text-sm text-ink-secondary">
                                  <Check size={15} className="text-ember-600 shrink-0 mt-0.5" />
                                  <span>Access to All Panels</span>
                                </li>
                              )}
                          </ul>
                        </div>

                        <button
                          type="button"
                          className={`btn-tactile w-full py-3.5 px-4 rounded-lg font-semibold text-sm transition-colors ${
                            isSelected
                              ? 'bg-ember-600 text-white'
                              : 'bg-ink text-white hover:bg-ember-600'
                          }`}
                        >
                          {isSelected ? 'Pass Selected' : 'Choose Pass'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Step 3: Registration Form */}
          <AnimatePresence>
            {selectedPass && (
              <motion.div
                id="register-form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="max-w-3xl mx-auto pt-12 border-t border-hairline scroll-mt-24"
              >
                <div className="summit-card p-6 sm:p-8 md:p-10">
                  <div className="mb-8 pb-6 border-b border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="font-mono-code text-xs uppercase tracking-wider text-ember-600 font-semibold">
                        Step 03 / Delegate Details
                      </span>
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-ink mt-1">
                        Complete Your Registration
                      </h3>
                    </div>

                    <div className="px-4 py-2.5 rounded-lg bg-subtle border border-hairline text-xs">
                      <div className="text-ink-muted font-mono-code uppercase">Selected Plan</div>
                      <div className="font-semibold text-ink mt-0.5">
                        {activeCategoryObj?.title} |{' '}
                        <span className="text-ember-600">
                          {activePassObj?.name} ({activePassObj?.price})
                        </span>
                      </div>
                    </div>
                  </div>

                  {formError && (
                    <div
                      role="alert"
                      className="mb-6 flex items-start gap-3 p-4 rounded-lg bg-ember-50 border border-ember-200 text-ember-900 text-sm"
                    >
                      <AlertCircle size={18} className="text-ember-600 shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <form onSubmit={handleInitialSubmit} className="space-y-5" noValidate>
                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="reg-name" className="block text-sm font-semibold text-ink">
                          Full Name
                        </label>
                        <input
                          id="reg-name"
                          required
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:outline-none focus:border-ember-600 focus:ring-2 focus:ring-ember-600/15 transition-all"
                          placeholder="Ananya Rao"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="reg-phone" className="block text-sm font-semibold text-ink">
                          Phone Number
                        </label>
                        <input
                          id="reg-phone"
                          required
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:outline-none focus:border-ember-600 focus:ring-2 focus:ring-ember-600/15 transition-all font-mono-code"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="reg-email" className="block text-sm font-semibold text-ink">
                        Email Address
                      </label>
                      <input
                        id="reg-email"
                        required
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:outline-none focus:border-ember-600 focus:ring-2 focus:ring-ember-600/15 transition-all"
                        placeholder="ananya@startup.in"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="reg-org" className="block text-sm font-semibold text-ink">
                        Startup / Institution / Organization
                      </label>
                      <input
                        id="reg-org"
                        required
                        name="organization"
                        value={formData.organization}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg bg-canvas border border-hairline text-ink placeholder:text-ink-muted focus:outline-none focus:border-ember-600 focus:ring-2 focus:ring-ember-600/15 transition-all"
                        placeholder="Ramaiah University / Venture Labs"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-tactile w-full py-4 px-6 bg-ember-600 hover:bg-ember-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <span>Processing Registration</span>
                          <Loader2 className="animate-spin" size={18} />
                        </>
                      ) : (
                        <>
                          <span>Proceed to Official Payment Portal</span>
                          <ArrowUpRight size={18} />
                        </>
                      )}
                    </button>

                    <div className="flex items-center justify-center gap-2 text-xs text-ink-muted pt-2">
                      <ShieldCheck size={14} className="text-ember-600 shrink-0" />
                      <span>
                        You will be redirected to the official RUAS payment portal to complete checkout.
                      </span>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </SectionWrapper>
      </div>
    </div>
  );
};

export default RegisterContent;

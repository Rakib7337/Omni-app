import { useEffect, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Check, ChevronDown, Copy, Loader2, Mail, Send } from 'lucide-react';
import type { LocalizedContent } from '../data/omniData';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  AppLanguage,
  ContactFormErrors,
  ContactFormValues,
  buildFeedbackPayload,
  validateContactForm,
} from '../utils/validation';

interface DeveloperFaqSectionProps {
  lang: AppLanguage;
  copy: LocalizedContent['faqAndCreatorSection'];
}

export function DeveloperFaqSection({ lang, copy }: DeveloperFaqSectionProps) {
  const [openFaqIds, setOpenFaqIds] = useState<string[]>([copy.faqs[0].id]);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    topic: copy.topics[0],
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormValues | null>(null);

  useEffect(() => {
    setFormValues((prev) => ({
      ...prev,
      topic: copy.topics[0],
    }));
    setErrors((prev) => {
      if (Object.keys(prev).length === 0) return prev;
      return validateContactForm({ ...formValues, topic: copy.topics[0] }, lang).errors;
    });
    // Only sync default topic & re-translate active errors when language changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('rhpro111@gmail.com');
    } catch {
      // Clipboard fallback ignored in restricted sandboxes
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(formValues, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setSubmitting(true);

    const trimmedSnapshot = {
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      topic: formValues.topic.trim(),
      message: formValues.message.trim(),
    };

    try {
      const payload = buildFeedbackPayload(trimmedSnapshot, lang);
      await addDoc(collection(db, 'feedback'), {
        ...payload,
        createdAt: serverTimestamp(),
      });
      setSubmittedRecord(trimmedSnapshot);
      setFormValues({
        name: '',
        email: '',
        topic: copy.topics[0],
        message: '',
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'feedback');
      setSubmitError(copy.saveErrorFallback);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="border-b border-slate-200/60 py-16 sm:py-24 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* FAQ Accordion */}
        <div id="faq" className="scroll-mt-24">
          <div className="max-w-2xl" data-aos="fade-up">
            <p className="bg-gradient-to-r from-[#6D28D9] to-[#A21CAF] dark:from-[#C084FC] dark:to-[#F472B6] bg-clip-text text-xs font-semibold tracking-wide text-transparent">
              {copy.faqKicker}
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]"
              style={{ textWrap: 'balance' }}
            >
              {copy.faqHeading}
            </h2>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="glass-surface mt-8 divide-y divide-slate-200/70 rounded-2xl border dark:divide-white/10"
          >
            {copy.faqs.map((item) => {
              const isOpen = openFaqIds.includes(item.id);
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    id={`faq-trigger-${item.id}`}
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/40 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#6D28D9] dark:hover:bg-white/5"
                  >
                    <span className="font-display text-base font-semibold text-[#0F172A] sm:text-lg dark:text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-150 dark:text-slate-400 ${
                        isOpen ? 'rotate-180 text-[#6D28D9] dark:text-[#C084FC]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Creator & Contact Section */}
        <div
          id="developer"
          data-aos="fade-up"
          className="glass-surface mt-20 scroll-mt-24 grid gap-8 rounded-2xl border p-6 sm:p-10 lg:grid-cols-12"
        >
          {/* Creator Profile Card */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <p className="bg-gradient-to-r from-[#6D28D9] to-[#A21CAF] dark:from-[#C084FC] dark:to-[#F472B6] bg-clip-text text-xs font-semibold tracking-wide text-transparent">
                {copy.creatorKicker}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl dark:text-white">
                {copy.creatorHeading}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {copy.creatorBio}
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-100 dark:border-white/10 dark:bg-slate-900">
                <img
                  src={`${import.meta.env.BASE_URL}src/assets/images/dev_workspace_mark_1795528291778.jpg`}
                  alt={copy.creatorImgAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-square max-h-60 w-full object-cover"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-white/10">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="glass-card-subtle inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-white/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D28D9] dark:text-white dark:hover:bg-white/10"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#6D28D9] dark:text-[#C084FC]" />
                    <span>{copy.copiedEmailLabel}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{copy.copyEmailLabel}</span>
                  </>
                )}
              </button>

              <a
                href="mailto:rhpro111@gmail.com?subject=OmniDownloader%20Feedback"
                className="soft-gradient-cta inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>{copy.emailCreatorLabel}</span>
              </a>
            </div>
          </div>

          {/* Validated Feedback Form */}
          <div className="glass-card-subtle min-w-0 rounded-xl border p-6 lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-white">
              {copy.formTitle}
            </h3>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{copy.formSubtitle}</p>

            {submittedRecord ? (
              <div
                role="status"
                className="mt-6 rounded-xl border border-[#6D28D9]/30 bg-[#6D28D9]/10 p-5 dark:border-[#C084FC]/30 dark:bg-[#C084FC]/10"
              >
                <p className="font-display text-base font-semibold text-[#6D28D9] dark:text-[#C084FC]">
                  {copy.successTitle}
                </p>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">
                  {copy.successThanksPrefix} {submittedRecord.name}
                  {lang === 'bn' ? '।' : '.'}{' '}
                  <span className="font-medium">{submittedRecord.topic}</span>{' '}
                  {copy.successTopicNoteMiddle}{' '}
                  <span className="font-mono">rhpro111@gmail.com</span>
                  {copy.successAddressSuffix ? ` ${copy.successAddressSuffix}` : '.'}
                </p>
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  {copy.optionalMailNote}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={`mailto:rhpro111@gmail.com?subject=${encodeURIComponent(
                      `[OmniDownloader] ${submittedRecord.topic}`
                    )}&body=${encodeURIComponent(
                      `From: ${submittedRecord.name} (${submittedRecord.email})\n\n${submittedRecord.message}`
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#6D28D9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5B21B6]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {copy.openMailLabel}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    {copy.sendAnotherLabel}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {copy.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formValues.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder={copy.namePlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#C084FC]"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {copy.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formValues.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder={copy.emailPlaceholder}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#C084FC]"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {copy.topicLabel}
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={formValues.topic}
                    onChange={(e) => handleChange('topic', e.target.value)}
                    aria-invalid={Boolean(errors.topic)}
                    aria-describedby={errors.topic ? 'contact-topic-error' : undefined}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#6D28D9] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-[#C084FC]"
                  >
                    {copy.topics.map((topicOption) => (
                      <option key={topicOption} value={topicOption}>
                        {topicOption}
                      </option>
                    ))}
                  </select>
                  {errors.topic && (
                    <p
                      id="contact-topic-error"
                      className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.topic}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formValues.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder={copy.messagePlaceholder}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-[#C084FC]"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-300/70 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700 dark:border-rose-500/40 dark:bg-rose-950/30 dark:text-rose-300"
                  >
                    <span>{submitError}</span>
                    <a
                      href={`mailto:rhpro111@gmail.com?subject=${encodeURIComponent(
                        `[OmniDownloader] ${formValues.topic}`
                      )}&body=${encodeURIComponent(
                        `From: ${formValues.name} (${formValues.email})\n\n${formValues.message}`
                      )}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 font-semibold text-white hover:bg-rose-700"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      {copy.openMailLabel}
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {copy.draftHint}
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="soft-gradient-cta inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C084FC] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {copy.savingLabel}
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        {copy.submitLabel}
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

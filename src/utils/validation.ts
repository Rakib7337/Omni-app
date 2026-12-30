export type AppLanguage = 'bn' | 'en';
export type AppTheme = 'light' | 'dark';

export interface ContactFormValues {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}

export interface FeedbackDocumentPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
  lang: AppLanguage;
  status: 'new';
}

export const FEEDBACK_CONSTRAINTS = {
  nameMin: 2,
  nameMax: 80,
  emailMin: 5,
  emailMax: 120,
  topicMin: 2,
  topicMax: 100,
  messageMin: 15,
  messageMax: 1500,
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function resolveInitialTheme(savedValue: string | null | undefined): AppTheme {
  return savedValue === 'dark' ? 'dark' : 'light';
}

export function resolveInitialLanguage(savedValue: string | null | undefined): AppLanguage {
  return savedValue === 'en' ? 'en' : 'bn';
}

export function validateContactForm(
  values: ContactFormValues,
  lang: AppLanguage = 'en'
): ContactValidationResult {
  const errors: ContactFormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const topic = values.topic.trim();
  const message = values.message.trim();

  if (lang === 'bn') {
    if (name.length < FEEDBACK_CONSTRAINTS.nameMin) {
      errors.name = 'আপনার নাম লিখুন (কমপক্ষে ২ অক্ষর)।';
    } else if (name.length > FEEDBACK_CONSTRAINTS.nameMax) {
      errors.name = 'নাম ৮০ অক্ষরের মধ্যে হতে হবে।';
    }

    if (!email) {
      errors.email = 'রাকিব উত্তর দেওয়ার জন্য একটি ইমেইল ঠিকানা লিখুন।';
    } else if (
      email.length < FEEDBACK_CONSTRAINTS.emailMin ||
      email.length > FEEDBACK_CONSTRAINTS.emailMax ||
      !EMAIL_PATTERN.test(email)
    ) {
      errors.email = 'সঠিক ইমেইল ঠিকানা লিখুন (যেমন: rafi@domain.com)।';
    }

    if (topic.length < FEEDBACK_CONSTRAINTS.topicMin || topic.length > FEEDBACK_CONSTRAINTS.topicMax) {
      errors.topic = 'একটি বিষয় নির্বাচন করুন।';
    }

    if (message.length < FEEDBACK_CONSTRAINTS.messageMin) {
      errors.message = 'আপনার অনুরোধ বা মতামত কমপক্ষে ১৫ অক্ষরে লিখুন।';
    } else if (message.length > FEEDBACK_CONSTRAINTS.messageMax) {
      errors.message = 'বার্তা ১,৫০০ অক্ষরের মধ্যে হতে হবে।';
    }
  } else {
    if (name.length < FEEDBACK_CONSTRAINTS.nameMin) {
      errors.name = 'Enter your name (at least 2 characters).';
    } else if (name.length > FEEDBACK_CONSTRAINTS.nameMax) {
      errors.name = 'Name must be 80 characters or fewer.';
    }

    if (!email) {
      errors.email = 'Enter an email address so Rakib can reply.';
    } else if (
      email.length < FEEDBACK_CONSTRAINTS.emailMin ||
      email.length > FEEDBACK_CONSTRAINTS.emailMax ||
      !EMAIL_PATTERN.test(email)
    ) {
      errors.email = 'Enter a valid email address (e.g. alex@domain.com).';
    }

    if (topic.length < FEEDBACK_CONSTRAINTS.topicMin || topic.length > FEEDBACK_CONSTRAINTS.topicMax) {
      errors.topic = 'Select a message topic.';
    }

    if (message.length < FEEDBACK_CONSTRAINTS.messageMin) {
      errors.message = 'Provide at least 15 characters describing your request or feedback.';
    } else if (message.length > FEEDBACK_CONSTRAINTS.messageMax) {
      errors.message = 'Message must be 1,500 characters or fewer.';
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildFeedbackPayload(
  values: ContactFormValues,
  lang: AppLanguage
): FeedbackDocumentPayload {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    topic: values.topic.trim(),
    message: values.message.trim(),
    lang,
    status: 'new',
  };
}

export function stepLightboxIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((current + delta) % total + total) % total;
}

export interface SectionPosition {
  id: string;
  top: number;
}

export function resolveActiveSection(
  sections: SectionPosition[],
  scrollY: number,
  offset = 140
): string {
  if (sections.length === 0) return '';
  const targetY = scrollY + offset;
  let active = sections[0].id;
  for (const section of sections) {
    if (section.top <= targetY) {
      active = section.id;
    }
  }
  return active;
}

export function shouldShowScrollTop(scrollY: number, threshold = 320): boolean {
  return scrollY > threshold;
}

export interface ScrollGuideState {
  progress: number;
  activeStep: number;
}

export function resolveScrollGuideState(
  containerTop: number,
  containerHeight: number,
  viewportHeight: number,
  totalSteps: number
): ScrollGuideState {
  if (totalSteps <= 0) {
    return { progress: 0, activeStep: 0 };
  }
  const scrollable = Math.max(containerHeight - viewportHeight, 1);
  const rawProgress = -containerTop / scrollable;
  const progress = Math.min(Math.max(rawProgress, 0), 1);
  const activeStep = Math.min(totalSteps - 1, Math.floor(progress * totalSteps));
  return { progress, activeStep };
}

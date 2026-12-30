import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFeedbackPayload,
  resolveActiveSection,
  resolveInitialLanguage,
  resolveInitialTheme,
  resolveScrollGuideState,
  shouldShowScrollTop,
  stepLightboxIndex,
  validateContactForm,
} from './validation';

test('resolveInitialTheme defaults to light and respects dark override', () => {
  assert.equal(resolveInitialTheme(null), 'light');
  assert.equal(resolveInitialTheme(undefined), 'light');
  assert.equal(resolveInitialTheme('light'), 'light');
  assert.equal(resolveInitialTheme('dark'), 'dark');
});

test('resolveInitialLanguage defaults to bn and respects en override', () => {
  assert.equal(resolveInitialLanguage(null), 'bn');
  assert.equal(resolveInitialLanguage(undefined), 'bn');
  assert.equal(resolveInitialLanguage('bn'), 'bn');
  assert.equal(resolveInitialLanguage('en'), 'en');
});

test('validateContactForm rejects empty, malformed, and oversized inputs in both en and bn', () => {
  const enResult = validateContactForm(
    {
      name: 'A',
      email: 'invalid-email',
      topic: '',
      message: 'Too short',
    },
    'en'
  );

  assert.equal(enResult.valid, false);
  assert.ok(enResult.errors.name);
  assert.ok(enResult.errors.email);
  assert.ok(enResult.errors.topic);
  assert.ok(enResult.errors.message);

  const bnResult = validateContactForm(
    {
      name: 'ক',
      email: 'bad',
      topic: '',
      message: 'ছোট',
    },
    'bn'
  );

  assert.equal(bnResult.valid, false);
  assert.match(bnResult.errors.name ?? '', /নাম/);
  assert.match(bnResult.errors.email ?? '', /ইমেইল/);
  assert.match(bnResult.errors.topic ?? '', /বিষয়/);
  assert.match(bnResult.errors.message ?? '', /বার্তা|১৫/);

  const longEmailResult = validateContactForm(
    {
      name: 'Samira Chen',
      email: `${'a'.repeat(115)}@example.com`,
      topic: 'General Question',
      message: 'This is a valid length feedback message for testing email bounds.',
    },
    'en'
  );
  assert.equal(longEmailResult.valid, false);
  assert.ok(longEmailResult.errors.email);
});

test('validateContactForm accepts valid contact submission', () => {
  const result = validateContactForm(
    {
      name: 'Samira Chen',
      email: 'samira.chen@example.org',
      topic: 'Feature Request / Feedback',
      message: 'Testing HLS muxing on Pixel 8 Android 15 works great with preserved cookies.',
    },
    'bn'
  );

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('buildFeedbackPayload trims fields and forces status to new', () => {
  const payload = buildFeedbackPayload(
    {
      name: '  Rafi Ahmed ',
      email: ' rafi@example.org  ',
      topic: '  App Bug  ',
      message: '  Playback stalled when switching feeds in landscape mode.  ',
    },
    'bn'
  );

  assert.deepEqual(payload, {
    name: 'Rafi Ahmed',
    email: 'rafi@example.org',
    topic: 'App Bug',
    message: 'Playback stalled when switching feeds in landscape mode.',
    lang: 'bn',
    status: 'new',
  });
});

test('stepLightboxIndex wraps around cleanly in both directions', () => {
  assert.equal(stepLightboxIndex(0, -1, 4), 3);
  assert.equal(stepLightboxIndex(3, 1, 4), 0);
  assert.equal(stepLightboxIndex(1, 1, 4), 2);
  assert.equal(stepLightboxIndex(0, 1, 0), 0);
});

test('resolveActiveSection picks last section past scroll offset', () => {
  const sections = [
    { id: 'why-switch', top: 500 },
    { id: 'comparison', top: 1200 },
    { id: 'download', top: 2000 },
    { id: 'faq', top: 2800 },
  ];

  assert.equal(resolveActiveSection(sections, 0), 'why-switch');
  assert.equal(resolveActiveSection(sections, 1100), 'comparison');
  assert.equal(resolveActiveSection(sections, 2750), 'faq');
});

test('shouldShowScrollTop returns true only past threshold', () => {
  assert.equal(shouldShowScrollTop(0), false);
  assert.equal(shouldShowScrollTop(320), false);
  assert.equal(shouldShowScrollTop(321), true);
});

test('resolveScrollGuideState clamps progress and maps active step across scroll track', () => {
  assert.deepEqual(resolveScrollGuideState(200, 2400, 800, 4), { progress: 0, activeStep: 0 });
  assert.deepEqual(resolveScrollGuideState(-400, 2400, 800, 4), { progress: 0.25, activeStep: 1 });
  assert.deepEqual(resolveScrollGuideState(-1200, 2400, 800, 4), { progress: 0.75, activeStep: 3 });
  assert.deepEqual(resolveScrollGuideState(-2000, 2400, 800, 4), { progress: 1, activeStep: 3 });
  assert.deepEqual(resolveScrollGuideState(0, 1000, 800, 0), { progress: 0, activeStep: 0 });
});

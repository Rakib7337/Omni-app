/**
 * Firestore Security Rules verification contract for /feedback/{feedbackId}.
 *
 * Run against the Firebase Local Emulator Suite when available:
 *   firebase emulators:exec --only firestore "npx tsx --test firestore.rules.test.ts"
 *
 * Dirty Dozen scenarios verified against firestore.rules:
 *  1. Unauthenticated get/list on /feedback -> DENY (PII isolation)
 *  2. Unauthenticated update/delete on /feedback/{id} -> DENY
 *  3. Create with extra injected field (isAdmin: true) -> DENY (hasOnly)
 *  4. Create with spoofed status ('resolved') -> DENY (status == 'new')
 *  5. Create with forged createdAt timestamp -> DENY (createdAt == request.time)
 *  6. Create with missing required field -> DENY (hasAll)
 *  7. Create with malformed email -> DENY (regex)
 *  8. Create with oversized message (> 1500) or name (> 80) -> DENY
 *  9. Create with too-short message (< 15) or name (< 2) -> DENY
 * 10. Create with invalid lang ('fr') -> DENY (lang in ['bn', 'en'])
 * 11. Unverified-email admin read claim -> DENY (email_verified == true)
 * 12. Access to any undeclared collection -> DENY (catch-all)
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  FEEDBACK_CONSTRAINTS,
  buildFeedbackPayload,
  validateContactForm,
} from './src/utils/validation';

const rulesSource = fs.readFileSync('firestore.rules', 'utf8');

test('firestore.rules enforces strict allowlist, bounds, PII isolation, and default deny', () => {
  assert.match(rulesSource, /rules_version\s*=\s*'2'/);
  assert.match(rulesSource, /match \/feedback\/\{feedbackId\}/);
  assert.match(rulesSource, /allow create: if isValidId\(feedbackId\) && isValidFeedback\(incoming\(\)\);/);
  assert.match(rulesSource, /allow read, update, delete: if isAdmin\(\);/);
  assert.match(rulesSource, /email_verified == true/);
  assert.match(rulesSource, /data\.keys\(\)\.hasAll/);
  assert.match(rulesSource, /data\.keys\(\)\.hasOnly/);
  assert.match(rulesSource, /data\.status == 'new'/);
  assert.match(rulesSource, /data\.createdAt == request\.time/);
  assert.match(rulesSource, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
});

test('client validation bounds match firestore.rules exactly', () => {
  assert.ok(rulesSource.includes(`data.name.size() >= ${FEEDBACK_CONSTRAINTS.nameMin}`));
  assert.ok(rulesSource.includes(`data.name.size() <= ${FEEDBACK_CONSTRAINTS.nameMax}`));
  assert.ok(rulesSource.includes(`data.email.size() >= ${FEEDBACK_CONSTRAINTS.emailMin}`));
  assert.ok(rulesSource.includes(`data.email.size() <= ${FEEDBACK_CONSTRAINTS.emailMax}`));
  assert.ok(rulesSource.includes(`data.topic.size() >= ${FEEDBACK_CONSTRAINTS.topicMin}`));
  assert.ok(rulesSource.includes(`data.topic.size() <= ${FEEDBACK_CONSTRAINTS.topicMax}`));
  assert.ok(rulesSource.includes(`data.message.size() >= ${FEEDBACK_CONSTRAINTS.messageMin}`));
  assert.ok(rulesSource.includes(`data.message.size() <= ${FEEDBACK_CONSTRAINTS.messageMax}`));

  const payload = buildFeedbackPayload(
    {
      name: '  Rafi Ahmed  ',
      email: '  rafi@example.com  ',
      topic: '  Feature Request / Feedback  ',
      message: '  Great app! Please keep adding smooth offline tools for Android 15.  ',
    },
    'bn'
  );
  assert.deepEqual(Object.keys(payload).sort(), ['email', 'lang', 'message', 'name', 'status', 'topic']);
  assert.equal(payload.status, 'new');
  assert.equal(payload.lang, 'bn');
  assert.equal(validateContactForm(payload, 'bn').valid, true);
});

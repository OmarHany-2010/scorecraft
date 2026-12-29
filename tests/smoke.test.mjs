import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const policies = readFileSync(new URL('../policies.html', import.meta.url), 'utf8');

test('homepage is English and defaults to light theme', () => {
  assert.match(html, /<html lang="en" data-theme="light">/);
});
test('official SAT Math score is stated as 770', () => {
  assert.match(html, /Official SAT Math/);
  assert.match(html, /770/);
});
test('country reach is stated without inflated session counts', () => {
  assert.match(html, /24\+ countries/);
  assert.doesNotMatch(html, /48 Learners|46 Positive Ratings|278\+ minutes/i);
});
test('SAT Math is current and Reading & Writing is upcoming', () => {
  assert.match(html, /AVAILABLE NOW/);
  assert.match(html, /IN PREPARATION/);
});
test('learner reviews are displayed', () => {
  assert.match(html, /LEARNER FEEDBACK · SCHOOLHOUSE/);
  assert.match(html, /Desmos tricks/);
});
test('enquiry form asks whether the learner has taken the SAT', () => {
  assert.match(html, /name="satTaken"/);
  assert.match(html, /id="score-field"/);
});
test('consent is required before preparing a message', () => {
  assert.match(html, /id="consent" type="checkbox" required/);
  assert.match(html, /Please review and accept the consent statement/);
});
test('email and WhatsApp actions are available', () => {
  assert.match(html, /id="send-email"/);
  assert.match(html, /id="send-whatsapp"/);
  assert.match(html, /omargadallah1142010@gmail\.com/);
  assert.match(html, /wa\.me\/201551778733/);
});
test('form messages are composed locally and no analytics sdk is included', () => {
  assert.match(html, /new FormData\(form\)/);
  assert.match(html, /does not store form entries|not stored by this website/);
  assert.doesNotMatch(html, /GoogleAnalytics|gtag\(|fbq\(|hotjar/i);
});
test('policies cover privacy, terms, refunds and cookies', () => {
  for (const id of ['privacy','terms','refund','cookies']) assert.match(policies, new RegExp('id="' + id + '"'));
});
test('local visual assets and Pages workflow exist', () => {
  assert.ok(existsSync(new URL('../assets/omar-hany-portrait.webp', import.meta.url)));
  assert.ok(existsSync(new URL('../assets/favicon.svg', import.meta.url)));
  assert.ok(existsSync(new URL('../.github/workflows/pages.yml', import.meta.url)));
});

test('SAT Math score input stays disabled unless SAT was taken', () => {
  assert.ok(html.includes("scoreInput.disabled=true"));
  assert.ok(html.includes("scoreInput.disabled=!yes"));
  assert.ok(html.includes("scoreInput.required=yes"));
});
test('learner does not choose the session appointment time in the form', () => {
  assert.doesNotMatch(html, /Preferred days \/ times|id="availability"|name="availability"/);
  assert.match(html, /Omar will suggest available times/);
});
test('contact actions keep manual fallback links available', () => {
  assert.match(html, /draft-whatsapp-link/);
  assert.match(html, /draft-email-link/);
  assert.ok(html.includes("window.open(waLink.href"));
});

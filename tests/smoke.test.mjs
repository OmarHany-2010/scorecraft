import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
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
  assert.match(html, /wa\.me\/201025715445/);
});
test('generated enquiry opens with learner-focused wording', () => {
  assert.match(html, /I’m interested in learning with you and would like to work on my SAT goals/);
  assert.doesNotMatch(html, /I’m interested in SAT tutoring/);
});
test('form messages are composed locally and no analytics sdk is included', () => {
  assert.match(html, /new FormData\(form\)/);
  assert.match(html, /does not store form entries|not stored by this website/);
  assert.doesNotMatch(html, /GoogleAnalytics|gtag\(|fbq\(|hotjar/i);
});
test('policies cover privacy, terms, refunds and cookies', () => {
  for (const id of ['privacy','terms','refund','cookies']) assert.match(policies, new RegExp('id="' + id + '"'));
});
test('inline JavaScript parses before browser event handlers can run', () => {
  const scriptStart = html.indexOf('<script>');
  const scriptEnd = html.indexOf('</script>', scriptStart);
  assert.ok(scriptStart >= 0 && scriptEnd > scriptStart);
  const script = html.slice(scriptStart + '<script>'.length, scriptEnd);
  assert.doesNotThrow(() => new vm.Script(script));
});

test('local visual assets and Pages workflow exist', () => {
  assert.ok(existsSync(new URL('../assets/omar-hany-portrait.webp', import.meta.url)));
  assert.ok(existsSync(new URL('../assets/favicon.svg', import.meta.url)));
  assert.ok(existsSync(new URL('../.github/workflows/pages.yml', import.meta.url)));
});

test('SAT Math score field is hidden by default and only enabled after Yes', () => {
  assert.match(html, /\.field\[hidden\]\s*\{\s*display:none!important\s*\}/);
  assert.match(html, /function setSatTaken\(value\)/);
  assert.match(html, /const isTaken = value === 'Yes'/);
  assert.match(html, /scoreField\.hidden = !isTaken/);
  assert.match(html, /scoreInput\.disabled = !isTaken/);
  assert.match(html, /scoreInput\.required = isTaken/);
  assert.match(html, /if \(!isTaken\) scoreInput\.value = ''/);
  assert.match(html, /if \(satTaken === 'Yes'\)[\s\S]*SAT Math score:/);
});
test('learner does not choose the session appointment time in the form', () => {
  assert.doesNotMatch(html, /Preferred days \/ times|id="availability"|name="availability"/);
  assert.match(html, /Omar will share available session times/);
});
test('WhatsApp and Gmail actions prepare working links with visible fallbacks', () => {
  assert.match(html, /https:\/\/wa\.me\/201025715445\?text=/);
  assert.match(html, /https:\/\/mail\.google\.com\/mail\/\?view=cm/);
  assert.match(html, /mailto:omargadallah1142010@gmail\.com/);
  assert.match(html, /draft-whatsapp-link/);
  assert.match(html, /draft-email-link/);
  assert.match(html, /openInNewTab\(links\.whatsapp\)/);
  assert.match(html, /openInNewTab\(links\.gmail\)/);
});

test('mobile navigation is an accessible slide-out sidebar', () => {
  // Keep fixed drawer and backdrop outside the filtered sticky header,
  // which otherwise becomes the containing block for fixed descendants.
  assert.match(html, /<\/header><nav class="mobile-nav"/);
  assert.match(html, /class="nav-backdrop" id="nav-backdrop"/);
  assert.match(html, /class="mobile-nav" id="mobile-nav"[^>]*aria-hidden="true" hidden/);
  assert.match(html, /\.mobile-nav\{position:fixed;top:78px;right:0;bottom:0/);
  assert.match(html, /id="mobile-nav-close"/);
  assert.match(html, /function setMobileNav\(isOpen, restoreFocus = false\)/);
  assert.match(html, /event\.key === 'Escape'/);
  assert.match(html, /backdrop\.addEventListener\('click'/);
  assert.match(html, /mobile\.inert = true/);
});

test('Free Session opens its own page in the current tab', () => {
  assert.match(html, /href="free-session\.html"/);
  assert.doesNotMatch(html, /href="free-session\.html"[^>]*target=/);
  const freeSession = readFileSync(new URL('../free-session.html', import.meta.url), 'utf8');
  assert.match(freeSession, /Coming Soon/i);
  assert.match(freeSession, /href="index\.html"/);
});

test('mobile navigation initializes even when booking form elements are unavailable', () => {
  const menuInit = html.indexOf("const menu = $('#menu-toggle')");
  const formGuard = html.indexOf("if (form && status && scoreField && scoreInput)");
  const formLogic = html.indexOf("function setSatTaken(value)");
  assert.ok(menuInit > -1 && formGuard > -1 && formLogic > -1);
  assert.ok(menuInit < formGuard);
  assert.doesNotMatch(html, /if \(!form \|\| !status \|\| !scoreField \|\| !scoreInput\) return;/);
});

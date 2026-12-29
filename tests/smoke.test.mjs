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



test('refreshed homepage uses a simple tutor-led hero', () => {
  assert.ok(html.includes('SAT Math,<br><em>explained clearly.</em>'));
  assert.ok(html.includes('class="hero-photo"'));
  assert.ok(html.includes('class="hero-credentials"'));
  assert.doesNotMatch(html, /class="float-card score-card"/);
});
test('ScoreCraft header and footer use the single-letter brand mark', () => {
  assert.ok(html.includes('brand-mark" aria-hidden="true">S</span>'));
});
test('refreshed visual system uses a warm neutral palette and the original low-motion styling', () => {
  assert.ok(html.includes('--bg:#f7f4ec'));
  assert.ok(html.includes('const reducedMotion = true'));
  assert.ok(html.includes('.approach-card:hover{transform:none;box-shadow:none}'));
});

test('new learning sections cover topics, session flow and learning tools', () => {
  for (const id of ['learn','inside-session','toolkit']) assert.ok(html.includes('id="' + id + '"'));
  for (const topic of ['Algebra','Advanced Math','Problem Solving &amp; Data Analysis','Geometry &amp; Trigonometry']) assert.ok(html.includes(topic));
  for (const term of ['Find the gap','Practise together','Desmos','Guided practice','Lesson notes &amp; worksheets']) assert.ok(html.includes(term));
});

test('starting point choices are interactive and add context to the enquiry', () => {
  assert.ok(html.includes('id="starting-point"'));
  assert.ok(html.includes('data-start-level="Build my foundations"'));
  assert.ok(html.includes('data-start-level="Strengthen my skills"'));
  assert.ok(html.includes('data-start-level="Challenge myself"'));
  assert.ok(html.includes("Starting point: ' + level"));
  assert.ok(html.includes('Added to your enquiry:'));
});

test('teaching preview includes an original SAT-style question and expandable explanation', () => {
  assert.ok(html.includes('id="teaching-preview"'));
  assert.ok(html.includes('3(x − 2) = 2x + 7'));
  assert.ok(html.includes('Correct answer: D'));
  assert.ok(html.includes('<details class="sample-explanation">'));
});

test('Free sessions shows Coming soon when selected from the section or booking form', () => {
  for (const item of ['id="free-sessions"','id="free-session-select"','id="free-session-coming" hidden','<option>Free sessions</option>','id="free-session-form-note" hidden']) assert.ok(html.includes(item));
  assert.ok(html.includes("bookingTypeSelect.value === 'Free sessions'"));
  assert.ok(html.includes('showFreeSessionStatus(true)'));
  assert.ok(html.includes("if (selectedEnquiry === 'Free sessions')"));
  assert.ok(html.includes('Please let me know when the free sessions programme is available'));
});

test('new sections are linked from desktop and mobile navigation', () => {
  for (const link of ['href="#learn">Learning</a>','href="#free-sessions">Free sessions</a>','href="#inside-session">Inside a session</a>','href="#toolkit">Learning toolkit</a>']) assert.ok(html.includes(link));
});

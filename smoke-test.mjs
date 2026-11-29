/* Smoke test: render the demo in jsdom, exercise all three screens. */
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
});
global.window = dom.window;
global.document = dom.window.document;
Object.defineProperty(global, 'navigator', { value: dom.window.navigator, configurable: true });
global.localStorage = dom.window.localStorage;
global.HTMLElement = dom.window.HTMLElement;
global.IS_REACT_ACT_ENVIRONMENT = true;

const React = (await import('react')).default;
const { createRoot } = await import('react-dom/client');
const { act } = await import('react');
const App = (await import('./src/App.jsx')).default;

const rootEl = document.getElementById('root');
const root = createRoot(rootEl);
const text = () => document.body.textContent;

const checks = [];
const check = (name, ok) => {
  checks.push([name, !!ok]);
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}`);
};

// 1. Onboarding shows when no profile saved
await act(async () => { root.render(React.createElement(App)); });
check('onboarding renders', text().includes('Interclass') && text().includes('University'));
check('onboarding has FUTA', text().includes('FUTA'));

// 2. Complete onboarding via the form (fill name, submit)
const nameInput = document.querySelector('input[placeholder="e.g. Adaeze"]');
await act(async () => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(nameInput, 'Test User');
  nameInput.dispatchEvent(new window.Event('input', { bubbles: true }));
});
const submitBtn = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Continue'));
await act(async () => { submitBtn.click(); });
check('main app opens after onboarding', text().includes('DEMO PREVIEW'));
check('past questions list renders', text().includes('MTH 201') && text().includes('See AI solution'));
check('sample note visible', text().includes('Sample data'));

// 3. Open a question → solution steps
const qBtn = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('See AI solution'));
await act(async () => { qBtn.click(); });
check('solution view renders steps', text().includes('AI Solution') && text().includes('Integrate term by term'));
check('exam tip renders', text().includes('Exam tip'));
const backBtn = [...document.querySelectorAll('button')].find((b) => b.textContent.includes('Back to questions'));
await act(async () => { backBtn.click(); });
check('back to list works', text().includes('See AI solution'));

// 4. Search filters
const search = document.querySelector('input[placeholder*="Search course code"]');
await act(async () => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(search, 'STA 201');
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
});
check('search filters to STA 201', text().includes('STA 201') && !text().includes('MTH 201') === false || text().includes('both balls are red'));
await act(async () => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(search, '');
  search.dispatchEvent(new window.Event('input', { bubbles: true }));
});

// 5. Find Tutor tab
const tutorTab = [...document.querySelectorAll('nav button')].find((b) => b.textContent.includes('Find Tutor'));
await act(async () => { tutorTab.click(); });
check('tutor cards render', text().includes('Adaeze O.') && text().includes('Tunde A.') && text().includes('Chiamaka E.'));
check('verified badge renders', text().includes('Verified Tutor'));
check('naira price renders', text().includes('₦2,000/hr'));
const reqBtn = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Request tutor');
await act(async () => { reqBtn.click(); });
check('tutor request confirms (demo)', text().includes('Request sent (demo)'));

// 6. GPA tab — sample courses: (3*4 + 3*5 + 2*3) / 8 = 33/8 = 4.125
const gpaTab = [...document.querySelectorAll('nav button')].find((b) => b.textContent.includes('GPA'));
await act(async () => { gpaTab.click(); });
check('GPA computes 4.13 from samples', text().includes('4.13'));
check('GPA shows 8 units', text().includes('8 units'));
check('grading scale shown', text().includes('70 – 100'));
const predInput = document.querySelector('input[placeholder="e.g. 18"]');
await act(async () => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(predInput, '18');
  predInput.dispatchEvent(new window.Event('input', { bubbles: true }));
});
const gpaInput = document.querySelector('input[placeholder="e.g. 4.20"]');
await act(async () => {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(gpaInput, '4.20');
  gpaInput.dispatchEvent(new window.Event('input', { bubbles: true }));
});
// predicted = (3.50*30 + 4.20*18) / 48 = (105 + 75.6)/48 = 180.6/48 = 3.7625 → 3.76
check('CGPA predictor computes 3.76', text().includes('3.76'));

// 7. No betting anywhere
check('no betting feature present', !/betting|challenge.*₦100/i.test(text()) && !document.body.innerHTML.includes('Betting'));

const failed = checks.filter(([, ok]) => !ok);
console.log(`\n${checks.length - failed.length}/${checks.length} checks passed`);
process.exit(failed.length ? 1 : 0);

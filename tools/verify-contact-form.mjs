/* ---------------------------------------------------------------------------
   verify-contact-form.mjs
   Drives the real js/contact-form.js against a DOM stub and checks the
   services section wiring on index.html.

   Run from the deploy directory:
       node tools/verify-contact-form.mjs

   Checks:
   - pages/contact.html has the form, required fields, honeypot, service
     options, the script tag, and a direct mailto fallback
   - index.html has the #services section with the five priced services and
     their CTA links into pages/contact.html?service=...
   - the script preselects a known ?service= value and falls back to "other"
   - validation blocks empty submissions without calling fetch
   - the honeypot blocks silently
   - a successful submit POSTs the right payload to the Formspree endpoint
   - a failed submit renders a mailto fallback to aubreyjcook.contact@gmail.com
   --------------------------------------------------------------------------- */

import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

let fail = 0;
const check = (name, cond, extra) => {
  console.log('  ' + (cond ? 'PASS  ' : 'FAIL  ') + name + (!cond && extra ? ' -> ' + extra : ''));
  if (!cond) fail++;
};

/* ---------- 1. static markup ---------------------------------------------- */

const contactHtml = readFileSync(join(root, 'pages', 'contact.html'), 'utf8');
console.log('=== pages/contact.html markup ===');
check('form #contact-form present', /<form id="contact-form"/.test(contactHtml));
check('name field required', /id="cf-name"[^>]*required/.test(contactHtml));
check('email field required', /id="cf-email"[^>]*required/.test(contactHtml));
check('phone field optional (no required)', /id="cf-phone"/.test(contactHtml) && !/id="cf-phone"[^>]*required/.test(contactHtml));
check('description field required', /id="cf-description"[^>]*required/.test(contactHtml));
check('honeypot _gotcha present', /name="_gotcha"/.test(contactHtml));
check('service options complete',
  ['website', 'web-app', 'ai-audit', 'maintenance', 'ai-implementation', 'other']
    .every((v) => contactHtml.includes('value="' + v + '"')));
check('loads js/contact-form.js before js/site.js',
  contactHtml.indexOf('../js/contact-form.js') !== -1 &&
  contactHtml.indexOf('../js/contact-form.js') < contactHtml.indexOf('../js/site.js'));
check('direct mailto fallback link', contactHtml.includes('mailto:aubreyjcook.contact@gmail.com'));

const indexHtml = readFileSync(join(root, 'index.html'), 'utf8');
console.log('\n=== index.html services wiring ===');
check('has #services section', /<section id="services"/.test(indexHtml));
check('nav links to #services', (indexHtml.match(/href="#services"/g) || []).length >= 2);
const SERVICES = [
  ['Website', '$100', 'website'],
  ['Web App', '$250', 'web-app'],
  ['AI upgrade audit', '$500', 'ai-audit'],
  ['Website Maintenance', '$500 each month', 'maintenance'],
  ['AI implementation', '$1000', 'ai-implementation']
];
for (const [name, price, key] of SERVICES) {
  check(`service card: ${name} / ${price}`, indexHtml.includes(name) && indexHtml.includes(price));
  check(`CTA for ${key}`, indexHtml.includes('pages/contact.html?service=' + key));
}
check('contact section links to the form page', indexHtml.includes('href="pages/contact.html"'));

/* ---------- 2. driving js/contact-form.js --------------------------------- */

/* minimal element stub (same flavour as tools/audit.mjs) */
function El(tag) {
  const n = {
    tagName: String(tag || 'DIV').toUpperCase(),
    children: [], attributes: {}, style: {},
    hidden: false, placeholder: '', type: '', value: '', disabled: false,
    parentNode: null, _text: '', _focus: 0, _handlers: {},
    options: [], selectedIndex: 0,
    get className() { return this.attributes.class || ''; },
    set className(v) { this.attributes.class = v; },
    get textContent() { return this._text + this.children.map((c) => c.textContent).join(''); },
    set textContent(v) { this.children = []; this._text = String(v); },
    setAttribute(k, v) { this.attributes[k] = String(v); },
    getAttribute(k) { return k in this.attributes ? this.attributes[k] : null; },
    appendChild(c) { c.parentNode = this; this.children.push(c); return c; },
    addEventListener(type, fn) { (this._handlers[type] = this._handlers[type] || []).push(fn); },
    focus() { this._focus++; }
  };
  return n;
}

function buildDom(search) {
  const form = El('form');
  const mk = (id, tag) => { const e = El(tag); e.id = id; return e; };
  const name = mk('cf-name', 'input');
  const email = mk('cf-email', 'input');
  const phone = mk('cf-phone', 'input');
  const desc = mk('cf-description', 'textarea');
  const gotcha = mk('cf-gotcha', 'input');
  const submit = mk('cf-submit', 'button');
  const status = mk('cf-status', 'p');
  const select = mk('cf-service', 'select');
  [
    ['website', 'Website'], ['web-app', 'Web App'], ['ai-audit', 'AI upgrade audit'],
    ['maintenance', 'Website Maintenance'], ['ai-implementation', 'AI implementation'],
    ['other', 'Other']
  ].forEach(([v, t]) => select.options.push({ value: v, textContent: t }));
  // value/selectedIndex stay in sync, like a real select
  Object.defineProperty(select, 'value', {
    get() { return select.options[select.selectedIndex].value; },
    set(v) {
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value === v) { select.selectedIndex = i; return; }
      }
      select.selectedIndex = 0;
    }
  });

  const byId = { 'contact-form': form, 'cf-name': name, 'cf-email': email, 'cf-phone': phone,
    'cf-description': desc, 'cf-gotcha': gotcha, 'cf-submit': submit, 'cf-status': status,
    'cf-service': select };

  const doc = {
    getElementById: (id) => byId[id] || null,
    createElement: (t) => El(t),
    createTextNode: (t) => { const e = El('#text'); e._text = t; return e; }
  };

  return { doc, form, name, email, phone, desc, gotcha, submit, status, select };
}

function run(search, fetchImpl) {
  const { doc, form, name, email, phone, desc, gotcha, submit, status, select } = buildDom(search);
  const sb = {
    document: doc,
    console,
    Promise,
    JSON,
    fetch: fetchImpl || (() => Promise.resolve({ ok: true }))
  };
  sb.window = { location: { search } };
  vm.runInNewContext(readFileSync(join(root, 'js', 'contact-form.js'), 'utf8'), sb, { filename: 'contact-form.js' });
  const submitFn = (form._handlers.submit || [])[0];
  const fire = () => { submitFn({ preventDefault() {} }); };
  return { name, email, phone, desc, gotcha, submit, status, select, fire, api: sb.window.__contactForm };
}

console.log('\n=== preselect from ?service= ===');
{
  const c = run('?service=web-app');
  check('known value selected', c.select.value === 'web-app', c.select.value);
  const u = run('?service=bogus');
  check('unknown value falls back to other', u.select.value === 'other', u.select.value);
}

console.log('\n=== validation ===');
{
  const calls = [];
  const c = run('', (...a) => { calls.push(a); return Promise.resolve({ ok: true }); });
  c.fire();
  check('empty name blocked', calls.length === 0 && c.status.textContent.includes('name'), c.status.textContent);
  c.name.value = 'Pat';
  c.email.value = 'not-an-email';
  c.fire();
  check('bad email blocked', calls.length === 0 && c.status.textContent.includes('email'), c.status.textContent);
  c.email.value = 'pat@example.com';
  c.fire();
  check('missing description blocked', calls.length === 0 && c.status.textContent.includes('describe'), c.status.textContent);
}

console.log('\n=== honeypot ===');
{
  const calls = [];
  const c = run('', (...a) => { calls.push(a); return Promise.resolve({ ok: true }); });
  c.gotcha.value = 'spam';
  c.name.value = 'Pat'; c.email.value = 'pat@example.com'; c.desc.value = 'a site';
  c.fire();
  check('honeypot fill blocks silently', calls.length === 0);
}

const drain = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

console.log('\n=== successful submit ===');
{
  const calls = [];
  const c = run('?service=maintenance', (...a) => { calls.push(a); return Promise.resolve({ ok: true }); });
  c.name.value = 'Pat'; c.email.value = 'pat@example.com'; c.phone.value = '555-0100'; c.desc.value = 'monthly upkeep';
  c.fire();
  await drain();
  check('fetch called once', calls.length === 1, 'calls: ' + calls.length);
  const [url, opts] = calls[0] || [];
  check('POSTs to the Formspree endpoint', String(url).startsWith('https://formspree.io/f/'), String(url));
  const body = JSON.parse(opts.body);
  check('payload fields correct',
    body.name === 'Pat' && body.email === 'pat@example.com' && body.phone === '555-0100' &&
    body.service === 'Website Maintenance' && body.description === 'monthly upkeep' &&
    /Project request/.test(body._subject), JSON.stringify(body));
  check('accept header asks for JSON', opts.headers.Accept === 'application/json');
  check('success state shown', c.status.className.includes('is-ok') && c.status.textContent.includes('pat@example.com'), c.status.textContent);
  check('button re-enabled after send', c.submit.disabled === false && c.submit.textContent === 'Send request');
}

console.log('\n=== failed submit falls back to mailto ===');
{
  const c = run('', () => Promise.reject(new Error('network down')));
  c.name.value = 'Pat'; c.email.value = 'pat@example.com'; c.desc.value = 'a site';
  c.fire();
  await drain();
  check('error state shown', c.status.className.includes('is-err'), c.status.textContent);
  const wrap = c.status.children[0];           // <span> holding text + link
  const link = wrap && wrap.children[1];        // the fallback <a>
  check('fallback link rendered', !!link && /^mailto:aubreyjcook\.contact@gmail\.com/.test(link.href), link && link.href);
  check('fallback carries fields', link && link.href.includes('Name%3A%20Pat') && link.href.includes('pat%40example.com'), link && link.href);
}

console.log('\n=== exposed config ===');
{
  const c = run('');
  check('email target', c.api && c.api.config.EMAIL_TO === 'aubreyjcook.contact@gmail.com');
  check('endpoint derived from config', c.api && c.api.endpoint === 'https://formspree.io/f/' + c.api.config.FORMSPREE_ID);
  check('form id configured (not the placeholder)', c.api && c.api.config.FORMSPREE_ID !== 'REPLACE_ME' && /^[a-z0-9]+$/i.test(c.api.config.FORMSPREE_ID), c.api && c.api.config.FORMSPREE_ID);
}

console.log('\n' + (fail ? fail + ' FAILURE(S)' : 'ALL CHECKS PASSED'));
process.exitCode = fail ? 1 : 0;

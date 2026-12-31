/* =========================================================================
   contact-form.js — project request form for aubreyjcook.github.io
   Posts to Formspree, which emails the submission to CONFIG.EMAIL_TO.
   Loaded only by pages/contact.html, before js/site.js.

   Setup: create a form at https://formspree.io (confirm aubreyjcook.contact
   @gmail.com) and paste the form id into CONFIG.FORMSPREE_ID below.
   ========================================================================= */

(function () {
  'use strict';

  var CONFIG = {
    EMAIL_TO: 'aubreyjcook.contact@gmail.com',
    FORMSPREE_ID: 'mgayqzgq' // the segment after https://formspree.io/f/
  };

  var ENDPOINT = 'https://formspree.io/f/' + CONFIG.FORMSPREE_ID;

  var form = document.getElementById('contact-form');
  if (!form) return;

  var nameEl = document.getElementById('cf-name');
  var emailEl = document.getElementById('cf-email');
  var phoneEl = document.getElementById('cf-phone');
  var serviceEl = document.getElementById('cf-service');
  var descEl = document.getElementById('cf-description');
  var gotchaEl = document.getElementById('cf-gotcha');
  var submitEl = document.getElementById('cf-submit');
  var statusEl = document.getElementById('cf-status');

  /* --- preselect the service from ?service=website etc. ------------------- */

  var match = window.location.search.match(/[?&]service=([^&]*)/);
  if (match) {
    var requested = decodeURIComponent(match[1]);
    var known = false;
    for (var i = 0; i < serviceEl.options.length; i++) {
      if (serviceEl.options[i].value === requested) { known = true; break; }
    }
    serviceEl.value = known ? requested : 'other';
  }

  /* --- helpers ------------------------------------------------------------- */

  function say(message, state) {
    statusEl.textContent = '';
    if (state) statusEl.className = 'mt-4 text-sm ' + state;
    if (typeof message === 'string') {
      statusEl.textContent = message;
    } else {
      statusEl.appendChild(message); // allow a node (e.g. a mailto link)
    }
  }

  function serviceLabel() {
    var opt = serviceEl.options[serviceEl.selectedIndex];
    return opt ? opt.textContent : serviceEl.value;
  }

  function mailtoHref() {
    var subject = 'Project request \u2014 ' + serviceLabel();
    var body =
      'Name: ' + nameEl.value.trim() + '\n' +
      'Email: ' + emailEl.value.trim() + '\n' +
      'Phone: ' + phoneEl.value.trim() + '\n' +
      'Service: ' + serviceLabel() + '\n' +
      '\n' +
      descEl.value.trim();
    return 'mailto:' + CONFIG.EMAIL_TO + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  function fallbackLink() {
    var a = document.createElement('a');
    a.href = mailtoHref();
    a.className = 'text-cyan-400 hover:underline';
    a.textContent = 'email Aubrey directly';
    return a;
  }

  /* --- validation ---------------------------------------------------------- */

  function emailOk() {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
  }

  function validate() {
    if (!nameEl.value.trim()) {
      say('Please enter your name.', 'is-err');
      nameEl.focus();
      return false;
    }
    if (!emailEl.value.trim() || !emailOk()) {
      say('Please enter a valid email address.', 'is-err');
      emailEl.focus();
      return false;
    }
    if (!descEl.value.trim()) {
      say('Please describe your request.', 'is-err');
      descEl.focus();
      return false;
    }
    return true;
  }

  /* --- submission ---------------------------------------------------------- */

  function submit(event) {
    event.preventDefault();

    // honeypot: bots fill the hidden field, humans never see it
    if (gotchaEl.value) return;

    if (!validate()) return;

    submitEl.disabled = true;
    submitEl.textContent = 'Sending\u2026';

    var payload = {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      phone: phoneEl.value.trim(),
      service: serviceLabel(),
      description: descEl.value.trim(),
      _subject: 'Project request \u2014 ' + serviceLabel()
    };

    if (typeof fetch !== 'function') {
      fail('Your browser could not send the form.');
      return;
    }

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (res) {
      if (res.ok) {
        say('Message sent. Aubrey will reply to ' + emailEl.value.trim() + '.', 'is-ok');
      } else {
        fail('The form service rejected the submission.');
      }
    }).catch(function () {
      fail('Sending failed \u2014 the request did not reach the form service.');
    }).then(function () {
      submitEl.disabled = false;
      submitEl.textContent = 'Send request';
    });
  }

  function fail(message) {
    var wrap = document.createElement('span');
    wrap.appendChild(document.createTextNode(message + ' '));
    wrap.appendChild(fallbackLink());
    say(wrap, 'is-err');
    submitEl.disabled = false;
    submitEl.textContent = 'Send request';
  }

  form.addEventListener('submit', submit);

  /* exposed for tools/verify-contact-form.mjs */
  window.__contactForm = {
    config: CONFIG,
    endpoint: ENDPOINT,
    mailtoHref: mailtoHref
  };
})();

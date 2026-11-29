'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

function machineLine(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  let line = 'C:\\AUBREY\\HOME';
  for (const part of parts) {
    line += '\\' + part.toUpperCase();
  }
  return line;
}

export default function TerminalChrome() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function el(tag: string, className?: string, text?: string) {
      const node = document.createElement(tag);
      if (className) node.className = className;
      if (text != null) node.textContent = text;
      return node;
    }

    const bootHost = document.querySelector('[data-boot]');
    if (bootHost && !bootHost.hasChildNodes()) {
      const BOOT_LINES = [
        'AUBREY-1 PERSONAL SYSTEM  ·  ROM REV 1.06  ·  (C) 1983-2025',
        '38911 BASIC BYTES FREE',
        'LOADING "AUBREY.COOK",8,1',
        'SEARCHING FOR AUBREY.COOK ... FOUND',
        'MOUNTING C:\\AUBREY\\HOME ... OK',
        'TYPE HELP AND PRESS RETURN',
      ];

      const boot = el('div', 'term-boot');
      if (reduceMotion) {
        boot.setAttribute('data-done', '');
      } else {
        boot.setAttribute('data-animate', '');
      }

      BOOT_LINES.forEach((line, i) => {
        const isLast = i === BOOT_LINES.length - 1;
        const row = el(
          'span',
          'term-boot-line' + (isLast ? ' term-boot-ok' : ''),
          (isLast ? '> ' : '· ') + line
        );
        row.style.animationDelay = (i * 0.34).toFixed(2) + 's';
        boot.appendChild(row);
      });

      bootHost.appendChild(boot);

      const banner = el('figure', 'term-banner');
      const pre = el('pre');
      pre.setAttribute('aria-hidden', 'true');
      pre.textContent = ['Welcome', 'Please have a look around.'].join('\n');
      const caption = el(
        'figcaption',
        undefined,
        'AUBREY J COOK · PROGRAMMER · EST. 2006'
      );
      banner.appendChild(pre);
      banner.appendChild(caption);
      bootHost.appendChild(banner);
    }

    const h1 = document.querySelector('#main-content h1');
    let ghost: HTMLElement | null = null;
    let typeTimer: number | undefined;

    if (h1 && !h1.querySelector('.term-caret')) {
      const caret = el('i', 'term-caret');
      caret.setAttribute('aria-hidden', 'true');

      if (reduceMotion) {
        h1.appendChild(caret);
      } else {
        const full = (h1.textContent || '').trim();
        ghost = h1.cloneNode(true) as HTMLElement;
        ghost.setAttribute('aria-hidden', 'true');
        ghost.style.visibility = 'hidden';
        ghost.style.position = 'absolute';
        ghost.style.pointerEvents = 'none';

        const live = el('span', 'term-type');
        live.setAttribute('aria-hidden', 'true');

        h1.textContent = '';
        h1.appendChild(live);
        h1.appendChild(caret);
        h1.setAttribute('aria-label', full);
        h1.parentNode?.insertBefore(ghost, h1.nextSibling);

        let i = 0;
        const step = () => {
          i += 1;
          live.textContent = full.slice(0, i);
          if (i < full.length) {
            typeTimer = window.setTimeout(step, 42);
          }
        };
        typeTimer = window.setTimeout(step, 620);
      }
    }

    document.querySelectorAll('.term-console').forEach((n) => n.remove());

    const strip = el('div', 'term-console');
    strip.setAttribute('role', 'contentinfo');
    strip.setAttribute('aria-label', 'Terminal status line');

    const out = el('button', 'term-console__out') as HTMLButtonElement;
    out.type = 'button';
    out.setAttribute('aria-label', 'Show terminal commands');

    const input = document.createElement('input');
    input.type = 'text';
    input.hidden = true;
    input.setAttribute('aria-label', 'Terminal command input');
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('autocapitalize', 'off');
    input.setAttribute('spellcheck', 'false');
    input.placeholder = 'type a command, then return';

    const promptBtn = el(
      'button',
      'term-console__prompt',
      'C:\\>'
    ) as HTMLButtonElement;
    promptBtn.type = 'button';
    promptBtn.setAttribute('aria-label', 'Open the terminal command line');

    const meta = el('div', 'term-console__meta');
    const mem = el('span', undefined, '640K OK');
    const clock = el('span', undefined, '--:--:--');
    const led = el('span', 'term-console__led', 'DSK');
    meta.appendChild(mem);
    meta.appendChild(led);
    meta.appendChild(clock);

    strip.appendChild(promptBtn);
    strip.appendChild(out);
    strip.appendChild(input);
    strip.appendChild(meta);
    document.body.appendChild(strip);

    const refreshStatus = () => {
      const d = new Date();
      const pad = (n: number) => (n < 10 ? '0' : '') + n;
      clock.textContent =
        pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
    };

    const statusText =
      machineLine(pathname) + '  ·  ready  ·  press ? for commands';

    const say = (text: string, state?: string) => {
      out.textContent = text;
      out.setAttribute('data-state', state || '');
    };

    say(statusText);
    refreshStatus();
    const clockInterval = window.setInterval(refreshStatus, 1000);

    const HELP = 'commands: help  whoami  date  dir  ver  clear  exit';

    const closeConsole = () => {
      input.hidden = true;
      out.hidden = false;
      input.value = '';
    };

    const openConsole = () => {
      out.hidden = true;
      input.hidden = false;
      input.focus();
    };

    const COMMANDS: Record<string, () => string> = {
      help: () => HELP,
      '?': () => HELP,
      whoami: () =>
        'aubrey j cook · programmer · mchenry county, illinois',
      date: () => new Date().toString(),
      time: () => new Date().toTimeString(),
      ver: () => 'AUBREY-DOS 1.06 · 640K RAM · github pages volume',
      dir: () => {
        const parts = pathname.split('/').filter(Boolean);
        const here = parts.length ? parts[parts.length - 1] : '.';
        return here + '  <DIR>  ' + document.title;
      },
      ls: () => COMMANDS.dir(),
      pwd: () => machineLine(pathname),
      clear: () => statusText,
      exit: () => {
        closeConsole();
        return statusText;
      },
    };

    const run = (raw: string) => {
      const name = raw.trim().toLowerCase().split(/\s+/)[0];
      if (!name) {
        closeConsole();
        return;
      }
      const handler = Object.prototype.hasOwnProperty.call(COMMANDS, name)
        ? COMMANDS[name]
        : null;
      if (handler) {
        say(handler(), name === 'help' || name === '?' ? 'ok' : '');
      } else {
        say(
          "bad command or file name: '" + raw.trim() + "' — try help",
          'warn'
        );
      }
      closeConsole();
    };

    const onPromptClick = () => openConsole();
    const onOutClick = () => openConsole();
    const onInputKey = (event: KeyboardEvent) => {
      if (event.key === 'Enter') run(input.value);
      else if (event.key === 'Escape') closeConsole();
    };
    const onInputBlur = () => {
      if (!input.hidden && input.value === '') closeConsole();
    };
    const onDocKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);
      if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key === '?' || event.key === '/') {
        event.preventDefault();
        openConsole();
      }
    };

    promptBtn.addEventListener('click', onPromptClick);
    out.addEventListener('click', onOutClick);
    input.addEventListener('keydown', onInputKey);
    input.addEventListener('blur', onInputBlur);
    document.addEventListener('keydown', onDocKey);

    const footer = document.querySelector('footer');
    const footerInner = footer && footer.firstElementChild;
    let legend: HTMLElement | null = null;
    if (footerInner && !footerInner.querySelector('.term-legend')) {
      legend = el('p', 'term-legend');
      (
        [
          ['/', 'command line'],
          ['?', 'recent commands'],
          ['tab', 'next link'],
          ['enter', 'follow link'],
        ] as const
      ).forEach((pair, i) => {
        if (i) legend!.appendChild(el('span', 'term-legend__sep', '\u00a0·\u00a0'));
        const unit = el('span');
        unit.appendChild(el('kbd', undefined, pair[0]));
        unit.appendChild(document.createTextNode(' ' + pair[1]));
        legend!.appendChild(unit);
      });
      footerInner.appendChild(legend);
    }

    return () => {
      if (typeTimer) window.clearTimeout(typeTimer);
      window.clearInterval(clockInterval);
      promptBtn.removeEventListener('click', onPromptClick);
      out.removeEventListener('click', onOutClick);
      input.removeEventListener('keydown', onInputKey);
      input.removeEventListener('blur', onInputBlur);
      document.removeEventListener('keydown', onDocKey);
      strip.remove();
      ghost?.remove();
      legend?.remove();
      if (h1) {
        const caret = h1.querySelector('.term-caret');
        const type = h1.querySelector('.term-type');
        if (type && caret) {
          const label = h1.getAttribute('aria-label');
          if (label) {
            h1.textContent = label;
            h1.removeAttribute('aria-label');
          }
        }
      }
      if (bootHost) bootHost.replaceChildren();
    };
  }, [pathname]);

  return null;
}

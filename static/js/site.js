// Filter the map to one research thread. Everything is visible without JS.
const buttons = [...document.querySelectorAll('[data-filter]')];
const stops = document.querySelectorAll('[data-threads]');
const lines = document.querySelectorAll('[data-line]');

function show(thread) {
  for (const b of buttons) {
    const on = b.dataset.filter === thread;
    b.setAttribute('aria-pressed', on);
    b.classList.toggle('active', on);
  }
  for (const s of stops) {
    const off = Boolean(thread) && !s.dataset.threads.split(' ').includes(thread);
    s.classList.toggle('off', off);
  }
  for (const l of lines) l.classList.toggle('off', Boolean(thread) && l.dataset.line !== thread);
}

for (const b of buttons) {
  b.hidden = false;
  b.addEventListener('click', () => show(b.classList.contains('active') ? null : b.dataset.filter));
}

// Clipboard access only exists on https and localhost.
if (navigator.clipboard) {
  for (const b of document.querySelectorAll('[data-copy]')) {
    const label = b.textContent;
    b.hidden = false;
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.previousElementSibling.textContent);
        b.textContent = 'Copied';
      } catch {
        b.textContent = 'Copy failed, select the text instead';
      }
      setTimeout(() => { b.textContent = label; }, 2000);
    });
  }
}

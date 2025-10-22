/* ELTE Aggression Research Group - Base JS */
document.addEventListener('DOMContentLoaded', () => {
  // Mobile navigation toggle
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
    });
  }

  // Highlight active nav link based on current page
  try {
    const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    document.querySelectorAll('.nav a[href]').forEach((a) => {
      const href = (a.getAttribute('href') || '').split('#')[0].toLowerCase();
      const hrefFile = href.split('/').pop();
      if (!hrefFile) return;
      if (hrefFile === path || (path === 'index.html' && (href === '' || href === '/' || href === './' || href === 'index.html'))) {
        a.setAttribute('aria-current', 'page');
      }
    });
  } catch (e) {
    // no-op
  }

  // Smooth scroll for same-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Utility: simple event filter support (optional, used on events.html if present)
  const filterContainer = document.querySelector('[data-event-filters]');
  if (filterContainer) {
    const list = document.querySelector('.events-list');
    const tags = filterContainer.querySelectorAll('button[data-tag]');

    const apply = (tag) => {
      list.querySelectorAll('.event').forEach((ev) => {
        if (tag === 'all' || (ev.getAttribute('data-tags') || '').toLowerCase().split(',').map(s => s.trim()).includes(tag)) {
          ev.style.display = '';
        } else {
          ev.style.display = 'none';
        }
      });
    };

    // Initialize active state from aria-pressed="true" or default to first button
    const initial = Array.from(tags).find(b => (b.getAttribute('aria-pressed') || '').toLowerCase() === 'true') || tags[0];
    if (initial) {
      tags.forEach((b) => b.classList.remove('active'));
      initial.classList.add('active');
      tags.forEach((b) => b.setAttribute('aria-pressed', b === initial ? 'true' : 'false'));
      const initialTag = initial.getAttribute('data-tag') || 'all';
      apply(initialTag);
    }

    tags.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tag = btn.getAttribute('data-tag');
        tags.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        apply(tag);
      });
    });
  }
});

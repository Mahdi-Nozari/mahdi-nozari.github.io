document.documentElement.classList.add('js');

const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const applyTheme = theme => {
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
    themeToggle.setAttribute('aria-label', label);
    themeToggle.title = label;
  };
  applyTheme(document.documentElement.dataset.theme);
  themeToggle.hidden = false;
  themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}
  });
  window.addEventListener('storage', event => {
    if (event.key === 'portfolio-theme' || event.key === null) applyTheme(event.newValue);
  });
}

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');
if (toggle && nav) {
  toggle.hidden = false;
  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  matchMedia('(min-width: 961px)').addEventListener('change', closeMenu);
}

// Leave space for the sticky header when following section links or focusing content.
const header = document.querySelector('.site-header');
if (header && 'ResizeObserver' in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
  }).observe(header);
}

const projectIndex = document.querySelector('.project-index');
if (projectIndex) {
  const headings = [...document.querySelectorAll('.project-body h2')];
  if (headings.length >= 3) {
    const list = projectIndex.querySelector('ul');
    headings.forEach((heading, index) => {
      if (!heading.id) heading.id = 'project-section-' + (index + 1);
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.textContent;
      item.append(link);
      list.append(item);
    });
    projectIndex.hidden = false;
  }
}

// Real original-image links remain usable if the browser cannot open a dialog.
const viewer = document.querySelector('.image-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const images = [...document.querySelectorAll('.project-cover img, .project-body img, .portfolio-gallery img')]
    .filter(img => img.dataset.fullSrc && !img.closest('a'));
  const figures = [];
  const triggers = [];
  images.forEach(img => {
    const link = document.createElement('a');
    link.className = 'image-zoom';
    link.href = img.dataset.fullSrc;
    const label = img.closest('.portfolio-gallery figure')?.querySelector('figcaption')?.textContent.trim() || img.alt || 'Project figure';
    link.setAttribute('aria-label', 'Enlarge image: ' + label);
    link.setAttribute('aria-haspopup', 'dialog');
    link.title = 'Enlarge image';
    // Keep the existing article's image sizing and text wrap on its new link.
    for (const name of ['right', 'w-30', 'w-50']) {
      if (img.classList.contains(name)) {
        link.classList.add(name);
        img.classList.remove(name);
      }
    }
    img.before(link);
    link.append(img);
    let index = figures.findIndex(figure => figure.link.href === link.href);
    if (index === -1) {
      index = figures.length;
      figures.push({ link, img, label });
    }
    triggers.push({ link, index });
  });
  if (figures.length) document.querySelector('.cover-zoom-hint')?.removeAttribute('hidden');
  const stage = viewer.querySelector('.viewer-stage');
  const caption = viewer.querySelector('.viewer-caption');
  const previous = viewer.querySelector('.viewer-previous');
  const next = viewer.querySelector('.viewer-next');
  const close = viewer.querySelector('.viewer-close');
  const original = viewer.querySelector('.viewer-original');
  let active = 0;
  let opener;
  const showFigure = index => {
    active = (index + figures.length) % figures.length;
    const figure = figures[active];
    const full = document.createElement('img');
    full.alt = figure.img.alt || figure.label;
    full.decoding = 'async';
    stage.replaceChildren(full);
    stage.setAttribute('aria-busy', 'true');
    full.onload = () => { if (stage.contains(full)) stage.setAttribute('aria-busy', 'false'); };
    full.onerror = () => {
      if (!stage.contains(full)) return;
      stage.setAttribute('aria-busy', 'false');
      const message = document.createElement('p');
      message.textContent = 'This image could not load. Use Open original to view the file.';
      stage.replaceChildren(message);
    };
    full.src = figure.link.href;
    original.href = figure.link.href;
    caption.textContent = (active + 1) + ' / ' + figures.length + ' · ' + figure.label;
    previous.hidden = next.hidden = figures.length < 2;
  };
  triggers.forEach(({ link, index }) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      showFigure(index);
      viewer.showModal();
      document.body.classList.add('image-viewer-open');
      close.focus();
    });
  });
  close.addEventListener('click', () => viewer.close());
  previous.addEventListener('click', () => showFigure(active - 1));
  next.addEventListener('click', () => showFigure(active + 1));
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showFigure(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('image-viewer-open');
    stage.replaceChildren();
    opener?.focus({ preventScroll: true });
  });
}

const filters = document.querySelector('.project-filters');
if (filters) {
  filters.hidden = false;
  const cards = [...document.querySelectorAll('.project-collection .research-card')];
  const count = document.querySelector('.project-count');
  filters.addEventListener('click', event => {
    const button = event.target.closest('.filter-button');
    if (!button) return;
    filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    for (const card of cards) {
      card.hidden = button.dataset.filter !== 'All' && card.dataset.area !== button.dataset.filter;
      if (!card.hidden) visible++;
    }
    count.textContent = visible + (visible === 1 ? ' project' : ' projects');
  });
}

// Remove only the former portfolio worker and its own caches.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then(async registrations => {
    for (const registration of registrations) {
      const worker = registration.active || registration.waiting || registration.installing;
      if (!worker) continue;
      const url = new URL(worker.scriptURL);
      const root = new URL('./', document.querySelector('link[rel=stylesheet]').href).pathname.replace(/assets\/css\/$/, '');
      if (url.origin === location.origin && url.pathname === root + 'sw.min.js') {
        await registration.unregister();
        if ('caches' in window) {
          for (const name of await caches.keys()) {
            if (name.startsWith('chirpy-')) await caches.delete(name);
          }
        }
      }
    }
  }).catch(() => {});
}

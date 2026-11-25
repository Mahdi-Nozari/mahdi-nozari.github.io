document.documentElement.classList.add('js');

const themeToggle = document.querySelector('.theme-toggle');
if (themeToggle) {
  const applyTheme = theme => {
    const dark = theme !== 'light';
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
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
  });
  matchMedia('(min-width: 961px)').addEventListener('change', closeMenu);
}

// Leave space for the sticky header when following section links or focusing content.
const header = document.querySelector('.site-header');
if (header && 'ResizeObserver' in window) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--header-height', header.offsetHeight + 'px');
  }).observe(header);
}

// Pair figures with their own section copy; videos keep an independent full-width row.
// Moving existing nodes preserves image targets, heading IDs, embeds and source order.
const projectBody = document.querySelector('.project-body');
if (projectBody) {
  const nodes = [...projectBody.children];
  let section;
  let copy = [], media = [];
  const flushRow = () => {
    if (!copy.length && !media.length) return;
    const row = document.createElement('div');
    row.className = 'project-section-row' + (!media.length ? ' project-text-only' : !copy.length ? ' project-media-only' : '');
    if (copy.length) {
      const text = document.createElement('div');
      text.className = 'project-section-copy';
      text.append(...copy);
      row.append(text);
    }
    if (media.length) {
      const figures = document.createElement('div');
      figures.className = 'project-section-media';
      figures.append(...media);
      row.append(figures);
    }
    section.append(row);
    copy = []; media = [];
  };
  const beginSection = heading => {
    flushRow();
    section = document.createElement('section');
    section.className = 'project-section';
    if (heading) section.append(heading);
    projectBody.append(section);
  };
  beginSection();
  for (const node of nodes) {
    if (node.tagName === 'H2') { beginSection(node); continue; }
    if (node.classList.contains('robot-video-link')) { node.remove(); continue; }
    if (node.matches('iframe,video') || node.querySelector('iframe,video')) {
      flushRow();
      const videoRow = document.createElement('div');
      videoRow.className = 'project-section-video';
      videoRow.append(node);
      section.append(videoRow);
    } else if (node.tagName === 'P' && node.querySelector('img')) {
      // Markdown can put a floated image and prose in the same paragraph.
      for (const img of [...node.querySelectorAll('img')]) {
        const figure = document.createElement('figure');
        figure.append(img);
        media.push(figure);
      }
      if (node.textContent.trim()) copy.push(node);
      else node.remove();
    } else if (node.matches('img,figure,table') || node.querySelector('img')) {
      media.push(node);
    } else {
      copy.push(node);
    }
  }
  flushRow();
  for (const empty of projectBody.querySelectorAll('.project-section:empty')) empty.remove();
  projectBody.classList.add('project-body-paired');
}

// Real original-image links remain usable if the browser cannot open a dialog.
const viewer = document.querySelector('.image-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  const images = [...document.querySelectorAll('.project-cover img, .project-body img, .portfolio-gallery img, .team-image img')]
    .filter(img => img.dataset.fullSrc && !img.closest('a'));
  const figures = [];
  const triggers = [];
  images.forEach(img => {
    const link = document.createElement('a');
    link.className = 'image-zoom';
    link.href = img.dataset.fullSrc;
    const label = img.closest('.portfolio-gallery figure, .team-image')?.querySelector('figcaption')?.textContent.trim() || img.alt || 'Project figure';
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
  const zoomIn = viewer.querySelector('.viewer-zoom-in');
  const zoomOut = viewer.querySelector('.viewer-zoom-out');
  const fit = viewer.querySelector('.viewer-fit');
  const zoomLevel = viewer.querySelector('.viewer-zoom-level');
  let zoom = 1, panX = 0, panY = 0, fittedWidth = 0, fittedHeight = 0;
  const pointers = new Map();
  const loadedImage = () => {
    const img = stage.querySelector('img');
    return img?.naturalWidth ? img : null;
  };
  const renderZoom = () => {
    const img = loadedImage();
    const ready = !!img && viewer.open;
    zoomIn.disabled = !ready || zoom >= 8;
    zoomOut.disabled = !ready || zoom <= 1;
    fit.disabled = !ready || zoom <= 1;
    zoomLevel.value = Math.round(zoom * 100) + '%';
    stage.classList.toggle('is-zoomed', ready && zoom > 1);
    if (!ready) return;
    const padding = parseFloat(getComputedStyle(stage).paddingLeft) * 2;
    const width = Math.max(1, stage.clientWidth - padding);
    const height = Math.max(1, stage.clientHeight - padding);
    const ratio = Math.min(width / img.naturalWidth, height / img.naturalHeight);
    fittedWidth = img.naturalWidth * ratio;
    fittedHeight = img.naturalHeight * ratio;
    const limitX = Math.max(0, (fittedWidth * zoom - width) / 2);
    const limitY = Math.max(0, (fittedHeight * zoom - height) / 2);
    panX = Math.max(-limitX, Math.min(limitX, panX));
    panY = Math.max(-limitY, Math.min(limitY, panY));
    img.style.width = fittedWidth + 'px';
    img.style.height = fittedHeight + 'px';
    img.style.transform = `translate(-50%, -50%) translate(${panX}px, ${panY}px) scale(${zoom})`;
  };
  const setZoom = (value, point) => {
    if (!loadedImage()) return;
    const nextZoom = Math.max(1, Math.min(8, value));
    const rect = stage.getBoundingClientRect();
    const x = point ? point.x - rect.left - rect.width / 2 : 0;
    const y = point ? point.y - rect.top - rect.height / 2 : 0;
    const ratio = nextZoom / zoom;
    panX = x - (x - panX) * ratio;
    panY = y - (y - panY) * ratio;
    zoom = nextZoom;
    if (zoom === 1) panX = panY = 0;
    renderZoom();
  };
  zoomIn.addEventListener('click', () => setZoom(zoom * 1.5));
  zoomOut.addEventListener('click', () => setZoom(zoom / 1.5));
  fit.addEventListener('click', () => setZoom(1));
  stage.addEventListener('wheel', event => {
    if (!loadedImage()) return;
    event.preventDefault();
    setZoom(zoom * Math.exp(-event.deltaY * .002), { x: event.clientX, y: event.clientY });
  }, { passive: false });
  stage.addEventListener('dblclick', event => {
    event.preventDefault();
    setZoom(zoom > 1 ? 1 : 2.5, { x: event.clientX, y: event.clientY });
  });
  stage.addEventListener('pointerdown', event => {
    if (!loadedImage() || event.button !== 0) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    stage.setPointerCapture(event.pointerId);
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', event => {
    if (!pointers.has(event.pointerId)) return;
    const before = [...pointers.values()];
    const old = pointers.get(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const after = [...pointers.values()];
    if (before.length === 2) {
      const distance = points => Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y);
      const middle = points => ({ x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 });
      const oldMiddle = middle(before), newMiddle = middle(after);
      if (distance(before) > 0) setZoom(zoom * distance(after) / distance(before), oldMiddle);
      panX += newMiddle.x - oldMiddle.x;
      panY += newMiddle.y - oldMiddle.y;
    } else if (before.length === 1 && zoom > 1) {
      panX += event.clientX - old.x;
      panY += event.clientY - old.y;
    }
    renderZoom();
  });
  const releasePointer = event => {
    pointers.delete(event.pointerId);
    if (!pointers.size) stage.classList.remove('is-dragging');
  };
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) stage.addEventListener(type, releasePointer);
  if ('ResizeObserver' in window) new ResizeObserver(renderZoom).observe(stage);
  let active = 0;
  let opener;
  const showFigure = index => {
    zoom = 1; panX = panY = 0; pointers.clear();
    stage.classList.remove('is-dragging');
    active = (index + figures.length) % figures.length;
    const figure = figures[active];
    const full = document.createElement('img');
    full.alt = figure.img.alt || figure.label;
    full.decoding = 'async';
    full.draggable = false;
    stage.replaceChildren(full);
    stage.setAttribute('aria-busy', 'true');
    full.onload = () => { if (stage.contains(full)) { stage.setAttribute('aria-busy', 'false'); renderZoom(); } };
    full.onerror = () => {
      if (!stage.contains(full)) return;
      stage.setAttribute('aria-busy', 'false');
      const message = document.createElement('p');
      message.textContent = 'This image could not load. Try another image or close the viewer and try again.';
      stage.replaceChildren(message);
      renderZoom();
    };
    full.src = figure.link.href;
    renderZoom();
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
      renderZoom();
      document.body.classList.add('image-viewer-open');
      close.focus();
    });
  });
  close.addEventListener('click', () => viewer.close());
  previous.addEventListener('click', () => showFigure(active - 1));
  next.addEventListener('click', () => showFigure(active + 1));
  viewer.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (['+', '=', '-', '0'].includes(event.key)) {
      event.preventDefault();
      setZoom(event.key === '0' ? 1 : zoom * (event.key === '-' ? 1 / 1.5 : 1.5));
      return;
    }
    if (zoom > 1 && event.key.startsWith('Arrow')) {
      event.preventDefault();
      if (event.key === 'ArrowLeft') panX += 40;
      if (event.key === 'ArrowRight') panX -= 40;
      if (event.key === 'ArrowUp') panY += 40;
      if (event.key === 'ArrowDown') panY -= 40;
      renderZoom();
      return;
    }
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
    pointers.clear();
    stage.classList.remove('is-dragging', 'is-zoomed');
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

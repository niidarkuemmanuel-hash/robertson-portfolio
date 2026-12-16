/* Small, dependency-free interactions for the portfolio. */
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  const closeMenu = () => {
    if (!menuButton || !menu) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      menu.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('menu-open', !isOpen);
    });
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 700) closeMenu(); });
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const filterStatus = document.getElementById('filter-status');
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      projectCards.forEach(card => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });
      if (filterStatus) filterStatus.textContent = `${[...projectCards].filter(card => !card.hidden).length} projects shown`;
    });
  });

  const dialog = document.getElementById('lightbox');
  const dialogImage = dialog?.querySelector('img');
  const dialogTitle = dialog?.querySelector('.lightbox-caption strong');
  const dialogDescription = dialog?.querySelector('.lightbox-caption span');
  const closeButton = dialog?.querySelector('.lightbox-close');

  document.querySelectorAll('[data-lightbox]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      if (!dialog || !dialogImage) return;
      dialogImage.src = trigger.dataset.lightbox;
      dialogImage.alt = trigger.querySelector('img')?.alt || trigger.dataset.title || 'Portfolio project';
      if (dialogTitle) dialogTitle.textContent = trigger.dataset.title || '';
      if (dialogDescription) dialogDescription.textContent = trigger.dataset.description || '';
      dialog.showModal();
    });
  });
  closeButton?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog?.addEventListener('close', () => { if (dialogImage) dialogImage.removeAttribute('src'); });

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
// Mark the current section without adding a dependency.
(() => {
  const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  let queued = false;
  function update() {
    queued = false;
    const current = sections.filter(section => section.getBoundingClientRect().top <= 150).pop();
    links.forEach(link => {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, {passive:true});
  update();
})();

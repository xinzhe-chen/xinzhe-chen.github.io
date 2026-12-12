/* Native links and disclosures stay usable if this script is unavailable. */
(function () {
  const root = document.documentElement;
  const navigation = document.querySelector('.site-nav');
  const menu = navigation.querySelector('.site-nav__links');
  const menuButton = navigation.querySelector('.site-nav__toggle');
  const themeButton = navigation.querySelector('.site-nav__theme');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');

  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (_) { return null; }
  }

  function setTheme(dark) {
    if (dark) root.dataset.theme = 'dark';
    else root.removeAttribute('data-theme');
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    document.querySelector('meta[name="theme-color"]').content =
      getComputedStyle(root).getPropertyValue('--paper').trim();
  }

  function followPreference() {
    const theme = savedTheme();
    setTheme(theme === 'dark' || (theme !== 'light' && systemTheme.matches));
  }
  followPreference();
  themeButton.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (_) { /* Session only. */ }
    setTheme(dark);
  });
  systemTheme.addEventListener('change', followPreference);
  window.addEventListener('storage', event => {
    if (event.key === 'theme' || !event.key) followPreference();
  });

  function setMenu(open) {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  }

  menuButton.addEventListener('click', event => {
    const open = !menu.classList.contains('is-open');
    setMenu(open);
    if (open && event.detail === 0) menu.querySelector('a').focus();
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  for (const name of ['click', 'focusin']) {
    document.addEventListener(name, event => {
      if (!navigation.contains(event.target) && menu.classList.contains('is-open')) setMenu(false);
    });
  }

  // The button can disappear on rotation or a text-size change.
  function resetDesktopMenu() {
    if (menu.classList.contains('is-open') && !menuButton.offsetWidth) setMenu(false);
  }
  if ('ResizeObserver' in window) {
    new ResizeObserver(resetDesktopMenu).observe(menuButton);
  } else {
    window.addEventListener('resize', resetDesktopMenu);
  }

  const copy = document.querySelector('.copy-email');
  if (copy) {
    const status = document.querySelector('.contact-status');
    let clearStatus;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      clearTimeout(clearStatus);
      status.textContent = '';
      try {
        await navigator.clipboard.writeText(copy.dataset.email);
        status.textContent = 'Email copied';
      } catch (_) {
        // On restricted browsers, expose a selectable address even on small screens.
        status.textContent = copy.dataset.email;
        const range = document.createRange();
        range.selectNodeContents(status);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      clearStatus = setTimeout(() => { status.textContent = ''; }, 4000);
    });
  }

  // Leave fragment scrolling, keyboard focus and history to the browser.
  const sections = Array.from(menu.querySelectorAll('a[href*="#"]'), link => ({
    link,
    target: document.getElementById(link.hash.slice(1))
  })).filter(item => item.target);
  if (!sections.length) return;

  const papers = Array.from(document.querySelectorAll('.paper-details'));
  const togglePapers = document.querySelector('.toggle-papers');
  const allOpen = () => papers.every(paper => paper.open);
  function updatePaperToggle() {
    const expanded = allOpen();
    const action = expanded ? 'Collapse all' : 'Expand all';
    togglePapers.classList.toggle('all-open', expanded);
    togglePapers.querySelector('span').textContent = action;
    togglePapers.title = action + ' summaries';
    togglePapers.setAttribute('aria-label', togglePapers.title);
  }
  if (togglePapers && papers.length > 1) {
    togglePapers.hidden = false;
    togglePapers.addEventListener('click', () => {
      const open = !allOpen();
      papers.forEach(paper => { paper.open = open; });
    });
    papers.forEach(paper => paper.addEventListener('toggle', updatePaperToggle));
    updatePaperToggle();
  }

  // Native fragments work without JavaScript. Also open a shared summary on arrival.
  function showLinkedPaper() {
    const target = document.getElementById(location.hash.slice(1));
    const paper = target?.closest('.paper')?.querySelector('.paper-details');
    if (paper) paper.open = true;
  }
  showLinkedPaper();
  window.addEventListener('hashchange', showLinkedPaper);

  function enablePaperLink(link) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = link.className;
    button.setAttribute('aria-describedby', link.getAttribute('aria-describedby'));
    const label = document.createElement('span');
    label.textContent = 'Copy link';
    button.append(link.querySelector('svg').cloneNode(true), label);
    const status = link.parentNode.querySelector('.link-status');
    link.replaceWith(button);
    let reset;
    button.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(link.href);
        label.textContent = status.textContent = 'Link copied';
        reset = setTimeout(() => {
          label.textContent = 'Copy link';
          status.textContent = '';
        }, 2400);
      } catch (_) {
        // Restore the actual link if clipboard access is blocked.
        button.replaceWith(link);
        status.textContent = 'Use the permalink to share this paper.';
        link.focus({ preventScroll: true });
      }
    });
  }
  if (navigator.clipboard?.writeText) {
    document.querySelectorAll('.paper-link').forEach(enablePaperLink);
  }

  let current;
  let queued = false;
  function updateNavigation() {
    queued = false;
    const threshold = navigation.getBoundingClientRect().bottom + 54;
    let active = sections[0];
    for (const item of sections) {
      if (item.target.getBoundingClientRect().top <= threshold) active = item;
    }
    // Several final sections can share the last scroll position on a tall screen.
    if (scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 2) {
      const requested = document.getElementById(location.hash.slice(1));
      active = sections.find(item => item.target.contains(requested) &&
        item.target.getBoundingClientRect().top >= threshold - 60) || sections[sections.length - 1];
    }
    if (current === active) return;
    if (current) current.link.removeAttribute('aria-current');
    current = active;
    current.link.setAttribute('aria-current', 'location');
  }

  function scheduleUpdate() {
    if (!queued) requestAnimationFrame(updateNavigation);
    queued = true;
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  if ('ResizeObserver' in window) {
    new ResizeObserver(scheduleUpdate).observe(document.querySelector('main'));
  }
  updateNavigation();
})();

// The links and section anchors also work when JavaScript is unavailable.
const root = document.documentElement;
try {
  root.dataset.theme = localStorage.getItem('profile-theme') === 'dark' ? 'dark' : 'light';
} catch {
  root.dataset.theme = 'light';
}

document.addEventListener('DOMContentLoaded', () => {
  // Keep the photo out of native save menus without blocking page gestures.
  const frame = document.querySelector('.portrait-frame');
  if (frame && frame.querySelector('.portrait-photo')) {
    for (const type of ['contextmenu', 'dragstart']) {
      frame.addEventListener(type, event => event.preventDefault());
    }
  }

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const themeSwitch = document.querySelector('.theme-switch');
  const menuSwitch = document.querySelector('.menu-switch');
  const navigation = document.querySelector('.main-nav');
  const header = document.querySelector('.site-header');
  const compact = window.matchMedia('(max-width: 1000px)');

  function setTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    themeSwitch.setAttribute('aria-pressed', String(dark));
    document.querySelector('meta[name="theme-color"]').content = dark ? '#101d2b' : '#fbfaf7';
  }

  setTheme(root.dataset.theme === 'dark');
  themeSwitch.hidden = false;
  themeSwitch.addEventListener('click', () => {
    setTheme(root.dataset.theme !== 'dark');
    try {
      localStorage.setItem('profile-theme', root.dataset.theme);
    } catch {
      // Keep the in-page selection.
    }
  });

  function toggleMenu(open) {
    menuSwitch.setAttribute('aria-expanded', String(open));
    navigation.hidden = compact.matches && !open;
    menuSwitch.hidden = !compact.matches;
  }

  toggleMenu(false);
  compact.addEventListener('change', () => toggleMenu(false));
  menuSwitch.addEventListener('click', () => {
    toggleMenu(navigation.hidden);
    if (!navigation.hidden) navigation.querySelector('a').focus({ preventScroll: true });
  });
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) toggleMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && compact.matches && !navigation.hidden) {
      toggleMenu(false);
      menuSwitch.focus();
    }
  });
  for (const type of ['focusin', 'click']) {
    document.addEventListener(type, (event) => {
      if (!navigation.hidden && compact.matches && !header.contains(event.target)) toggleMenu(false);
    });
  }

  function play(art) {
    if (reduceMotion.matches || art.classList.contains('playing')) return;
    art.classList.add('playing');
    setTimeout(() => art.classList.remove('playing'), 1700);
  }
  const reveal = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < 0.5) continue;
      reveal.unobserve(target);
      play(target);
    }
  }, { threshold: 0.5 }) : null;
  for (const card of document.querySelectorAll('.research-item')) {
    const art = card.querySelector('.illustration');
    reveal?.observe(art);
    card.addEventListener('pointerenter', () => play(art));
    const summary = card.querySelector('summary');
    summary?.addEventListener('focus', () => play(art));
    summary?.addEventListener('click', () => play(art));
  }

  const network = document.querySelector('.network-map');
  if (network) {
    if (!reduceMotion.matches && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.intersectionRatio < .25) return;
        observer.disconnect();
        network.classList.add('revealed');
      }, { threshold: .25 });
      observer.observe(network);
    }
    const world = network.querySelector('.network-world');
    const label = world.querySelector('.network-label');
    function clearCountry() {
      label.hidden = true;
      network.querySelectorAll('.highlight').forEach(el => el.classList.remove('highlight'));
    }
    function showCountry(event) {
      clearCountry();
      const island = event.target.dataset.island;
      const code = island ? 'VN' : event.target.dataset.country;
      if (!code) return;
      const area = world.querySelector('path[data-country="' + code + '"]');
      const name = network.querySelector('button[data-country="' + code + '"]');
      area.classList.add('highlight');
      name.classList.add('highlight');
      if (event.target !== area && code !== 'VN') return;
      label.textContent = island || name.getAttribute('aria-label') || name.textContent;
      label.hidden = false;
      const bounds = world.getBoundingClientRect();
      const anchor = code === 'VN' ? world.querySelector('.vn-islands').getBoundingClientRect() : null;
      const x = anchor ? anchor.left + anchor.width / 2 : event.clientX;
      const y = anchor ? anchor.top : event.clientY;
      const half = label.offsetWidth / 2;
      label.style.left = Math.max(half, Math.min(bounds.width - half, x - bounds.left)) + 'px';
      label.style.top = (y - bounds.top - 10) + 'px';
    }
    network.addEventListener('pointerover', showCountry);
    network.addEventListener('click', showCountry);
    network.addEventListener('focusin', showCountry);
    network.addEventListener('focusout', clearCountry);
    network.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') clearCountry();
    });
    document.addEventListener('pointerdown', event => {
      if (!network.contains(event.target)) clearCountry();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') clearCountry();
    });
  }

  const journey = document.querySelector('.journey-map');
  if (journey && !reduceMotion.matches && 'IntersectionObserver' in window) {
    // Let Hanoi enter the viewport before starting the first leg.
    const watchMap = new IntersectionObserver(([entry]) => {
      const shortViewport = entry.boundingClientRect.height * 0.8 > innerHeight - header.offsetHeight;
      if (entry.intersectionRatio < (shortViewport ? 0.5 : 0.8)) return;
      watchMap.disconnect();
      if (!reduceMotion.matches) journey.classList.add('tracing');
    }, { threshold: [0.5, 0.8] });
    journey.classList.add('ready');
    watchMap.observe(journey);
  }

  const navLinks = [...navigation.querySelectorAll('a')];
  const languages = document.querySelector('.language-switch');
  const shared = languages.dataset.sectionIds.split(' ');
  const destinations = [...document.querySelectorAll('main section[id]')].filter(s => shared.includes(s.id));
  const anchors = [...destinations, ...document.querySelectorAll('.research-tool[id], .project[id], #journey, #education, .background-item[id], .publication-list li[id], .application-list li[id]')];
  const languageLinks = [...languages.querySelectorAll('a')].map(link => ({
    link, path: link.getAttribute('href')
  }));

  let current;
  function showSection(id) {
    if (id === current) return;
    current = id;
    const section = document.getElementById(id)?.closest('section')?.id || id;
    const active = section === 'presentations' ? 'publications' : section;
    for (const link of navLinks) {
      if (link.hash === '#' + active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    for (const { link, path } of languageLinks) {
      link.setAttribute('href', path + (id === 'top' ? '' : '#' + id));
    }
  }

  function trackPosition() {
    const headerHeight = header.offsetHeight;
    const marker = headerHeight + Math.min(innerHeight * 0.3, 240);
    const section = destinations.filter(s => s.getBoundingClientRect().top <= marker).pop();
    const atBottom = Math.ceil(scrollY + innerHeight) >= root.scrollHeight - 1;
    const last = destinations[destinations.length - 1];
    let active = atBottom && last ? last.id : section?.id || 'top';
    const target = anchors.find(s => '#' + s.id === location.hash);
    if (target) {
      // When the header regains focus, keep a visible deep link across languages.
      const top = target.getBoundingClientRect().top;
      const limit = target.matches('section') ? headerHeight + innerHeight / 2 + 1 : innerHeight - 48;
      if (top >= headerHeight - 12 && top <= limit) {
        active = target.id;
      }
    }
    if (scrollY <= 1) active = 'top';
    showSection(active);
  }

  const initial = location.hash.slice(1);
  showSection(anchors.some(s => s.id === initial) ? initial : 'top');
  window.addEventListener('scroll', trackPosition, { passive: true });
  window.addEventListener('resize', trackPosition);
  window.addEventListener('hashchange', trackPosition);
  window.addEventListener('pageshow', trackPosition);
});

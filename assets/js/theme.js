(() => {
  const root = document.documentElement;
  const byId = id => document.getElementById(id);
  const toggle = byId('theme-toggle');
  const smaller = byId('smaller');
  const larger = byId('larger');
  const line = document.querySelector('.reading-line');
  const saved = LabStorage.get('fontSize', 19);
  let size = Number.isInteger(saved) ? Math.min(25, Math.max(16, saved)) : 19;

  function progress() {
    const range = root.scrollHeight - root.clientHeight;
    const ratio = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    line.style.transform = 'scaleX(' + ratio + ')';
  }

  function changeSize(delta) {
    size = Math.max(16, Math.min(25, size + delta));
    root.style.setProperty('--reading-size', size / 16 + 'rem');
    byId('size').textContent = size + ' px';
    smaller.disabled = size === 16;
    larger.disabled = size === 25;
    if (delta) LabStorage.set('fontSize', size);
    requestAnimationFrame(progress);
  }

  function applyTheme(theme) {
    const dark = theme === 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.title = dark ? 'Pakai tema terang' : 'Pakai tema gelap';
  }

  applyTheme(LabStorage.get('theme', 'light'));
  toggle.onclick = () => {
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
    LabStorage.set('theme', root.dataset.theme);
  };
  smaller.onclick = () => changeSize(-1);
  larger.onclick = () => changeSize(1);
  changeSize(0);
  window.addEventListener('scroll', progress, { passive: true });
  window.addEventListener('resize', progress);
  if (window.ResizeObserver) new ResizeObserver(progress).observe(document.body);
})();

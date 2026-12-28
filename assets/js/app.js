function setupSkd(page) {
  const ids = new Set(LabProgress.all());
  const days = Array.from({length: 36}, (_, i) => String(i + 1).padStart(2, '0'));
  const remaining = days.filter(day => !ids.has('skd-' + day));
  const completed = days.length - remaining.length;
  const status = page.querySelector('[data-skd]');
  if (status) {
    status.querySelector('progress').value = completed;
    status.querySelector('span').textContent = completed + ' dari 36 hari selesai';
    const link = status.querySelector('a');
    link.href = '#/courses/skd/' + (remaining.length ? 'modules/' + remaining[0] : 'roadmap');
    link.textContent = remaining.length
      ? (completed ? 'Lanjut ke hari ' : 'Mulai hari ') + Number(remaining[0]) + ' →'
      : 'Tinjau silabus →';
  }

  const nav = document.querySelector('.sidebar-nav');
  const course = nav?.querySelector('a[href*="/courses/skd/roadmap"]')?.closest('li');
  const phases = course?.querySelector(':scope > ul:not(.app-sub-sidebar)');
  if (!phases) return;
  const current = location.hash.match(/skd\/(?:modules|pembahasan)\/(\d{2})/);
  const selected = current?.[1] || remaining[0] || '01';
  for (const item of phases.children) {
    const list = item.querySelector(':scope > ul');
    const label = item.querySelector('strong');
    if (!list || !label) continue;
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'skd-phase';
    toggle.textContent = label.textContent;
    label.replaceWith(toggle);
    function expand(open) {
      list.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
    }
    expand(!!list.querySelector('a[href*="/modules/' + selected + '"]'));
    toggle.onclick = () => expand(list.hidden);
  }
  for (const link of phases.querySelectorAll('a[href*="/modules/"]')) {
    const day = link.getAttribute('href').match(/modules\/(\d{2})/)?.[1];
    link.classList.toggle('skd-done', ids.has('skd-' + day));
  }
}

window.$docsify = {
  name: '',
  auto2top: true,
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  relativePath: true,
  subMaxLevel: 2,
  search: { namespace: 'learning-lab-skd-1', paths: 'auto', placeholder: 'Cari materi…', noData: 'Materi tidak ditemukan' },
  plugins: [function (hook) {
    hook.doneEach(function () {
      const page = document.querySelector('.markdown-section');
      if (!page) return;
      setupSkd(page);
      const meta = page.querySelector('h1 + p');
      if (meta && meta.querySelector('strong:only-child') && meta.textContent.includes('Bacaan')) {
        meta.classList.add('lesson-meta');
      }
      const title = page.querySelector('h1 .anchor span') || page.querySelector('h1');
      const match = title?.textContent.match(/^(\d{2}) · (.+)$/);
      if (match && page.querySelector('[data-complete]')) {
        const label = document.createElement('div');
        label.className = 'module-label';
        label.textContent = 'Modul ' + match[1];
        page.querySelector('h1').before(label);
        const node = title.firstChild;
        if (node?.nodeType === 3) node.textContent = node.textContent.replace(/^\d{2} · /, '');
      }
      window.dispatchEvent(new Event('resize'));
      const progress = page.querySelector('[data-progress]');
      if (progress) progress.textContent = LabProgress.all().length + ' modul selesai';
      page.querySelectorAll('[data-complete]').forEach(button => {
        const id = button.dataset.complete;
        function done() {
          button.textContent = 'Modul selesai ✓';
          button.disabled = true;
        }
        if (LabProgress.all().includes(id)) done();
        button.onclick = () => {
          if (LabProgress.mark(id)) { done(); setupSkd(page); }
          else button.textContent = 'Gagal menyimpan. Coba lagi';
        };
      });
    });
  }]
};

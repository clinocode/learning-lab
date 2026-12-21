function setupCourseMenu() {
  const nav = document.querySelector('.sidebar-nav');
  const roadmap = nav?.querySelector('a[href*="/courses/javascript/roadmap"]');
  const group = roadmap?.closest('li');
  if (!group) return;

  const items = Array.from(nav.querySelectorAll('a[href*="/courses/javascript/modules/"]'))
    .filter(link => !link.closest('.app-sub-sidebar'));
  if (!items.length) return;

  // Group by destination even when the Markdown renderer flattens nested lists.
  let list = items[0].closest('ul');
  if (!list || list === group.parentElement) {
    list = document.createElement('ul');
    group.append(list);
  }
  for (const link of items) {
    const row = link.closest('li');
    if (row.parentElement !== list) list.append(row);
    const parts = link.textContent.match(/^(?:Modul )?(\d{2}) · (.+)$/);
    if (parts && !link.querySelector('.module-number')) {
      const number = document.createElement('span');
      number.className = 'module-number';
      number.textContent = parts[1] + ' ';
      link.setAttribute('aria-label', 'Modul ' + parts[1] + ' · ' + parts[2]);
      link.replaceChildren(number, parts[2]);
    }
  }
  group.classList.add('course-group');
  list.id = 'javascript-modules';
  let toggle = group.querySelector('.course-toggle');
  if (!toggle) {
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'course-toggle';
    toggle.setAttribute('aria-controls', list.id);
    roadmap.after(toggle);
  }

  function expand(open) {
    list.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.title = (open ? 'Tutup' : 'Buka') + ' daftar modul JavaScript';
    toggle.setAttribute('aria-label', toggle.title);
  }
  expand(location.hash.includes('/courses/javascript/'));
  toggle.onclick = event => {
    event.stopPropagation();
    expand(list.hidden);
  };
}

window.$docsify = {
  name: '',
  auto2top: true,
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  relativePath: true,
  subMaxLevel: 2,
  search: { paths: 'auto', placeholder: 'Cari materi…', noData: 'Materi tidak ditemukan' },
  plugins: [function (hook) {
    hook.doneEach(function () {
      setupCourseMenu();
      const page = document.querySelector('.markdown-section');
      if (!page) return;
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
          if (LabProgress.mark(id)) done();
          else button.textContent = 'Gagal menyimpan. Coba lagi';
        };
      });
    });
  }]
};

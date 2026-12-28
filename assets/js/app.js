window.$docsify = {
  name: '',
  auto2top: true,
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  relativePath: true,
  subMaxLevel: 2,
  search: { namespace: 'learning-lab-v2', paths: 'auto', placeholder: 'Cari materi…', noData: 'Materi tidak ditemukan' },
  plugins: [function (hook) {
    hook.doneEach(function () {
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

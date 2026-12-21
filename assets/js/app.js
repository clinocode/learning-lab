window.$docsify = {
  name: 'Learning Lab',
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  relativePath: true,
  subMaxLevel: 2,
  search: 'auto',
  plugins: [function (hook) {
    hook.doneEach(function () {
      const page = document.querySelector('.markdown-section');
      if (!page) return;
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

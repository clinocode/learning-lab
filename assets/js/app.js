window.$docsify = {
  name: 'Learning Lab',
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  relativePath: true,
  subMaxLevel: 2,
  search: 'auto',
  plugins: [function (hook, vm) {
    hook.doneEach(function () {
      const page = document.querySelector('.markdown-section');
      if (!page) return;
      if (/^\/courses\/javascript\/(modules|assessments)\/01-/.test(vm.route.path)) {
        page.querySelectorAll('pre[data-lang="js"], pre[data-lang="javascript"], pre.lang-js, pre.lang-javascript').forEach((block, i) => {
          const panel = document.createElement('div');
          panel.className = 'lab-panel';
          panel.dataset.playground = '';
          panel.innerHTML = '<textarea spellcheck="false"></textarea><button type="button">Jalankan</button> <button type="button">Reset kode</button><pre class="lab-output" aria-live="polite"></pre>';
          const editor = panel.querySelector('textarea');
          const source = block.textContent.trimEnd();
          editor.setAttribute('aria-label', 'Contoh JavaScript ' + (i + 1));
          editor.rows = source.split('\n').length + 1;
          editor.value = source;
          panel.querySelectorAll('button')[1].onclick = () => {
            editor.value = source;
            panel.querySelector('pre').textContent = '';
          };
          block.replaceWith(panel);
        });
      }
      page.querySelectorAll('[data-playground]').forEach(el => LabPlayground.mount(el));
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

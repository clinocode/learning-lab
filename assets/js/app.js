const chessLevels = [[1,"Dasar catur"],[9,"Membaca papan"],[14,"Pola taktik"],[20,"Pola skakmat"],[25,"Pembukaan"],[30,"Kalkulasi"],[35,"Strategi posisi"],[40,"Permainan akhir"],[45,"Catur lanjutan"],[48,"Catur kompetitif"]]
function setupChessMenu() {
  const nav = document.querySelector('.sidebar-nav')
  const roadmap = nav?.querySelector('a[href*="/courses/chess/roadmap"]')
  const group = roadmap?.closest('li')
  if (!group) return
  const links = [...nav.querySelectorAll('a[href*="/courses/chess/modules/"]')]
    .filter(a=>!a.closest('.app-sub-sidebar'))
  if (!links.length) return
  const active = location.hash.includes('/courses/chess/')
  const number = Number(location.hash.match(/chess\/modules\/(\d+)/)?.[1]||1)
  let list=group.querySelector('#chess-modules')
  if (list) return
  list=document.createElement('ul')
  list.id='chess-modules'
  group.classList.add('course-group')
  function disclosure(parent,child,label,opened,level=false) {
    const btn=document.createElement('button')
    btn.className=level?'ch-level':'course-toggle'
    if (level) btn.textContent=label
    function toggle(open) {
      child.hidden=!open
      btn.setAttribute('aria-expanded',String(open))
      btn.setAttribute('aria-label',(open?'Tutup ':'Buka ')+label)
    }
    btn.setAttribute('aria-controls',child.id)
    btn.onclick=e=>{e.stopPropagation();toggle(child.hidden)}
    parent.append(btn,child)
    toggle(opened)
  }
  disclosure(group,list,'daftar modul Chess',active)
  const oldLists=new Set(links.map(a=>a.closest('ul')))
  chessLevels.forEach(([first,label],index)=>{
    const limit=chessLevels[index+1]?.[0]||51
    const row=document.createElement('li'), modules=document.createElement('ul')
    modules.id='chess-level-'+(index+1)
    disclosure(row,modules,(index+1)+' · '+label,number>=first && number<limit,true)
    for (const a of links) {
      const n=Number(a.getAttribute('href').match(/modules\/(\d+)/)?.[1])
      if (n>=first && n<limit) {
        a.textContent=a.textContent.replace(/^Modul /,'')
        modules.append(a.closest('li'))
      }
    }
    list.append(row)
  })
  oldLists.forEach(ul=>{if (ul && !ul.children.length) ul.remove()})
}

function setupLearning(page) {
  setupChessMenu()
  const root=page.querySelector('[data-chess]')
  if (root) import('./chess.js?v=1').then(module=>{
    if(root.isConnected && !root.children.length) module.mountLesson(root)
  }).catch(()=>{root.textContent='Papan gagal dimuat. Muat ulang halaman atau baca pembahasan di bawah.'})
  for(const meter of page.querySelectorAll('[data-course-progress]')) {
    const ids=new Set(LabProgress.all())
    const course=meter.dataset.courseProgress
    const start=Number(meter.dataset.start||1)
    let count=0
    for(let i=start;i<start+meter.max;i++)
      if(ids.has(course+'-'+String(i).padStart(2,'0'))) count++
    meter.value=count
    meter.nextElementSibling.textContent=count+' dari '+meter.max+' modul selesai'
  }
}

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
      setupLearning(page);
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

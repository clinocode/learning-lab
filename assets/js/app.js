const lengths = {skd:36, skb:18, pusat:6, admin:5, ritme:3};
function setupSkd(page) {
  const ids = new Set(LabProgress.all());
  const days = key => Array.from({length:lengths[key]}, (_,i)=>String(i+1).padStart(2,'0'));
  const pending = key => days(key).filter(day=>!ids.has(key+'-'+day));
  for (const status of page.querySelectorAll('[data-skd],[data-course]')) {
    const key=status.dataset.course || 'skd', remaining=pending(key);
    const completed=lengths[key]-remaining.length, link=status.querySelector('a');
    const label=key==='skd'?'hari':'modul';
    status.querySelector('progress').value=completed;
    status.querySelector('span').textContent=completed+' dari '+lengths[key]+' '+label+' selesai';
    link.href='#/courses/'+key+'/'+(remaining.length?'modules/'+remaining[0]:'roadmap');
    link.textContent=remaining.length?(completed?'Lanjut ke ':'Mulai ')+label+' '+Number(remaining[0])+' →':'Tinjau silabus →';
  }
  const history=page.querySelector('[data-history]');
  if(history){
    const items=LabStorage.get('cpns.history.v1',[]);
    if(items.length)history.replaceChildren();
    for(const item of items.slice(0,20)){
      const row=document.createElement('p');
      const scores=Object.entries(item.parts).map(([key,x])=>key+' '+x.value+'/'+x.max).join(' · ');
      row.textContent=item.date+' · '+item.label+' — '+item.total+'/'+item.max+(Object.keys(item.parts).length>1?' ('+scores+')':'');
      history.append(row);
    }
  }
  const nav=document.querySelector('.sidebar-nav');
  if(!nav)return;
  const current=location.hash.match(/courses\/(\w+)\/(?:modules|pembahasan)\/(\d{2})/);
  for(const key of Object.keys(lengths)){
    const link=nav.querySelector('a[href*="/courses/'+key+'/roadmap"]');
    const course=link?.closest('li');
    const phases=course?.querySelector(':scope > ul:not(.app-sub-sidebar)');
    if(!phases)continue;
    const active=location.hash.includes('/courses/'+key+'/');
    const selected=current?.[1]===key?current[2]:pending(key)[0]||'01';
    function bind(btn,list,open){
      function expand(v){list.hidden=!v;btn.setAttribute('aria-expanded',String(v))}
      expand(open);
      btn.onclick=e=>{e.stopPropagation();expand(list.hidden)};
    }
    if(!course.querySelector(':scope > .course-open')){
      course.classList.add('course-parent');
      const toggle=document.createElement('button');
      toggle.type='button';toggle.className='course-open';
      toggle.setAttribute('aria-label','Modul '+link.textContent);
      link.after(toggle);bind(toggle,phases,active);
    }
    for(const item of phases.children){
      const list=item.querySelector(':scope > ul'),label=item.querySelector('strong');
      if(!label||!list)continue;
      const toggle=document.createElement('button');
      toggle.type='button';toggle.className='skd-phase';toggle.textContent=label.textContent;
      label.replaceWith(toggle);
      bind(toggle,list,!!list.querySelector('a[href*="/modules/'+selected+'"]'));
    }
    for(const a of phases.querySelectorAll('a[href*="/modules/"]')){
      const number=a.getAttribute('href').match(/modules\/(\d{2})/)?.[1];
      a.classList.toggle('skd-done',ids.has(key+'-'+number));
    }
  }
}

window.$docsify = {
  name: '',
  auto2top: true,
  loadSidebar: true,
  alias: { '/.*/_sidebar.md': '/_sidebar.md' },
  relativePath: true,
  subMaxLevel: 0,
  search: { namespace: 'learning-lab-cpns-26', paths: 'auto', placeholder: 'Cari materi…', noData: 'Materi tidak ditemukan' },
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

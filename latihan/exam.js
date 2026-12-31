const $=id=>document.getElementById(id), screenBox=$('screen');
const params=new URLSearchParams(location.search), key='cpns.active.v1', hist='cpns.history.v1';
const modes={TWK:'TWK · Wawasan kebangsaan',TIU:'TIU · Intelegensia umum',TKP:'TKP · Karakteristik pribadi',SKB:'SKB · Pranata Komputer',mix:'Campuran · 20 soal',short:'Campuran · 44 soal',half:'Campuran · 55 soal',CAT:'Simulasi lengkap · 110 soal'};
if(typeof tantangan!=='undefined')modes.tantangan='Tantangan 02 · 55 soal lanjutan';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let session=LabStorage.get(key,null),timer,stored=true;
const labels='ABCDE';
if(window.matchMedia?.('(prefers-color-scheme: dark)').matches)document.documentElement.dataset.theme='dark';
const btn=(text,action,cls='',attr='')=>'<button type="button" class="'+cls+'" data-act="'+action+'" '+attr+'>'+text+'</button>';
const options=(list,chosen)=>Object.entries(list).map(([k,v])=>'<option value="'+esc(k)+'" '+(String(chosen)===k?'selected':'')+'>'+esc(v)+'</option>').join('');
const historyList=()=>LabStorage.get(hist,[]);
function save(){
  stored=LabStorage.set(key,session);
  if($('local'))$('local').textContent=stored?'Tersimpan di browser ini. Timer tetap berjalan saat halaman ditutup.':'Penyimpanan tidak tersedia. Jangan tutup halaman.';
}
function home(){
  clearInterval(timer);
  const initial=Object.hasOwn(modes,params.get('mode'))?params.get('mode'):'CAT';
  screenBox.innerHTML='<div class="kicker">CPNS / Latihan mandiri</div><h1>Bank soal & simulasi CAT</h1><p>Pilih topik untuk belajar atau kerjakan satu paket berwaktu. Pembahasan terbuka setelah sesi selesai.</p>'+
  (session&&!session.done?'<div class="panel"><b>Sesi belum selesai · '+modes[session.mode]+'</b><p>Waktu tetap berjalan. Selesaikan sesi ini sebelum memulai sesi lain.</p>'+btn('Kembali ke sesi','resume','primary')+'</div>':
  '<div class="grid"><section class="panel"><h2>Susun sesi</h2><label for="mode">Jenis latihan</label><select id="mode">'+options(modes,initial)+'</select><div id="settings"></div><p id="summary" aria-live="polite"></p>'+btn('Mulai latihan →','start','primary')+'</section>'+
  '<aside class="panel"><div class="kicker">Sebelum mulai</div><h2>Bagaimana nilainya?</h2><p>TWK, TIU dan latihan SKB mendapat 5 poin jika benar. Pilihan TKP memakai bobot latihan 1–5. Kosong bernilai 0.</p><p>Tantangan 02 punya 55 soal tersendiri. Empat paket CAT memakai bank bersama. Urutan, pilihan dan angka bervariasi, sehingga beberapa soal dapat berulang.</p><small>Soal orisinal untuk belajar. Skor bukan prediksi kelulusan. SKB di sini berupa kuis singkat dengan skala latihan.</small><p><a href="https://cat.bkn.go.id/">Kenali CAT BKN</a></p></aside></div>')+
  (session?.done?btn('Tinjau sesi terakhir','review'):'')+
  '<h2>Riwayat di browser ini</h2>'+ (historyList().slice(0,10).map(x=>'<div class="row compact"><span>'+esc(x.date)+' · '+esc(x.label)+'</span><b>'+x.total+' / '+x.max+'</b></div>').join('')||'<p>Belum ada sesi selesai.</p>')+
  '<p class="hint">Hanya sesi terbaru yang menyimpan jawaban terperinci. Ringkasan 20 sesi terakhir disimpan di browser ini.</p>';
  if($('mode')){$('mode').onchange=settings;settings()}
}
function settings(){
  const mode=$('mode').value;
  if(mode==='tantangan'){
    $('settings').innerHTML='<input id="mins" type="hidden" value="50"><p>50 menit · 15 TWK, 18 TIU, 22 TKP</p><p>Kerjakan tanpa kalkulator atau pencarian. Tandai jawaban yang meragukan dan cek kembali sebelum selesai.</p>';
    $('summary').textContent='55 soal · Maksimum 275 poin';
    return;
  }
  const pool=mode==='TIU'?numerik(1):fixed.filter(x=>x.area===mode);
  const topics=[...new Set(pool.map(x=>x.topic))];
  const mins={half:50,short:40,mix:20,TWK:25,TIU:35,TKP:35,SKB:20,CAT:100};
  $('settings').innerHTML=(topics.length?'<label for="topic">Topik</label><select id="topic">'+options({'':'Semua topik',...Object.fromEntries(topics.map(t=>[t,t]))},params.get('topic'))+'</select>':'')+
    (mode==='CAT'?'<label for="pack">Paket simulasi</label><select id="pack">'+options({1:'01 · Skor awal',2:'02 · Pembagian waktu',3:'03 · Kondisi ujian',4:'04 · Gladi bersih'},params.get('pack'))+'</select>':'')+
    '<label for="mins">Durasi</label><select id="mins">'+options(mode==='CAT'?{100:'100 menit · Standar',130:'130 menit · Penyesuaian durasi'}:{0:'Tanpa timer',[mins[mode]]:mins[mode]+' menit'},['TWK','TIU','TKP','SKB'].includes(mode)&&!params.has('timed')?0:mins[mode])+'</select>';
  function describe(){
    const filter=$('topic')?.value||'';
    const size=build(mode,1,filter).length;
    const count=filter?size:({TWK:30,TKP:45}[mode]||size);
    $('summary').textContent=count+' soal · Maksimum '+count*5+' poin'+(mode==='CAT'?' · 30 TWK, 35 TIU, 45 TKP':'');
  }
  if($('topic'))$('topic').onchange=describe;
  describe();
}
function start(){
  const mode=$('mode').value,filter=$('topic')?.value||'',pack=$('pack')?.value;
  const seed=pack?Number(pack):Math.floor(Math.random()*40)+1;
  const mins=Number($('mins').value);
  let q=build(mode,seed,filter);
  if(!filter&&['TWK','TKP'].includes(mode))q=q.slice(0,mode==='TWK'?30:45);
  session={mode,startedAt:Date.now(),label:(mode==='tantangan'?'Tantangan 02':mode)+(pack?' · Paket '+pack:'')+(filter?' · '+filter:''),q,answers:Array(q.length).fill(null),flags:Array(q.length).fill(false),index:0,deadline:mins?Date.now()+mins*60000:0,done:false};
  save();resume();
}
function resume(){
  clearInterval(timer);if(session.done)return review();
  draw();timer=setInterval(tick,500);tick();
}
function tick(){
  if(!session||session.done||!session.deadline)return;
  const left=Math.ceil((session.deadline-Date.now())/1000);
  if(left<=0)return finish(true);
  if($('timer'))$('timer').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');
}
function draw(ask=false){
  const {q,answers,flags,index:i}=session, x=q[i],n=q.length,filled=answers.filter(v=>v!==null).length;
  screenBox.innerHTML='<div class="row clock"><b>'+esc(session.label)+' · '+filled+'/'+n+' terisi</b><span id="timer">'+(session.deadline?'':'Tanpa timer')+'</span></div><progress aria-label="Terisi" value="'+filled+'" max="'+n+'"></progress>'+
  (ask?'<section class="panel"><h1>Akhiri latihan?</h1><p>'+ (n-filled)+' kosong · '+flags.filter(Boolean).length+' ditandai. Setelah selesai, jawaban tidak bisa diubah.</p><div class="actions">'+btn('Periksa lagi','resume')+btn('Selesai dan lihat hasil','submit','primary')+'</div></section>':
  '<div class="grid"><section class="panel"><div class="kicker">'+x.area+' / '+esc(x.topic)+'</div><h2 tabindex="-1" id="prompt">'+(i+1)+'. '+esc(x.q)+'</h2>'+
  x.options.map((v,j)=>btn('<b>'+labels[j]+'</b><span>'+esc(v)+'</span>','answer:'+j,'choice','aria-pressed="'+(answers[i]===j)+'"')).join('')+
  '<div class="actions">'+btn('← Kembali','go:'+(i-1),'',i===0?'disabled':'')+btn(flags[i]?'◆ Ditandai':'Tandai ragu','flag','','aria-pressed="'+flags[i]+'"')+
  (i<n-1?btn('Lanjut →','go:'+(i+1),'primary'):btn('Periksa hasil','end','primary'))+'</div></section>'+
  '<aside class="panel"><div class="row"><b>Nomor soal</b><span>'+flags.filter(Boolean).length+' ragu</span></div><small>Hijau terisi · ◆ ragu · bingkai aktif</small><div class="nav">'+q.map((item,k)=>btn(k+1,'go:'+k,(answers[k]!==null?'answered ':'')+(flags[k]?'flag':''),'aria-current="'+(i===k)+'" aria-label="Soal '+(k+1)+(answers[k]!==null?' terisi':' kosong')+(flags[k]?' ragu':'')+'"')).join('')+'</div><div class="actions">'+btn('Akhiri sesi','end')+'</div></aside></div>')+
  '<small id="local">'+(stored?'Tersimpan di browser ini. '+(session.deadline?'Timer tetap berjalan saat halaman ditutup.':''):'Penyimpanan tidak tersedia. Jangan tutup halaman.')+'</small>';
  const current=document.querySelector('.nav [aria-current=true]');
  if(current)current.parentNode.scrollTop=Math.max(0,current.offsetTop-current.parentNode.offsetTop-110);
}
function finish(auto=false){
  if(session.done)return;
  clearInterval(timer);session.done=true;session.auto=auto;
  const {total,parts}=results(session);
  if(session.startedAt){
    const seconds=Math.max(0,Math.floor((Math.min(Date.now(),session.deadline||Infinity)-session.startedAt)/1000));
    session.duration=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  }
  session.date=new Date().toLocaleString('id-ID');
  save();
  stored=LabStorage.set(hist,[{date:session.date,label:session.label+(session.duration?' · Durasi '+session.duration:''),total,max:session.q.length*5,parts},...historyList()].slice(0,20))&&stored;
  review();
}
function review(){
  const {q,answers,flags}=session,{total,parts,topics}=results(session);
  const weak=Object.entries(topics).filter(([,x])=>x.value<x.max).sort((a,b)=>a[1].value/a[1].max-b[1].value/b[1].max);
  screenBox.innerHTML='<div class="kicker">'+esc(session.label)+' / '+(session.auto?'Waktu habis':'Sesi selesai')+'</div><h1>Hasil latihan</h1><div class="grid"><div class="panel"><div class="score">'+total+' / '+q.length*5+'</div>'+
    (session.duration?'<p>Waktu pengerjaan · '+esc(session.duration)+' (menit:detik)</p>':'')+
    Object.entries(parts).map(([area,x])=>'<div class="row compact"><b>'+area+'</b><span>'+x.value+' / '+x.max+' · '+(area==='TKP'?'':x.wrong+' salah · ')+x.blank+' kosong</span></div>').join('')+
    '<small>Bobot TKP dan skala kuis SKB untuk latihan mandiri.</small></div><div class="panel"><h2>Prioritas latihan</h2>'+
    (weak.slice(0,3).map(([topic,x])=>'<p>'+esc(topic)+' · '+x.value+'/'+x.max+'</p>').join('')||'Poin penuh. Uji kembali pada soal berbeda.')+
    '<div class="actions">'+btn('Pilih latihan lain','home','primary')+'</div></div></div>'+
    (!stored?'<p class="warn">Hasil tidak tersimpan sepenuhnya. Catat skor sebelum keluar.</p>':'')+
    (session.mode==='tantangan'?'<p>Rujukan TWK · <a href="https://jdih.dpr.go.id/index/uu1945" target="_blank" rel="noopener">UUD 1945 di JDIH DPR</a></p>':'')+
    '<h2>Pembahasan</h2><label><input type="checkbox" id="weak"> Hanya yang belum penuh atau ditandai</label><div id="review"></div>';
  function list(){
    $('review').innerHTML=q.map((x,i)=>{
      const a=answers[i],v=x.points[a]||0,correct=x.points.indexOf(5);
      if($('weak').checked&&v===5&&!flags[i])return '';
      return '<details><summary>'+(i+1)+' · '+x.area+' · '+esc(x.topic)+' · '+v+'/5'+(flags[i]?' ◆':'')+'</summary><p>'+esc(x.q)+'</p><p>Pilihanmu — '+(a===null?'Kosong':labels[a]+'. '+esc(x.options[a]))+'</p><p><b>'+(x.area==='TKP'?'Rekomendasi':'Kunci')+' — '+labels[correct]+'. '+esc(x.options[correct])+'</b></p><p>'+esc(x.why)+'</p>'+(x.area==='TKP'?'<small>Bobot latihan · '+x.points.map((p,j)=>labels[j]+' '+p).join(' / ')+'</small>':'')+'</details>';
    }).join('')||'<p>Tidak ada soal yang perlu ditinjau.</p>';
  }
  $('weak').onchange=list;list();window.scrollTo(0,0);
}
screenBox.addEventListener('click',e=>{
  const button=e.target.closest('button[data-act]');if(!button)return;
  const [act,n]=button.dataset.act.split(':');
  if(session&&!session.done&&session.deadline&&Date.now()>=session.deadline)return finish(true);
  if(act==='start'){window.scrollTo(0,0);return start();}
  if(act==='resume')return resume();
  if(act==='home'){home();window.scrollTo(0,0);return}
  if(act==='review')return review();
  if(!session||session.done)return;
  if(act==='submit')return finish();
  if(act==='end'){draw(true);tick();window.scrollTo(0,0);return}
  if(act==='answer')session.answers[session.index]=Number(n);
  if(act==='flag')session.flags[session.index]=!session.flags[session.index];
  if(act==='go')session.index=Number(n);
  save();draw();tick();
  if(act==='go'){window.scrollTo(0,0);$('prompt')?.focus({preventScroll:true})}
  else document.querySelector('[data-act="'+button.dataset.act+'"]')?.focus({preventScroll:true});
});
if(session&&!session.done)resume();else home();
window.addEventListener?.('storage', e=>{
  if(e.key!=='lab.v1.'+key)return;
  clearInterval(timer);
  screenBox.innerHTML='<div class="panel"><h2>Sesi berubah di tab lain</h2><p>Gunakan satu tab latihan agar jawaban tidak tertimpa. Muat ulang halaman ini untuk membaca status terbaru.</p><a href="">Muat ulang</a></div>';
});

// Board coordinates use algebraic notation. Uppercase pieces belong to White.
const files = 'abcdefgh'
const square = (x,y) => files[x] && y>=1 && y<=8 ? files[x]+y : ''
const side = p => !p ? 0 : p===p.toUpperCase() ? 1 : -1
function position(spec) {
  const b = {}
  if (spec==='start') {
    for (const [i,f] of [...files].entries()) {
      b[f+1]='RNBQKBNR'[i]
      b[f+2]='P'
      b[f+7]='p'
      b[f+8]=b[f+1].toLowerCase()
    }
    return {b,t:1,rights:'KQkq'}
  }
  const [pieces,turn,rights=''] = spec.split('/')
  for (const p of pieces.split(' ')) b[p.slice(1)]=p[0]
  return {b,t:turn==='b'?-1:1,rights}
}
function reaches(s,from,to,attack=false) {
  const {b,ep}=s, piece=b[from], t=side(piece)
  if (!piece || !to || from===to || (!attack && side(b[to])===t)) return false
  const x=files.indexOf(from[0]), y=+from[1]
  const dx=files.indexOf(to[0])-x, dy=+to[1]-y
  const a=Math.abs(dx), d=Math.abs(dy)
  switch(piece.toLowerCase()) {
    case 'p':
      if (a===1 && dy===t) return attack || !!b[to] || ep===to
      return !attack && !a && !b[to] && (dy===t ||
        (dy===2*t && y===(t===1?2:7) && !b[square(x,y+t)]))
    case 'n': return a*d===2
    case 'k': return Math.max(a,d)===1
    case 'b': if (a!==d) return false; break
    case 'r': if (a && d) return false; break
    case 'q': if (a && d && a!==d) return false; break
    default: return false
  }
  for (let i=1;i<Math.max(a,d);i++)
    if (b[square(x+i*Math.sign(dx),y+i*Math.sign(dy))]) return false
  return true
}
function attacked(s,to,t) {
  return Object.keys(s.b).some(f=>side(s.b[f])===-t && reaches(s,f,to,true))
}
function check(s,t=s.t) {
  return attacked(s,Object.keys(s.b).find(f=>s.b[f]===(t===1?'K':'k')),t)
}
function move(s,m) {
  const from=m.slice(0,2), to=m.slice(2,4), {t}=s, b={...s.b}, p=b[from]
  if (side(p)!==t || !/^[a-h][1-8]$/.test(to) || /[kK]/.test(b[to]||'')) return
  const kind=p.toLowerCase(), rank=t===1?'1':'8'
  let rights=s.rights, ep
  if (kind==='k' && from==='e'+rank && ['g'+rank,'c'+rank].includes(to)) {
    const short=to[0]==='g', rook=(short?'h':'a')+rank, via=(short?'f':'d')+rank
    if (!rights.includes((t===1?'KQ':'kq')[short?0:1]) ||
        b[rook] !== (t===1?'R':'r') || b[via] || b[to] || (!short && b['b'+rank]) ||
        check(s) || attacked(s,via,t)) return
    b[via]=b[rook]
    delete b[rook]
  } else if (!reaches(s,from,to)) return
  if (kind==='k') rights=rights.replace(t===1?/[KQ]/g:/[kq]/g,'')
  for (const f of [from,to]) rights=rights.replace(({a1:'Q',h1:'K',a8:'q',h8:'k'})[f]||'-','')
  delete b[from]
  b[to]=p
  if (kind==='p') {
    if (to===s.ep) delete b[to[0]+from[1]]
    if (Math.abs(to[1]-from[1])===2) ep=to[0]+(+from[1]+t)
    if (/[18]/.test(to[1])) {
      const promo=m[4]||'q'
      if (!'qrbn'.includes(promo)) return
      b[to]=t===1?promo.toUpperCase():promo
    }
  }
  const next={b,t:-t,rights,ep}
  if (!check(next,t)) return next
}
const cells=Array.from({length:64},(_,i)=>square(i%8,8-Math.floor(i/8)))
function targets(s,f) {
  return cells.filter(q=>move(s,f+q))
}
function replay(spec,sequence) {
  let s=position(spec)
  for (const m of sequence.split(' ').filter(Boolean)) {
    s=move(s,m)
    if (!s) throw Error('Langkah tidak sah '+m)
  }
  return s
}

export function mountLesson(root) {
  const {setup,line}=root.dataset
  const start=setup.startsWith('K')||setup==='start'?position(setup):replay('start',setup)
  const solution=line.split(' ')
  const history=[start], moves=[], future=[]
  let selected='', flipped=false
  const glyph='♔♕♖♗♘♙♚♛♜♝♞♟'
  const names=['raja','menteri','benteng','gajah','kuda','pion']
  root.innerHTML=`
    <div class="ch-top"><strong></strong><span></span></div>
    <div class="ch-grid" role="group" aria-label="Papan latihan catur"></div>
    <div class="ch-actions">
      <button>Urungkan</button><button>Ulangi</button><button>Reset</button><button>Balik papan</button>
      <label hidden>Promosi <select><option value="q">Menteri</option><option value="r">Benteng</option><option value="b">Gajah</option><option value="n">Kuda</option></select></label>
    </div>
    <div role="status"></div>
    <div class="ch-actions"><button>Petunjuk berikutnya</button><button>Contoh satu langkah</button></div>`
  const grid=root.querySelector('.ch-grid'), status=root.querySelector('[role=status]')
  const [undo,redo,reset,flip,hint,example]=root.querySelectorAll('button')
  const promo=root.querySelector('select')
  const current=()=>history[history.length-1]
  const prefix=()=>moves.every((m,i)=>solution[i]===m)
  function play(m) {
    const next=move(current(),m)
    if (!next) return
    history.push(next)
    moves.push(m)
    selected=''
    draw()
  }
  function choose(q) {
    const s=current()
    if (side(s.b[q])===s.t) {
      selected=q===selected?'':q
      draw()
    } else if (selected) {
      const promotion=s.b[selected].toLowerCase()==='p' && /[18]/.test(q[1])
      const m=selected+q+(promotion?promo.value:'')
      if (!move(s,m)) {
        status.textContent='Langkah tidak sah. Pilih petak bertanda atau buah lain.'
        return
      }
      future.length=0
      play(m)
    }
  }
  function draw() {
    const s=current(), options=selected?targets(s,selected):[]
    const last=moves[moves.length-1]||''
    const legal=Object.keys(s.b).some(f=>side(s.b[f])===s.t && targets(s,f).length)
    const checked=check(s)
    const material=Object.values(s.b).join('').replace(/[kK]/g,'')
    const dead=/^[bBnN]?$/.test(material)
    const end=!legal?(checked?'Skakmat':'Pat · remis'):dead?'Posisi mati · remis':''
    root.querySelector('strong').textContent=end||((s.t===1?'Putih':'Hitam')+' melangkah'+(checked?' · skak':''))
    root.querySelector('.ch-top span').textContent=last?last.slice(0,2)+' → '+last.slice(2):'Posisi awal'
    const focus=grid.contains(document.activeElement)?document.activeElement.dataset.q:null
    grid.replaceChildren()
    const order=flipped?[...cells].reverse():cells
    order.forEach((q,i)=>{
      const el=document.createElement('button'), p=s.b[q], n='KQRBNPkqrbnp'.indexOf(p)
      el.dataset.q=q
      el.className=[(i+Math.floor(i/8))%2?'dark':'light',n>=0&&n<6?'white':'black',
        selected===q?'selected':last.includes(q)?'recent':'',options.includes(q)?'target':''].join(' ')
      el.textContent=p?glyph[n]+'\uFE0E':''
      el.setAttribute('aria-label',q+(p?' '+names[n%6]+(n<6?' putih':' hitam'):' kosong')+(options.includes(q)?' tujuan legal':''))
      el.setAttribute('aria-pressed',String(q===selected))
      el.dataset.file=i>=56?q[0]:''
      el.dataset.rank=i%8===0?q[1]:''
      el.onclick=()=>{if(!end)choose(q)}
      el.draggable=!end && side(p)===s.t
      el.ondragstart=e=>e.dataTransfer.setData('text/plain',q)
      el.ondragover=e=>e.preventDefault()
      el.ondrop=e=>{
        e.preventDefault()
        const from=e.dataTransfer.getData('text/plain')
        if (!end && cells.includes(from) && side(s.b[from])===s.t && from!==q) {
          selected=from
          choose(q)
        }
      }
      grid.append(el)
      if (q===focus) el.focus({preventScroll:true})
    })
    promo.parentElement.hidden=!Object.keys(s.b).some(f=>s.b[f]===(s.t===1?'P':'p') && f[1]===(s.t===1?'7':'2'))
    undo.disabled=!moves.length
    redo.disabled=!future.length
    const correct=prefix(), done=correct && moves.length===solution.length
    hint.disabled=example.disabled=!correct || done || !!end
    status.textContent=done?'Urutan sesuai contoh. Buka pembahasan untuk memeriksa alasannya.':
      !correct?'Langkah legal, variasi berbeda. Urungkan untuk kembali ke contoh.':
      selected?selected+' · '+options.length+' tujuan legal.':
      moves.length?'Sesuai contoh. Mainkan giliran berikutnya.':'Pilih buah lalu tujuannya. Mainkan kedua warna.'
  }
  undo.onclick=()=>{future.push(moves.pop());history.pop();selected='';draw()}
  redo.onclick=()=>play(future.pop())
  reset.onclick=()=>{history.length=1;moves.length=future.length=0;selected='';promo.value='q';draw()}
  flip.onclick=()=>{flipped=!flipped;draw()}
  hint.onclick=()=>{selected=solution[moves.length].slice(0,2);draw();status.textContent='Mulai dari '+selected+'. Periksa petak bertanda.'}
  example.onclick=()=>{future.length=0;play(solution[moves.length])}
  draw()
}

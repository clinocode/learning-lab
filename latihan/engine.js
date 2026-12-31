function numerik(seed){
  const out=[];
  function add(topic,q,a,rest,why){
    const options=[a,...rest].map(String);
    out.push({area:'TIU',topic,q,options,points:[5,0,0,0,0],why});
  }
  function num(topic,q,a,why,k=1){
    const offset=Math.min((seed+out.length)%5,Math.max(0,Math.floor((a-1)/k)));
    add(topic,q,a,[0,1,2,3,4].filter(j=>j!==offset).map(j=>a+(j-offset)*k),why);
  }
  const t=seed+7, b=t*8, h=t+2;
  num('Berhitung','Berapa 37,5% dari '+b+'?',3*t,'37,5% = 3/8. Bagi '+b+' dengan 8 lalu kalikan 3.');
  num('Berhitung','Harga '+100*t+' naik 20% lalu turun 20%. Berapa harga akhirnya?',96*t,'Kalikan harga awal dengan 1,2 × 0,8 = 0,96.',2*t);
  num('Berhitung','Hitung '+b+' ÷ 4 + 3 × '+h+'.',2*t+3*h,'Kerjakan bagi dan kali lebih dahulu. Jumlahkan '+2*t+' dengan '+3*h+'.');
  num('Berhitung','Sebanyak '+3*t+' berkas adalah 15% dari total. Berapa totalnya?',20*t,'Bagi jumlah bagian dengan 0,15.',2*t);
  num('Berhitung','Rata-rata empat bilangan adalah '+h+'. Tiga bilangan pertama adalah '+(h-2)+', '+h+' dan '+(h+1)+'. Berapa bilangan keempat?',h+1,'Jumlah empat bilangan harus '+4*h+'. Tiga bilangan pertama berjumlah '+(3*h-1)+'.');
  const series=[
    [[t,t+3,t+8,t+15,t+24],t+35,'Selisih ganjil berturut-turut 3, 5, 7, 9, lalu 11.'],
    [[t,2*t+1,4*t+3,8*t+7],16*t+15,'Kalikan suku sebelumnya dengan dua lalu tambah satu.'],
    [[t,t+30,t+3,t+28,t+6,t+26],t+9,'Posisi ganjil naik tiga dan genap turun dua.'],
    [[h,h*3,h*9,h*27],h*81,'Rasio antarsuku selalu tiga.'],
    [[t,t+1,2*t+1,3*t+2,5*t+3],8*t+5,'Jumlahkan dua suku terakhir untuk memperoleh suku berikutnya.'],
    [[t+50,t+49,t+45,t+36,t+20],t-5,'Kurangi dengan 1, 4, 9, 16, lalu 25.']
  ];
  series.forEach(([a,r,w])=>num('Deret angka','Lanjutkan deret dengan pola paling sederhana. '+a.join(', ')+', …',r,w));
  function compare(q,a,w){const choices=['P lebih besar','Q lebih besar','P = Q','Hubungan tidak dapat dipastikan','P dan Q tidak terdefinisi'];add('Perbandingan',q,choices[a],choices.filter((_,i)=>i!==a),w)}
  compare('P = 35% dari '+20*t+'. Q = 7/20 dari '+20*h+'.',1,'35% setara dengan 7/20. Dasar hitung Q lebih besar.');
  compare('P = '+3*t+' menit. Q = '+(180*t-1)+' detik.',0,'P sama dengan '+180*t+' detik, lebih lama satu detik.');
  compare('P = '+9*t+' ÷ 3. Q = 25% dari '+12*t+'.',2,'Keduanya menghasilkan '+3*t+'.');
  compare('Untuk x positif, P = x² dan Q = '+t+'x.',3,'Jika x kurang dari '+t+', Q lebih besar. Jika x melebihi '+t+', P lebih besar.');
  num('Soal cerita','Sebanyak '+t+' petugas menyelesaikan '+t*12+' berkas dalam 3 jam. Berapa berkas untuk '+h+' petugas dalam 2 jam dengan laju tetap?',h*8,'Laju satu petugas 4 berkas per jam. Kalikan jumlah petugas dengan 8.',4);
  num('Soal cerita','Kendaraan melaju '+6*h+' km/jam selama 40 menit. Berapa km jaraknya?',4*h,'40 menit = 2/3 jam. Kalikan kecepatan dengan 2/3.',2);
  num('Soal cerita','Rasio dokumen digital dan cetak 3 banding 5. Jika total '+b+', berapa dokumen cetak?',5*t,'Ada delapan bagian. Lima bagian adalah dokumen cetak.',t);
  num('Soal cerita','Dua mesin menghasilkan '+t+' dan '+h+' unit per menit. Berapa menit untuk '+(t+h)*7+' unit bila bekerja bersamaan tanpa jeda?',7,'Bagi target dengan laju gabungan '+(t+h)+' unit per menit.');
  num('Soal cerita','Satu pekerjaan perlu '+(t*(5+seed%5))+' jam-orang. Bila '+t+' orang bekerja sama cepat selama 2 jam, berapa jam lagi dengan jumlah orang yang sama?',3+seed%5,'Durasi awal '+(5+seed%5)+' jam. Dua jam sudah dikerjakan.');
  const shapes=['↑','→','↓','←'], rot=(i)=>shapes[(seed+i)%4];
  add('Serial gambar','Lengkapi putaran '+[0,1,2,3].map(rot).join('  ')+'  …',rot(4),[rot(1),rot(2),rot(3),'↗'],'Setiap langkah berputar 90° searah jarum jam.');
  add('Analogi gambar','Jika ↑ menjadi ← karena rotasi seperempat putaran, maka '+rot(1)+' menjadi …',rot(0),[rot(1),rot(2),rot(3),'↘'],'Putar 90° berlawanan arah jarum jam.');
  const m=1+seed%3;
  add('Analogi gambar','Jika ○○ menjadi ●●, maka '+ '□'.repeat(m)+' menjadi …','■'.repeat(m),['□'.repeat(m),'●'.repeat(m),'■'.repeat(m+1),'▲'.repeat(m)],'Isian berubah menjadi penuh. Bentuk dan jumlah tetap.');
  add('Matriks gambar','Setiap baris menggabungkan dua sel awal. Atas [●] [●●] [●●●]. Bawah [■] ['+'■'.repeat(m)+'] [?].','■'.repeat(m+1),['■'.repeat(m),'■'.repeat(m+2),'●'.repeat(m+1),'□'.repeat(m+1)],'Tambahkan satu persegi pada jumlah dalam sel tengah.');
  add('Matriks gambar','Kolom kanan memakai rotasi yang sama pada kedua baris. Atas [↑] [↓]. Bawah ['+rot(1)+'] [?].',rot(3),[rot(0),rot(1),rot(2),'↗'],'Putar 180° sehingga arah berbalik.');
  add('Serial gambar','Lengkapi pola ○, ■, ○○, ■■, ○○○, …','■■■',['□□□','○○○○','■■','●●●'],'Bentuk berganti setiap langkah, jumlah bertambah setiap dua langkah.');
  const names=[['Rina','Fani','Bayu','Joko'],['Ayu','Dedi','Putri','Tina'],['Rio','Fira','Nina','Yoga'],['Beni','Rani','Eka','Sari']][seed%4];
  const [a,c,d,e]=names;
  add('Penalaran analitis',a+' sebelum '+c+', '+d+' setelah '+c+', dan '+e+' sebelum '+a+'. Siapa yang kedua dari empat orang?',a,[c,d,e,'Belum pasti'],'Urutan yang memenuhi semua syarat adalah '+[e,a,c,d].join(', ')+'.');
  add('Penalaran analitis','Empat orang menempati satu baris. '+a+' tepat sebelum '+c+', '+e+' terakhir dan '+d+' pertama. Siapa ketiga?',c,[a,d,e,'Tidak pasti'],'Dua posisi tengah harus diisi oleh '+a+' lalu '+c+'.');
  add('Penalaran analitis','Urutan tiga agenda X, Y, Z. X sebelum Z dan Y tidak boleh pertama. Urutan mana yang mungkin?','XZY',['YXZ','ZXY','YZX','ZYX'],'X harus pertama. Dari opsi yang tersedia hanya XZY yang memenuhi.');
  add('Silogisme','Semua analis mengikuti pelatihan. '+a+' mengikuti pelatihan. Apa simpulan yang sah?', 'Status analis '+a+' belum pasti',['Ia pasti analis','Ia pasti bukan analis','Semua peserta adalah analis','Tidak ada analis yang berlatih'],'Peserta pelatihan bisa saja berasal dari jabatan lain.');
  add('Silogisme','Semua berkas merah telah diaudit. Sebagian berkas '+c+' berwarna merah. Apa yang pasti?', 'Sebagian berkas '+c+' telah diaudit',['Semua berkasnya sudah diaudit','Tidak satu pun berkasnya diaudit','Semua yang diaudit merah','Semua berkas merah milik '+c],'Irisan berkas miliknya dan berkas merah mewarisi sifat telah diaudit.');
  add('Silogisme','Tidak ada petugas malam yang bertugas pagi pada hari yang sama. '+d+' bertugas pagi ini. Apa yang pasti?',d+' tidak bertugas malam hari ini',['Ia bertugas malam kemarin','Ia tidak pernah bekerja malam','Ia libur besok','Semua petugas bekerja pagi'],'Pembatasan hanya berlaku untuk hari yang sama.');
  add('Penalaran induktif','Pada '+t+' pekan terakhir, loket ramai setiap Senin pagi. Perkiraan paling hati-hati untuk pekan depan?', 'Senin pagi berpotensi ramai jika kondisi serupa',['Semua hari pasti ramai','Senin pasti ramai tanpa pengecualian','Selasa pasti sepi','Pola ini berlaku di setiap kantor'],'Pola berulang mendukung perkiraan terbatas, bukan kepastian.');
  add('Penalaran induktif','Sebanyak '+(b-1)+' dari '+b+' pengguna yang dipilih secara acak menyukai tampilan baru. Simpulan paling tepat?', 'Mayoritas sampel menyukai tampilan baru',['Semua pengguna pasti menyukainya','Tidak ada yang keberatan','Semua fitur pasti lebih cepat','Tampilan baru menghilangkan seluruh kesalahan'],'Survei mengukur preferensi pada sampel, bukan kinerja teknis.');
  add('Penalaran induktif','Setelah pelatihan, kesalahan turun pada '+h+' tim. Pada saat sama ada pembaruan aplikasi. Apa yang didukung data?', 'Ada penurunan, kontribusi tiap faktor belum terpisah',['Pelatihan satu-satunya sebab','Aplikasi satu-satunya sebab','Tidak ada perubahan','Tim lain pasti memberi hasil identik'],'Dua perubahan bersamaan membuat atribusi penyebab perlu data tambahan.');
  return out;
}

function shuffle(array,random){
  const copy=array.slice();
  for(let i=copy.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}
function build(mode,seed,filter=''){
  let state=seed;
  const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
  const bank=mode==='tantangan'?tantangan:[...fixed,...numerik(seed)];
  const counts={tantangan:[15,18,22],CAT:[30,35,45],half:[15,18,22],short:[12,14,18],mix:[6,6,8]};
  const groups=['TWK','TIU','TKP'];
  const list=counts[mode]?groups.flatMap((k,i)=>shuffle(bank.filter(x=>x.area===k),rnd).slice(0,counts[mode][i])):shuffle(bank.filter(x=>x.area===mode&&(!filter||x.topic===filter)),rnd);
  return list.map(x=>{
    const order=shuffle([0,1,2,3,4],rnd);
    return {...x,options:order.map(i=>x.options[i]),points:order.map(i=>x.points[i])};
  });
}
function results(s){
  const parts={},topics={};
  s.q.forEach((x,i)=>{
    const score=x.points[s.answers[i]]||0;
    for(const [bucket,key] of [[parts,x.area],[topics,x.area+' · '+x.topic]]){
      const row=bucket[key] ||= {value:0,max:0,blank:0,wrong:0,n:0};
      row.value+=score; row.max+=5; row.n++; if(s.answers[i]==null) row.blank++; else if(!score) row.wrong++;
    }
  });
  return {parts,topics,total:Object.values(parts).reduce((n,x)=>n+x.value,0)};
}

# 09 · Metode array dan laporan

**JavaScript · Dasar · Bacaan 5 menit**

Dashboard perlu menampilkan total nilai barang yang tersedia. Setiap baris memiliki harga dan stok. Tiga langkah terpisah membuat asal sebuah angka bisa ditelusuri sampai ke barisnya.

## 1 · Menemukan satu atau banyak baris

```js
const stok = [0, 4, 2, 0];
console.log(stok.find(n => n > 0));            // 4
console.log(stok.filter(n => n > 0).join());   // 4,2
console.log(stok.some(n => n === 0));          // true
console.log(stok.every(n => n > 0));           // false
```

Fungsi kecil yang diterima metode disebut callback. `find` berhenti pada kecocokan pertama dan mengembalikan undefined bila tidak ada. `filter` mengembalikan array berisi semua kecocokan. `some` dan `every` menjawab pertanyaan tentang keberadaan dan keseluruhan.

## 2 · Mengubah bentuk dan meringkas

```js
const produk = [
  { stok: 2, harga: 5000 },
  { stok: 0, harga: 2000 },
  { stok: 3, harga: 4000 }
];
const aktif = produk.filter(p => p.stok > 0);
const nilai = aktif.map(p => p.stok * p.harga);
const total = nilai.reduce((jumlah, n) => jumlah + n, 0);
console.log(nilai.join()); // 10000,12000
console.log(total);        // 22000
```

`map` menghasilkan satu nilai per elemen yang diproses. `reduce` membawa hasil sebelumnya ke pemanggilan berikutnya. Akumulator bergerak dari 0 ke 10000, lalu 22000. Nilai awal nol juga menentukan hasil ketika filter menghasilkan daftar kosong.

## 3 · Pengurutan numerik

```js
const harga = [20, 3, 100];
console.log([...harga].sort().join());                 // 100,20,3
console.log([...harga].sort((a, b) => a - b).join()); // 3,20,100
console.log(harga.join());                             // 20,3,100
```

Secara bawaan sort membandingkan representasi teks. Pembanding numerik mengembalikan nilai negatif bila a harus mendahului b. Spread membuat salinan sebelum sort mengubah urutan.

## Kesalahan umum

`map(n => { n * 2 })` menghasilkan nilai undefined karena blok fungsi tidak mengembalikan apa pun. `forEach` cocok untuk efek samping seperti mencetak baris dan mengembalikan undefined. Perhatikan juga bahwa `every` pada array kosong bernilai true. Tambahkan syarat panjang jika dibutuhkan minimal satu barang.

## Ringkasan

Mulai dari bentuk hasil yang dibutuhkan. Gunakan find untuk satu baris, filter untuk subset, map untuk hasil per baris, dan reduce untuk akumulasi.

[Baca pembahasan · Harga termurah yang tersedia](../assessments/09-pembahasan.md)

<button type="button" data-complete="javascript-09">Tandai modul selesai</button>

[Sebelumnya · Scope dan closure](08-closures.md) · [Roadmap](../roadmap.md) · [Lanjut ke 10 · DOM dan tampilan halaman](10-dom.md)

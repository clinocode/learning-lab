# 12 · JavaScript asinkron

**JavaScript · Browser dan alur eksekusi · Bacaan 5 menit**

Teks “Selesai” muncul sebelum data pesanan tersedia. Penyebabnya dapat dilihat dari urutan eksekusi. Memulai sebuah operasi dan menerima hasilnya terjadi pada waktu yang berbeda.

## 1 · Kode sinkron dan antrean

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// Urutan dalam satu skrip biasa di browser adalah A D C B.
```

A dan D dicetak dalam pekerjaan sinkron saat ini. Callback then masuk antrean microtask. Setelah pekerjaan sinkron berakhir, microtask yang menunggu diproses sebelum tugas timer berikutnya. Angka nol pada timer tidak menjamin eksekusi seketika.

## 2 · Promise dan await

Promise mewakili hasil yang mungkin masih menunggu (*pending*), berhasil (*fulfilled*), atau gagal (*rejected*). Fungsi async selalu mengembalikan Promise.

```js
async function bacaStok() {
  const stok = await Promise.resolve(4);
  return stok + 1;
}
const hasil = bacaStok();
console.log(hasil instanceof Promise); // true
hasil.then(n => console.log(n));       // 5, setelah baris sinkron
```

`await` menunda kelanjutan fungsi async sampai hasil tersedia. Sementara itu, pemanggil dapat melanjutkan pekerjaannya. Penolakan di titik await berperilaku seperti error yang dilempar dan dapat ditangani oleh try/catch.

## 3 · Hasil independen dan hasil berurutan

```js
async function ringkas() {
  const [harga, unit] = await Promise.all([
    Promise.resolve(15000),
    Promise.resolve(2)
  ]);
  console.log(harga * unit); // 30000
}
ringkas();
```

Saat dua operasi independen dipanggil sebelum menunggu hasil, masa tunggunya bisa bertumpang tindih. Promise.all mengembalikan hasil sesuai urutan masukan. Bila salah satu gagal, gabungannya ditolak dan operasi lain tidak otomatis dibatalkan. Jika permintaan kedua membutuhkan ID dari yang pertama, tunggu ID lebih dahulu.

## Kesalahan umum

`forEach` mengabaikan Promise yang dikembalikan callback async. Kode setelahnya bisa berjalan terlalu dini. Gunakan `for...of` dengan await untuk urutan ketat atau `Promise.all(daftar.map(proses))` saat pekerjaan independen dan jumlahnya terkendali.

## Ringkasan

Perhatikan kapan pekerjaan dimulai, kapan nilainya dibutuhkan, dan apa yang harus terjadi bila sebagian gagal. Urutan penulisan kode saja tidak menjamin urutan selesainya pekerjaan.

[Baca pembahasan · Satu sumber harga gagal](../assessments/12-pembahasan.md)

<button type="button" data-complete="javascript-12">Tandai modul selesai</button>

[Sebelumnya · Event dan formulir](11-events.md) · [Roadmap](../roadmap.md) · [Lanjut ke 13 · Fetch API dan JSON](13-fetch.md)

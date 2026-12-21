# 17 · Pengujian dan debugging

**JavaScript · Pengembangan aplikasi · Bacaan 5 menit**

Diskon berlaku mulai sepuluh unit. Pelanggan yang membeli sebelas unit mendapat diskon, tetapi pembelian sepuluh unit membayar penuh. Laporan itu mempersempit pencarian ke batas perbandingan.

## 1 · Reproduksi terkecil

```js
function tarifLama(unit) {
  return unit > 10 ? 0.1 : 0;
}
console.log(tarifLama(9));  // 0
console.log(tarifLama(10)); // 0
console.log(tarifLama(11)); // 0.1
```

Nilai yang diharapkan berasal dari aturan bisnis. Pada input sepuluh seharusnya 0.1. Selisih hanya muncul pada titik itu sehingga kita bisa memeriksa operator pembanding sebelum menyelidiki seluruh formulir.

## 2 · Tes regresi

Tes regresi menyimpan contoh yang pernah gagal agar kesalahan yang sama terdeteksi jika muncul lagi. Contoh berikut memakai fungsi pemeriksa kecil yang dapat dibaca tanpa pustaka tambahan.

```js
function tarif(unit) {
  if (!Number.isSafeInteger(unit) || unit < 0) throw new RangeError("Unit");
  return unit >= 10 ? 0.1 : 0;
}
const kasus = [[0, 0], [9, 0], [10, 0.1], [11, 0.1]];
for (const [input, harapan] of kasus) {
  const aktual = tarif(input);
  if (aktual !== harapan) {
    throw new Error("Gagal pada " + input + ", hasil " + aktual);
  }
}
console.log(kasus.length, "lulus"); // 4 lulus
```

Setiap kasus memiliki tiga bagian. Siapkan masukan dan harapan, panggil fungsi, lalu bandingkan hasil. Menaruh angka harapan langsung di tabel menjaga pengujian independen dari rumus yang diuji.

## 3 · Menelusuri asal data

Jika fungsi sudah benar tetapi halaman masih gagal, periksa nilai sebelum masuk ke fungsi. Angka dari kolom HTML biasanya berbentuk string.

```js
const mentah = "10";
console.log(mentah, typeof mentah);           // 10 string
console.log(Number.isSafeInteger(mentah));    // false
console.log(Number.isSafeInteger(Number(mentah))); // true
```

Breakpoint menghentikan eksekusi pada baris yang dipilih. Periksa variabel lokal dan urutan pemanggil pada call stack untuk menemukan tempat pertama data menyimpang. Setelah menemukan penyebab, tambahkan tes pada batas itu juga.

## Kesalahan umum

Tes yang hanya memeriksa sebelas unit akan lulus pada kedua rumus. Membandingkan objek dengan `===` juga bisa gagal sekalipun propertinya sama. Untuk objek, periksa bidang relevan atau gunakan pemeriksaan kesetaraan mendalam dari alat tes.

## Ringkasan

Reproduksi gejala dengan data kecil. Pisahkan kegagalan rumus dari kegagalan konversi. Pertahankan contoh yang pernah bermasalah sebagai tes regresi.

[Baca pembahasan · Memastikan input buruk benar-benar ditolak](../assessments/17-pembahasan.md)

<button type="button" data-complete="javascript-17">Tandai modul selesai</button>

[Sebelumnya · ES Modules dan arsitektur](16-modules.md) · [Roadmap](../roadmap.md) · [Lanjut ke 18 · Proyek akhir · Inventaris dan pengadaan](18-final-project.md)

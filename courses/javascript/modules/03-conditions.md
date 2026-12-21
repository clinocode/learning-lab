# 03 · Percabangan dan logika kondisi

**JavaScript · Dasar · Bacaan 5 menit**

Permintaan senilai tepat Rp1.000.000 mendapat dua keputusan berbeda. Satu bagian aplikasi memakai `>`, bagian lain memakai `>=`. Sebelum menulis kondisi, tentukan dahulu siapa yang menangani nilai batas.

## 1 · Satu keputusan, beberapa jalur

Untuk contoh ini, nominal positif di bawah satu juta disetujui otomatis. Mulai satu juta perlu tinjauan. Data tidak valid harus ditolak lebih dahulu.

```js
const nominal = 1000000;
let status;
if (!Number.isFinite(nominal) || nominal <= 0) {
  status = "Tidak valid";
} else if (nominal >= 1000000) {
  status = "Tinjau";
} else {
  status = "Otomatis";
}
console.log(status); // Tinjau
```

JavaScript menguji cabang berurutan dan mengambil cabang benar pertama. Tanda `!` membalik boolean. `Number.isFinite` menolak NaN, Infinity, dan string sehingga teks angka perlu dikonversi jika memang diizinkan.

## 2 · Menggabungkan aturan

```js
const aktif = false;
const admin = false;
const pemilik = true;
console.log(aktif && admin || pemilik);    // true
console.log(aktif && (admin || pemilik));  // false
```

`&&` didahulukan dari `||`. Pada baris pertama, status pemilik cukup untuk menghasilkan true. Pada baris kedua, akun harus aktif untuk kedua peran. Tanda kurung membuat cakupan syarat terlihat jelas.

Evaluasi bisa berhenti lebih awal. Saat sisi kiri `&&` bernilai false, hasilnya sudah diketahui. Dalam `||`, nilai kiri truthy cukup untuk menghentikan evaluasi.

## 3 · Memilih bentuk kondisi

Operator ternary memilih satu dari dua nilai. `switch` cocok untuk mencocokkan satu kode dengan beberapa nilai diskret secara ketat.

```js
const kode = "P";
const label = kode === "P" ? "Menunggu" : "Status lain";
console.log(label); // Menunggu
switch (kode) {
  case "P": console.log("Antrean"); break;
  case "A": console.log("Arsip"); break;
  default: console.log("Kode asing");
}
// Antrean
```

`break` menghentikan alur di dalam switch. Tanpanya eksekusi dapat berlanjut ke isi kasus berikutnya.

## Kesalahan umum

Dua `if` terpisah bisa sama-sama berjalan dan menimpa keputusan sebelumnya. Gunakan rantai `else if` ketika hanya satu keputusan diperbolehkan. Untuk rentang, tulis `min <= nilai && nilai <= maks`. Bentuk berantai seperti `min <= nilai <= maks` membandingkan hasil boolean dengan angka.

## Ringkasan

Definisikan nilai batas, singkirkan data invalid, kemudian susun syarat dari yang paling spesifik. Uji nilai di bawah, tepat pada, dan di atas ambang.

[Baca pembahasan · Membaca batas nominal](../assessments/03-pembahasan.md)

<button type="button" data-complete="javascript-03">Tandai modul selesai</button>

[Sebelumnya · Operator dan konversi tipe](02-operators.md) · [Roadmap](../roadmap.md) · [Lanjut ke 04 · Perulangan dan akumulasi](04-loops.md)

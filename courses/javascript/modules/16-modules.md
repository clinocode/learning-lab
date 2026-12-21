# 16 · ES Modules dan arsitektur

**JavaScript · Pengembangan aplikasi · Bacaan 5 menit**

Rumus total belanja tersebar di formulir dan laporan. Saat diskon berubah, kedua halaman berisiko menghasilkan angka berbeda. ES Modules memberi setiap berkas ruang nama sendiri dan memungkinkan fungsi digunakan lintas berkas.

## 1 · Ekspor dan impor bernama

Contoh terdiri dari tiga berkas di direktori yang sama. Berkas pertama menangani perhitungan tanpa mengakses halaman.

**harga.js**

```js
export function subtotal(harga, jumlah) {
  return harga * jumlah;
}
export const ongkir = 5000;
```

**pesanan.js**

```js
import { subtotal, ongkir } from "./harga.js";
export function total(baris) {
  const barang = baris.reduce((n, b) => n + subtotal(b.harga, b.jumlah), 0);
  return barang + (baris.length ? ongkir : 0);
}
```

**main.js**

```js
import { total as hitung } from "./pesanan.js";
console.log(hitung([{ harga: 10000, jumlah: 2 }])); // 25000
console.log(hitung([]));                            // 0
```

Berkas main meminta ekspor total dan memakai nama lokal hitung. Modul pesanan menentukan kapan ongkir berlaku. Modul harga hanya mengetahui perkalian dan tarif. Mengubah tampilan tidak memerlukan perubahan pada rumus.

## 2 · Batas antarberkas

| Tanggung jawab | Contoh masukan | Hasil |
| --- | --- | --- |
| Perhitungan | Harga dan jumlah | Angka subtotal |
| Aturan pesanan | Array baris | Total beserta ongkir |
| Antarmuka | Hasil perhitungan | Teks atau elemen halaman |

Ekspor bernama ditulis dengan kurung kurawal saat diimpor. Sebuah modul boleh memiliki satu ekspor default. Jika ada `export default subtotal`, pemanggil dapat menulis `import hitungSubtotal from "./harga.js"`. Nama default ditentukan oleh pemanggil.

## 3 · Cara browser membaca modul

```html
<script type="module" src="./main.js"></script>
```

Browser memuat ketergantungan dari jalur import. Jalur relatif dalam modul eksternal dihitung dari lokasi berkas pengimpor. Modul berjalan dalam strict mode dan modul eksternal biasa ditunda sampai HTML selesai diurai. Melayani berkas melalui HTTP menghindari masalah pembatasan sumber saat membuka file lokal secara langsung.

## Kesalahan umum

Nama ekspor, kapitalisasi berkas dan ekstensi yang tidak cocok dapat menghentikan pemuatan. Hindari ketergantungan melingkar saat fungsi hitung mengimpor tampilan yang juga mengimpor fungsi hitung. Letakkan penghubungnya di main agar arah ketergantungan jelas.

## Ringkasan

Pisahkan kode yang berubah karena alasan berbeda. Berikan masukan eksplisit pada fungsi bisnis dan biarkan lapisan tampilan mengurus format serta interaksi halaman.

[Baca pembahasan · Satu rumus untuk dua tampilan](../assessments/16-pembahasan.md)

<button type="button" data-complete="javascript-16">Tandai modul selesai</button>

[Sebelumnya · Penyimpanan dengan localStorage](15-storage.md) · [Roadmap](../roadmap.md) · [Lanjut ke 17 · Pengujian dan debugging](17-testing.md)

# 05 · Fungsi dan nilai kembali

**JavaScript · Dasar · Bacaan 5 menit**

Halaman keranjang dan halaman konfirmasi menghitung diskon dengan cara berbeda. Satu fungsi bersama memungkinkan keduanya memakai rumus dan aturan pembulatan yang sama.

## 1 · Dari masukan ke hasil

```js
function hargaBersih(harga, jumlah, diskon = 0) {
  const subtotal = harga * jumlah;
  return Math.round(subtotal * (1 - diskon));
}
console.log(hargaBersih(15000, 2));      // 30000
console.log(hargaBersih(15000, 2, 0.1)); // 27000
```

Nama dalam deklarasi adalah parameter. Nilai yang diberikan saat pemanggilan disebut argumen. Diskon di sini memakai pecahan, sehingga 0.1 berarti sepuluh persen. Nilai bawaan berlaku saat argumen tidak diberikan atau bernilai undefined.

`return` menghentikan fungsi dan mengirim hasil ke pemanggil. Itu memungkinkan hasil dipakai lagi dalam ekspresi lain.

## 2 · Mencetak dan mengembalikan nilai

```js
function tampilkan(total) {
  console.log(total);
}
const hasil = tampilkan(25000); // 25000
console.log(hasil);             // undefined
```

Tulisan 25000 terlihat karena fungsi mencetaknya. Tanpa return eksplisit, fungsi biasa berakhir dengan nilai undefined. Jika ongkir ditambahkan ke hasil itu, perhitungan menjadi NaN.

## 3 · Fungsi panah dan pemeriksaan awal

```js
const hitungOngkir = berat => {
  if (!Number.isFinite(berat) || berat <= 0) return null;
  return Math.ceil(berat) * 8000;
};
const tambahBiaya = (harga, biaya) => harga + biaya;
console.log(hitungOngkir(1.2));                   // 16000
console.log(hitungOngkir(0));                     // null
console.log(tambahBiaya(27000, hitungOngkir(1))); // 35000
```

`Math.ceil` membulatkan ke atas karena setiap kilogram yang mulai terpakai ditagih penuh. Pemeriksaan awal mengeluarkan data invalid sebelum rumus dijalankan. Fungsi panah dengan satu ekspresi mengembalikan hasil secara implisit. Bila memakai blok kurung kurawal, tulis return untuk mengirim hasil.

## Kesalahan umum

Pemanggil perlu memeriksa null sebelum menjumlahkan ongkir. Dalam penjumlahan numerik, null bisa berubah menjadi nol dan menyamarkan input yang salah sebagai ongkir gratis. Hindari juga memisahkan return dan ekspresi dengan baris baru karena JavaScript dapat mengakhiri pernyataan di sana.

## Ringkasan

Tentukan satuan parameter, hasil yang dijanjikan dan perilaku saat input salah. Pisahkan fungsi perhitungan dari kode yang menampilkan hasil agar rumus mudah dipakai ulang.

[Baca pembahasan · Kontrak harga per unit](../assessments/05-pembahasan.md)

<button type="button" data-complete="javascript-05">Tandai modul selesai</button>

[Sebelumnya · Perulangan dan akumulasi](04-loops.md) · [Roadmap](../roadmap.md) · [Lanjut ke 06 · Array dan urutan data](06-arrays.md)

# 09 · Harga termurah yang tersedia

```js
const penawaran = [
  { nama: "A", harga: 400, tersedia: false },
  { nama: "B", harga: 600, tersedia: true },
  { nama: "C", harga: 500, tersedia: true }
];
const pilihan = penawaran
  .filter(p => p.tersedia)
  .sort((a, b) => a.harga - b.harga)
  .at(0);
console.log(pilihan?.nama ?? "Kosong"); // C
```

Filter menghasilkan array baru sehingga sort tidak mengubah urutan asli. Harga A paling rendah, tetapi stoknya tidak tersedia. Ketika semua penawaran gagal disaring, akses opsional menghasilkan undefined dan label cadangan dipakai.

[Kembali ke 09 · Metode array dan laporan](../modules/09-array-methods.md) · [Roadmap](../roadmap.md)

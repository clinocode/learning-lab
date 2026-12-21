# 18 · Dampak dua penerimaan pada nilai persediaan

Nilai buku dan pensil yang ada di gudang berbeda dari biaya usulan. Tabel ini memakai harga tetap dan mengabaikan pajak serta ongkir.

| Tahap | Buku | Pensil | Nilai fisik |
| --- | --- | --- | --- |
| Awal | 2 × 12500 | 8 × 3000 | Rp49.000 |
| Pesanan dikonfirmasi | 2 × 12500 | 8 × 3000 | Rp49.000 |
| Datang tiga buku | 5 × 12500 | 8 × 3000 | Rp86.500 |
| Semua diterima | 10 × 12500 | 8 × 3000 | Rp149.000 |

```js
const nilaiFisik = data => data.reduce((n, p) => n + p.stok * p.harga, 0);
const gudang = [
  { stok: 10, harga: 12500 },
  { stok: 8, harga: 3000 }
];
console.log(nilaiFisik(gudang));         // 149000
console.log(nilaiFisik(gudang) - 49000); // 100000
```

Selisih akhir sama dengan biaya usulan karena semua pesanan diterima pada harga yang sama, tanpa transaksi lain. Pada penerimaan pertama selisihnya baru Rp37.500. Jika aplikasi sudah menaikkan nilai persediaan sebesar Rp100.000 saat konfirmasi, laporan itu terlalu tinggi sampai barang diterima.

[Kembali ke 18 · Proyek akhir · Inventaris dan pengadaan](../modules/18-final-project.md) · [Roadmap](../roadmap.md)

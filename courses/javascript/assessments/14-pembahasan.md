# 14 · Menampilkan status tanpa mengubah stok

```js
function label(hasil) {
  if (!hasil.ok) return "Stok belum diketahui";
  return hasil.stok === 0 ? "Habis" : "Sisa " + hasil.stok;
}
console.log(label({ ok: true, stok: 0 })); // Habis
console.log(label({ ok: false }));         // Stok belum diketahui
console.log(label({ ok: true, stok: 6 })); // Sisa 6
```

Bentuk sukses menjanjikan stok yang sudah divalidasi. Pemeriksaan pertama melindungi bagian tampilan dari pembacaan properti yang tidak ada. Jika koneksi kembali, aplikasi dapat memuat ulang stok tanpa membuat transaksi koreksi palsu.

[Kembali ke 14 · Penanganan error](../modules/14-errors.md) · [Roadmap](../roadmap.md)

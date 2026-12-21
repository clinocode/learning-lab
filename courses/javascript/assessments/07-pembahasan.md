# 07 · Memindahkan produk tanpa mengubah riwayat

```js
const sebelum = { kode: "B01", lokasi: { rak: "A", lantai: 2 } };
const sesudah = {
  ...sebelum,
  lokasi: { ...sebelum.lokasi, rak: "C" }
};
console.log(sebelum.lokasi.rak);       // A
console.log(sesudah.lokasi.rak);       // C
console.log(sesudah.lokasi.lantai);    // 2
console.log(sebelum.lokasi === sesudah.lokasi); // false
```

Penyebaran bagian dalam mempertahankan lantai. Rak lama tetap A karena lokasi versi baru memiliki identitas berbeda. Pola ini juga berguna untuk membandingkan formulir sebelum dan sesudah diedit.

[Kembali ke 07 · Objek dan referensi](../modules/07-objects.md) · [Roadmap](../roadmap.md)

# 06 · Membatalkan permintaan berdasarkan kode

```js
const antrean = ["P01", "P02", "P03"];
function batalkan(kode) {
  const posisi = antrean.indexOf(kode);
  if (posisi === -1) return false;
  antrean.splice(posisi, 1);
  return true;
}
console.log(batalkan("P09")); // false
console.log(batalkan("P02")); // true
console.log(antrean.join());  // P01,P03
```

Kode P09 tidak ditemukan sehingga daftar tetap utuh. P02 ada di indeks satu dan hanya satu elemen dihapus. Jika ada kode duplikat, indexOf menemukan kemunculan pertama. Gunakan identitas unik agar keputusan pembatalan tidak ambigu.

[Kembali ke 06 · Array dan urutan data](../modules/06-arrays.md) · [Roadmap](../roadmap.md)

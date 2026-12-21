# 15 · Mencegah progres ganda

```js
function tandai(teks, id) {
  const lama = JSON.parse(teks ?? "[]");
  if (!Array.isArray(lama)) throw new TypeError("Daftar rusak");
  return JSON.stringify([...new Set([...lama, id])]);
}
const pertama = tandai(null, "js-01");
const kedua = tandai(pertama, "js-01");
console.log(pertama);         // ["js-01"]
console.log(pertama === kedua); // true
```

Dengan asumsi semua ID sudah divalidasi, menandai modul yang sama dua kali menghasilkan teks yang sama. Fungsi ini murni mengolah data. Pemanggil baru menyimpan hasilnya dengan setItem dan memberi tanda berhasil setelah penulisan sukses.

[Kembali ke 15 · Penyimpanan dengan localStorage](../modules/15-storage.md) · [Roadmap](../roadmap.md)

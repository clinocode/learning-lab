# 17 · Memastikan input buruk benar-benar ditolak

Tes berikut memeriksa jenis error yang diharapkan dan membiarkan error lain terlihat.

```js
function validasi(n) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError("Unit");
  return n;
}
for (const n of [-1, 0.5, "10"]) {
  let ditolak = false;
  try {
    validasi(n);
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
    ditolak = true;
  }
  if (!ditolak) throw new Error("Lolos tanpa validasi");
}
console.log("3 penolakan sesuai"); // 3 penolakan sesuai
```

Fungsi menerima angka yang sudah dikonversi. Karena itu string 10 ditolak pada lapisan ini. Jika aplikasi menerima string dari formulir, tanggung jawab konversi berada sebelum validasi tersebut.

[Kembali ke 17 · Pengujian dan debugging](../modules/17-testing.md) · [Roadmap](../roadmap.md)

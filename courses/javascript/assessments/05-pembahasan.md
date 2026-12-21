# 05 · Kontrak harga per unit

Sebuah vendor memberi diskon 5% ketika jumlah pesanan mencapai sepuluh. Fungsi pertama menentukan tarif, fungsi kedua menghitung rupiah.

```js
const tarif = unit => unit >= 10 ? 0.05 : 0;
function tagihan(harga, unit) {
  return Math.round(harga * unit * (1 - tarif(unit)));
}
console.log(tagihan(10000, 9));  // 90000
console.log(tagihan(10000, 10)); // 95000
```

Masukan dianggap sudah valid. Perubahan ambang cukup dilakukan di `tarif`. Dengan harga tetap, kenaikan dari sembilan ke sepuluh unit hanya menambah Rp5.000 karena potongan berlaku pada seluruh pesanan.

[Kembali ke 05 · Fungsi dan nilai kembali](../modules/05-functions.md) · [Roadmap](../roadmap.md)

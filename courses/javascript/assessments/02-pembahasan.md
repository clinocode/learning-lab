# 02 · Ongkir gratis dan diskon

Diskon hanya berlaku pada harga barang. Ongkir nol harus tetap gratis. Contoh ini mengasumsikan masukan sudah divalidasi dan pembulatan dilakukan sekali pada subtotal setelah diskon.

```js
const harga = Number("12500");
const jumlah = 3;
const ongkir = 0;
const subtotal = harga * jumlah;
const bersih = Math.round(subtotal * 0.9);
console.log(bersih + (ongkir ?? 8000)); // 33750
```

Tiga barang berharga Rp37.500. Diskon sepuluh persen mengurangi Rp3.750. Jika ongkir belum diketahui dan bernilai null, total dengan ongkir cadangan menjadi Rp41.750. Dengan `||`, kedua keadaan menghasilkan tagihan yang sama meskipun salah satunya gratis.

[Kembali ke 02 · Operator dan konversi tipe](../modules/02-operators.md) · [Roadmap](../roadmap.md)

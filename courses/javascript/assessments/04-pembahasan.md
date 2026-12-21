# 04 · Memisahkan barang masuk dan retur

Satu angka negatif kini berarti barang keluar. Menghentikan loop pada angka itu akan menghilangkan transaksi berikutnya.

```js
let masuk = 0;
let keluar = 0;
for (const perubahan of [8, -3, 2, -1]) {
  if (perubahan > 0) masuk += perubahan;
  else keluar += Math.abs(perubahan);
}
console.log(masuk, keluar, masuk - keluar); // 10 4 6
```

`Math.abs` mengubah nilai negatif menjadi besar pengeluaran positif. Selisih enam menunjukkan perubahan bersih. Untuk stok awal 20, stok akhir adalah 26. Perubahan bersih dan saldo akhir perlu diberi nama yang berbeda di laporan.

[Kembali ke 04 · Perulangan dan akumulasi](../modules/04-loops.md) · [Roadmap](../roadmap.md)

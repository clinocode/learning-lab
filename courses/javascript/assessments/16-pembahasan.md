# 16 · Satu rumus untuk dua tampilan

Dengan modul pesanan yang sama, keluaran bisa dipakai untuk laporan maupun label pada halaman tanpa mengubah perhitungan.

```js
import { total } from "./pesanan.js";
const baris = [{ harga: 3000, jumlah: 4 }];
const nilai = total(baris);
console.log("Rp" + nilai);             // Rp17000
console.log(JSON.stringify({ nilai })); // {"nilai":17000}
```

Nilai 17000 terdiri dari barang Rp12.000 dan ongkir Rp5.000. Data numerik tetap tersedia untuk konsumen JSON. Jika fungsi total langsung mengembalikan teks rupiah, laporan perlu mengurai teks lagi sebelum menjumlahkannya.

[Kembali ke 16 · ES Modules dan arsitektur](../modules/16-modules.md) · [Roadmap](../roadmap.md)

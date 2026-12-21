# 07 · Objek dan referensi

**JavaScript · Dasar · Bacaan 5 menit**

Barang punya kode, nama, stok dan lokasi. Jika setiap sifat disimpan di array terpisah, satu perubahan urutan dapat memasangkan harga dengan produk yang salah. Objek menyatukan sifat-sifat itu di bawah nama properti.

## 1 · Mengakses properti

```js
const produk = {
  kode: "B01",
  nama: "Buku",
  stok: 8,
  lokasi: { rak: "A2" }
};
const kolom = "stok";
console.log(produk.nama);       // Buku
console.log(produk[kolom]);    // 8
console.log(produk.lokasi.rak); // A2
console.log(produk.kolom);     // undefined
```

Titik dipakai untuk nama properti yang sudah diketahui. Kurung siku mengevaluasi ekspresi di dalamnya. Karena isi variabel kolom adalah teks stok, `produk[kolom]` memilih properti stok.

## 2 · Data yang mungkin belum tersedia

```js
const barang = { kode: "B02", stok: 0 };
const { kode, stok, satuan = "unit" } = barang;
console.log(kode, stok, satuan);           // B02 0 unit
console.log(barang.lokasi?.rak ?? "Belum ditata"); // Belum ditata
console.log(barang.stok ?? 10);           // 0
```

Destructuring mengambil properti berdasarkan nama. Nilai bawaan berlaku saat nilainya undefined. Operator `?.` berhenti pada bagian yang null atau undefined sehingga akses rak tidak melempar error. `??` kemudian menyediakan teks cadangan sambil mempertahankan angka nol yang sah.

## 3 · Mengapa salinan ikut berubah?

```js
const lama = { stok: 8, lokasi: { rak: "A" } };
const baru = { ...lama, stok: 9 };
baru.lokasi.rak = "B";
console.log(lama.stok, baru.stok);             // 8 9
console.log(lama.lokasi.rak, baru.lokasi.rak); // B B
```

Spread menyalin properti lapisan pertama. Nilai stok berupa angka, sedangkan nilai lokasi berupa referensi objek. Kedua versi masih menunjuk lokasi yang sama. Untuk memperbarui rak secara independen, salin juga objek lokasinya.

## Kesalahan umum

Urutan spread menentukan hasil. `{ stok: 9, ...lama }` bisa memulihkan stok lama karena properti terakhir menang. Dua objek dengan isi sama juga belum tentu lolos `===` karena perbandingan objek memeriksa identitas referensi.

## Ringkasan

Pilih akses titik atau kurung siku berdasarkan asal nama properti. Saat membuat versi baru, salin setiap lapisan objek yang akan diubah.

[Baca pembahasan · Memindahkan produk tanpa mengubah riwayat](../assessments/07-pembahasan.md)

<button type="button" data-complete="javascript-07">Tandai modul selesai</button>

[Sebelumnya · Array dan urutan data](06-arrays.md) · [Roadmap](../roadmap.md) · [Lanjut ke 08 · Scope dan closure](08-closures.md)

# 01 · Variabel dan tipe data

**JavaScript dasar · 45–60 menit · Proyek mini kartu stok**

Gudang mencatat kode barang `"007"` dan stok `"7"`. Setelah tiga unit datang, layar menunjukkan **73**. Kalau semua data diubah jadi angka, kode barang malah kehilangan dua nol. Bagaimana cara menjaga keduanya tetap benar?

Target sesi ini adalah memilih `const` atau `let`, memeriksa tipe dengan `typeof`, dan membedakan data kosong dari nilai nol. Di Learning Lab, setiap blok JavaScript di halaman ini bisa diedit dan dijalankan sendiri. Di GitHub, salin satu blok per percobaan ke konsol browser. Catat prediksi sebelum menekan **Jalankan**.

## 1 · Selidiki angka 73

Prediksi tiga baris keluaran. Mana yang akan berubah kalau tanda kutip pada stok dihapus?

```js
const kode = "007";
const stok = "7";
const masuk = 3;
console.log(kode, typeof kode);
console.log(stok, typeof stok);
console.log(stok + masuk);
```

1. Jalankan sekali tanpa mengubah apa pun.
2. Ubah hanya `"7"` menjadi `7`. Jalankan lagi. Perhatikan baris kedua dan ketiga.
3. Kembalikan tanda kutip. Ganti operasi terakhir menjadi `Number(stok) + masuk`. Cetak `typeof stok` lagi. Apakah data asal ikut berubah?

**Apa yang terjadi?** Variabel memberi nama pada suatu nilai. `=` menyimpan nilai di sebelah kanan ke nama di sebelah kiri. `console.log` menampilkan hasil, sedangkan `typeof` memberi tahu tipe nilai saat itu. Dalam contoh ini, `+` menyambung teks jika salah satu sisi berupa string. Dua number dijumlahkan. `Number(stok)` menghasilkan nilai baru sehingga string asal tetap utuh.

**Uji dugaan.** Kalau stok awal `"12"` dan kiriman 4, prediksi hasil sebelum dan sesudah konversi. Kenapa kode barang tetap perlu tanda kutip?

## 2 · Apa yang boleh berubah?

Satu transaksi memakai harga tetap. Jumlah unit berubah setelah pelanggan mengoreksi pesanan. Tebak apakah kedua total ikut berubah.

```js
const harga = 12500;
let jumlah = 2;
const totalAwal = harga * jumlah;
jumlah = 3;
console.log(totalAwal, harga * jumlah);
```

Ganti `let` dengan `const` lalu jalankan lagi. Cari baris yang memicu error. Kembalikan ke `let` dan ubah jumlah menjadi 4.

- Pakai **const** saat nama itu cukup diberi nilai sekali. Memberi nilai baru ke nama yang sama memicu `TypeError`. Isi objek yang ditunjuk oleh const masih bisa berubah.
- Pakai **let** saat perlu menugaskan ulang nilai. Deklarasikan sekali, lalu gunakan `jumlah = 3` untuk memperbaruinya.
- `totalAwal` menyimpan hasil saat baris tersebut dijalankan. JavaScript tidak otomatis menghitung ulang ekspresi lama.

Keduanya berlaku dalam blok tempat deklarasinya. Saat membaca kode lama, kamu mungkin menemukan `var` yang cakupannya mengikuti fungsi atau lingkup terluar. Untuk latihan ini gunakan const dan let.

## 3 · Kosong, nol, atau belum tahu?

Barang habis, jumlah belum diperiksa, dan pemasok sengaja dikosongkan adalah tiga kondisi berbeda. Prediksi tipe tiap nilai di bawah.

```js
let hasilHitung;
const pemasok = null;
const stok = 0;
const tersedia = stok > 0;
console.log(hasilHitung, typeof hasilHitung);
console.log(pemasok, typeof pemasok);
console.log(stok, typeof stok);
console.log(tersedia, typeof tersedia);
```

| Nilai | Makna yang dipilih untuk aplikasi ini |
| --- | --- |
| `"007"` · string | Teks yang formatnya perlu dipertahankan |
| `0` · number | Stok sudah dihitung dan habis |
| `false` · boolean | Jawaban untuk pertanyaan apakah barang tersedia |
| `undefined` | Variabel sudah dideklarasikan dan belum diberi nilai |
| `null` | Aplikasi sengaja menandai pemasok kosong |

Ada keanehan historis pada `typeof null` yang menghasilkan `"object"`. Gunakan `pemasok === null` untuk mengecek null secara langsung. Operator `===` membandingkan tanpa mengubah tipe.

**Coba lagi.** Ubah stok jadi 1. Ganti `let hasilHitung;` dengan `let hasilHitung = 0;`. Jelaskan perubahan setiap baris menggunakan bahasa sendiri.

## 4 · Debug formulir stok

Melakukan konversi saja belum cukup. Coba masukkan `"0"`, `""`, `"  "`, `"abc"`, `"-1"` dan `"2.5"` satu per satu. Mana yang lolos secara keliru jika satuan hanya boleh bilangan bulat nonnegatif?

```js
const input = "  ";
const unit = Number(input);
console.log(unit, typeof unit);
console.log("Diterima?", unit >= 0);
```

**Misi perbaikan.** Tolak teks kosong dan spasi. Terima nol. Tolak pecahan, angka negatif dan teks yang gagal dikonversi. Input selalu berupa string.

<details>
<summary>Petunjuk 1 · Cek sebelum mengonversi</summary>

Gunakan <code>input.trim() !== ""</code> untuk memeriksa apakah ada isi setelah spasi tepi dibuang. String kosong menjadi nol saat dikonversi.

</details>

<details>
<summary>Petunjuk 2 · Gabungkan syarat</summary>

<code>Number.isSafeInteger(unit)</code> memeriksa bilangan bulat dalam rentang aman JavaScript. Gabungkan tiga syarat dengan <code>&amp;&amp;</code> agar semuanya harus benar. Konversi gagal bisa menghasilkan <code>NaN</code> yang tetap bertipe number.

</details>

## 5 · Proyek mini kartu stok

Tulis solusi dari kode awal berikut. Jaga kode barang tetap utuh. Hitung stok akhir, nilai persediaan dalam rupiah dan status tersedia. Jika kiriman tidak valid, cetak hanya pesan penolakan. Asumsikan stok awal dan harga sudah valid serta nilainya kecil.

```js
const kode = "0042";
const harga = 12500;
const awal = 7;
const kiriman = "3";
// Tambahkan validasi dan perhitungan di sini.
console.log(kode);
```

Gunakan pola `if (valid) { ... } else { ... }` untuk memilih jalur. Uji semua baris, termasuk perubahan stok awal.

| Awal | Kiriman | Hasil yang diharapkan |
| --- | --- | --- |
| 7 | `"3"` | 0042 10 125000 true |
| 0 | `"0"` | 0042 0 0 false |
| 2 | `" 4 "` | 0042 6 75000 true |
| 7 | `""`, `"-2"`, `"1.5"` atau `"abc"` | Kiriman tidak valid |

**Tantangan tambahan.** Bisakah kamu mengonversi kiriman sekali saja dan memakai ulang stok akhir untuk dua hasil lainnya? Jelaskan kapan kamu perlu mengganti salah satu const dengan let.

## 6 · Tes mandiri

Tutup contoh di atas. Beri satu poin per jawaban yang benar beserta alasannya.

1. Apa hasil `"8" + 2` dan `Number("8") + 2`? Sebutkan tipe masing-masing.
2. Pilih deklarasi untuk nomor pesanan `"0009"` yang tetap dan jumlah barang yang akan diperbarui. Mengapa?
3. Setelah `let a = 2; const b = a; a = 5;`, berapa nilai b?
4. Dengan apa kamu membedakan pemasok yang sengaja dikosongkan dari variabel yang belum diberi nilai?
5. Kenapa `typeof Number("abc")` saja tidak cukup untuk memvalidasi stok?

[Bandingkan dengan pembahasan dan solusi proyek](../assessments/01-pembahasan.md)

**Kriteria selesai** — Minimal 4 dari 5 poin dan seluruh kasus proyek lulus. Kalau ada yang meleset, ubah satu input dan jelaskan kenapa hasilnya berubah sebelum mencoba lagi.

<button type="button" data-complete="javascript-01">Tandai modul selesai</button>

## 7 · Ulangi tanpa melihat kode

Tulis satu prediksi yang meleset, penyebabnya, dan percobaan yang membuktikannya. Simpan di catatan sendiri.

- **Besok** — Dari ingatan, jelaskan perbedaan `0`, `"0"`, `false`, `null` dan `undefined`.
- **Hari ke-3** — Terapkan validasi yang sama pada jumlah tiket dengan syarat minimal satu.
- **Hari ke-7** — Bangun ulang kartu stok dengan dua kiriman. Apa yang terjadi jika kiriman kedua tidak valid?

[Kembali ke roadmap](../roadmap.md)

# 01 · Variabel dan tipe data

**JavaScript dasar · Bacaan 10 menit**

Sebuah formulir gudang mengirim kode barang `"007"` dan stok `"7"`. Saat tiga barang datang, aplikasi menampilkan **73**. Padahal stok seharusnya **10**. Mengubah semua kolom menjadi angka juga menimbulkan masalah karena kode barang akan kehilangan dua nol di depan.

Kuncinya ada pada fungsi setiap nilai. Kode barang adalah identitas, sedangkan stok adalah jumlah yang bisa dihitung.

## 1 · Variabel, nilai, dan tipe

Variabel adalah nama yang merujuk ke sebuah nilai. Dalam `const stok = "7"`, kata `const` mendeklarasikan variabel, `stok` adalah namanya, dan `"7"` adalah nilai awalnya. Tanda kutip membuat nilai itu berupa teks atau *string*.

```js
const kode = "007";
const stok = "7";
const masuk = 3;

console.log(kode, typeof kode);    // 007 string
console.log(stok, typeof stok);    // 7 string
console.log(masuk, typeof masuk);  // 3 number
```

`console.log` menampilkan nilai. Operator `typeof` menghasilkan teks yang menjelaskan tipe nilai tersebut. Komentar setelah `//` menunjukkan hasil setiap baris.

JavaScript memiliki tipe dinamis. Nilai yang dirujuk variabel bisa berganti tipe saat diberi nilai baru.

```js
let jumlah = "7";
console.log(typeof jumlah);  // string

jumlah = Number(jumlah);
console.log(typeof jumlah);  // number
```

Pada baris penugasan, JavaScript menghitung sisi kanan dahulu. Fungsi `Number` mengubah teks menjadi angka, lalu `=` menyimpan hasilnya ke variabel yang sama.

## 2 · Kenapa hasilnya 73?

```js
const stok = "7";
const masuk = 3;

console.log(stok + masuk);          // 73
console.log(Number(stok) + masuk);  // 10
console.log(typeof stok);           // string
```

Di baris pertama, operator `+` menggabungkan teks `"7"` dengan representasi teks dari angka 3. Hasilnya adalah string `"73"`. Di baris kedua, kedua sisi sudah berupa angka sehingga hasilnya adalah number `10`.

Baris terakhir menunjukkan perbedaan antara **mengonversi nilai** dan **menyimpan hasil konversi**. Pemanggilan `Number(stok)` menghasilkan angka baru. Variabel asal tetap berisi teks karena tidak ada penugasan ulang.

## 3 · Kapan memakai const dan let?

Gunakan `const` ketika nama variabel cukup diberi nilai sekali. Gunakan `let` ketika kode perlu memberi nilai baru pada nama yang sama.

```js
const harga = 12500;
let jumlah = 2;
const totalAwal = harga * jumlah;

jumlah = 3;
console.log(totalAwal);       // 25000
console.log(harga * jumlah);  // 37500
```

Saat `totalAwal` dibuat, nilai `jumlah` masih 2. Variabel itu menyimpan hasil perhitungan pada saat tersebut. Setelah jumlah berubah, ekspresi yang dihitung ulang memakai nilai terbaru.

Jika `jumlah` dideklarasikan dengan `const`, penugasan `jumlah = 3` memicu `TypeError`. Aturan const berlaku pada penugasan ulang variabel. Properti objek yang disimpan dalam const masih bisa diperbarui.

Kedua deklarasi berlaku di blok tempatnya dibuat, misalnya di dalam kurung kurawal sebuah kondisi. Kode lama juga sering memakai `var`, yang cakupannya mengikuti fungsi atau lingkup terluar.

## 4 · Nol, kosong, dan belum diketahui

| Nilai | Tipe atau jenis nilai | Arti dalam aplikasi gudang |
| --- | --- | --- |
| `"007"` | string | Kode barang dengan format tetap |
| `0` | number | Stok sudah dihitung dan habis |
| `false` | boolean | Barang tidak tersedia |
| `undefined` | undefined | Hasil hitung belum diisi |
| `null` | null | Pemasok sengaja dikosongkan |

```js
let hasilHitung;
const pemasok = null;
const stok = 0;
const tersedia = stok > 0;

console.log(hasilHitung);            // undefined
console.log(pemasok === null);       // true
console.log(typeof pemasok);         // object
console.log(tersedia);               // false
```

Variabel let tanpa nilai awal berisi `undefined` setelah deklarasinya. Di sini pengembang memilih `null` untuk menandai ketiadaan pemasok secara eksplisit. Karena alasan historis, `typeof null` menghasilkan `"object"`. Pemeriksaan langsung `pemasok === null` lebih tepat. Operator `===` membandingkan nilai tanpa mengonversi tipe.

Perbedaan ini memengaruhi laporan. Stok nol bisa masuk daftar barang habis. Stok yang belum diperiksa perlu masuk daftar pengecekan.

## 5 · Konversi dan validasi input

Formulir menerima kiriman dalam unit utuh, termasuk nol. Setiap input berupa string. Konversi menghasilkan nilai numerik, sedangkan validasi menentukan apakah nilai itu bisa diterima.

| Input | Hasil Number | Keputusan |
| --- | --- | --- |
| `"0"` | 0 | Terima |
| `" 4 "` | 4 | Terima |
| `""` atau `"  "` | 0 | Tolak karena kosong |
| `"-1"` | -1 | Tolak karena negatif |
| `"2.5"` | 2.5 | Tolak karena pecahan |
| `"abc"` | NaN | Tolak karena konversi gagal |

```js
const input = "  ";
const unit = Number(input);
const valid = input.trim() !== "" &&
              Number.isSafeInteger(unit) && unit >= 0;

console.log(unit);   // 0
console.log(valid);  // false
```

`trim()` menghapus spasi di tepi teks. Syarat pertama memastikan masih ada isi. Syarat kedua memeriksa apakah hasilnya bilangan bulat dalam rentang aman JavaScript. Syarat terakhir menolak bilangan negatif. Operator `&&` mengharuskan ketiga pemeriksaan bernilai benar.

Pemeriksaan tipe saja bisa menyesatkan. Konversi `Number("abc")` menghasilkan `NaN`, tetapi `typeof NaN` tetap menghasilkan `"number"`.

## Ringkasan

Pertahankan identitas seperti `"007"` dalam bentuk teks. Konversikan jumlah sebelum menjumlahkannya dan periksa input mentah agar kolom kosong tidak dianggap nol. Pilih const atau let berdasarkan kebutuhan penugasan ulang.

[Baca contoh lengkap kartu stok](../assessments/01-pembahasan.md) · [Roadmap](../roadmap.md) · [Lanjut ke 02 · Operator dan konversi tipe](02-operators.md)

<button type="button" data-complete="javascript-01">Tandai modul selesai</button>

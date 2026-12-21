# 01 · Pembahasan dan solusi

[Balik ke modul untuk mencoba dulu](../modules/01-variables.md)

## Hasil eksperimen

1. **Stok.** Output awal adalah `007 string`, `7 string`, kemudian `73`. Setelah konversi, 7 + 3 menghasilkan 10. Untuk kasus kedua, hasilnya string `"124"` dan number `16`. Kode barang dipakai sebagai identitas sehingga nol di depan tetap penting.
2. **Harga.** Total awal tetap 25000. Total baru 37500, atau 50000 untuk empat unit. Jika jumlah dideklarasikan dengan const, baris penugasan ulang gagal sebelum pencetakan.
3. **Nilai kosong.** Empat pasangan yang tercetak adalah `undefined undefined`, `null object`, `0 number` dan `false boolean`. Setelah perubahan, hasil hitung menjadi `0 number`, stok menjadi `1 number` dan tersedia menjadi `true boolean`. Pemasok tetap sama.
4. **Validasi.** Syarat awal keliru menerima string kosong, spasi dan pecahan positif. Teks `"abc"` menjadi NaN, sehingga perbandingan dengan nol menghasilkan false.

## Satu solusi kartu stok

```js
const kode = "0042";
const harga = 12500;
const awal = 7;
const kiriman = "3";
const unit = Number(kiriman);
const valid = kiriman.trim() !== "" &&
              Number.isSafeInteger(unit) && unit >= 0;

if (valid) {
  const akhir = awal + unit;
  const nilai = akhir * harga;
  const tersedia = akhir > 0;
  console.log(kode, akhir, nilai, tersedia);
} else {
  console.log("Kiriman tidak valid");
}
```

Di sini semua nilai dihitung sekali. Jika stok yang sama diperbarui berkali-kali selama sesi, kamu bisa memakai `let stok = awal` lalu `stok = stok + unit` setiap kali ada kiriman valid. Aturan ini menilai nilai numerik, sehingga `"1e2"` juga diterima sebagai 100. Kalau formulir hanya boleh berisi digit desimal, tambahkan pemeriksaan format sebelum konversi.

## Kunci tes mandiri

1. String `"82"` dari penggabungan teks dan number `10` dari penjumlahan angka.
2. `const nomor = "0009"; let jumlah = 1;` menjaga format identitas dan mengizinkan perubahan jumlah.
3. Nilai b tetap 2 karena ekspresi di sebelah kanan dibaca saat penugasan. Mengubah a kemudian tidak memperbarui salinan nilai primitif itu.
4. Cek `pemasok === null` dan `hasilHitung === undefined`. Kedua nilai itu berbeda meskipun keduanya dianggap falsy dalam kondisi.
5. NaN juga bertipe number. Selain tipe, cek isi input, bilangan bulat aman dan batas minimum.

Salah pada soal 1 atau 5? Ulangi eksperimen konversi dan validasi. Soal 2 dan 3 berkaitan dengan penugasan. Untuk soal 4, ulangi eksperimen nilai kosong.

[Kembali ke modul dan catat progres](../modules/01-variables.md)

# 01 · Pembahasan kartu stok

Barang berkode `0042` memiliki stok awal tujuh unit. Gudang menerima tiga unit dengan harga satuan Rp12.500. Kode berikut menggabungkan pemilihan tipe data, validasi, dan perhitungan stok.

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

**Hasil** — `0042 10 125000 true`. Nol di depan kode tetap ada. Tujuh ditambah tiga menghasilkan sepuluh unit, sehingga nilai persediaan menjadi Rp125.000. Karena stok lebih dari nol, status tersedia bernilai `true`.

Jika kiriman berisi spasi saja, kondisi gagal dan cabang `else` hanya mencetak `Kiriman tidak valid`.

Di sini semua nilai dihitung sekali. Jika stok yang sama diperbarui berkali-kali selama sesi, kamu bisa memakai `let stok = awal` lalu `stok = stok + unit` setiap kali ada kiriman valid. Aturan ini menilai nilai numerik, sehingga `"1e2"` juga diterima sebagai 100. Kalau formulir hanya boleh berisi digit desimal, tambahkan pemeriksaan format sebelum konversi.

[Kembali ke Modul 01](../modules/01-variables.md)

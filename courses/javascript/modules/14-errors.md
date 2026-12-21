# 14 · Penanganan error

**JavaScript · Pengembangan aplikasi · Bacaan 5 menit**

Saat pembacaan data gagal, kasir melihat stok nol dan menolak pesanan. Padahal jumlah sebenarnya belum diketahui. Mengganti semua kegagalan dengan nol membuat dua keadaan berbeda tampak sama.

## 1 · Melempar error dengan konteks

```js
function bacaJumlah(teks) {
  if (typeof teks !== "string") throw new TypeError("Input harus teks");
  const n = Number(teks);
  if (!teks.trim() || !Number.isSafeInteger(n) || n < 0) {
    throw new RangeError("Jumlah tidak valid");
  }
  return n;
}
try {
  console.log(bacaJumlah("0"));  // 0
  console.log(bacaJumlah("-2"));
  console.log("Selesai");
} catch (error) {
  console.log(error.name, error.message); // RangeError Jumlah tidak valid
}
```

`throw` memutus jalur eksekusi normal. Panggilan kedua gagal sebelum console.log menerima nilai sehingga baris Selesai dilewati. Error bergerak ke penangan terdekat. Jenis error membantu pemanggil memilih respons yang sesuai.

## 2 · Menunggu kegagalan asinkron

```js
async function muat() {
  let sibuk = true;
  try {
    const data = await Promise.reject(new Error("Koneksi putus"));
    console.log(data);
  } catch (error) {
    console.log(error.message); // Koneksi putus
  } finally {
    sibuk = false;
    console.log(sibuk); // false
  }
}
muat();
```

`finally` berjalan saat keluar dari try atau catch, termasuk ketika ada return. Tempat ini cocok untuk mengembalikan tombol dari keadaan sibuk. Hindari return dari finally karena bisa menimpa hasil atau menyembunyikan error yang masih perlu diteruskan.

## 3 · Menangani kegagalan yang dikenal

```js
function uraikan(teks) {
  try {
    return { ok: true, nilai: JSON.parse(teks) };
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    return { ok: false, alasan: "JSON rusak" };
  }
}
console.log(uraikan("[]").ok);    // true
console.log(uraikan("{").alasan); // JSON rusak
```

Hanya kesalahan sintaks JSON yang diubah menjadi status khusus. Kegagalan lain dilempar kembali supaya penyebab asli tidak hilang. Nilai yang berhasil diurai masih perlu diperiksa bentuknya.

## Kesalahan umum

`try` yang hanya memanggil fungsi async tanpa menunggu Promise biasanya sudah berakhir sebelum penolakan terjadi. Gunakan await di dalam try atau pasang catch pada Promise. Blok catch kosong juga menghilangkan informasi yang dibutuhkan untuk memperbaiki masalah.

## Ringkasan

Tentukan kegagalan yang bisa dipulihkan di tempat, teruskan kegagalan tak dikenal, dan bersihkan keadaan sementara di finally. Jangan gunakan nilai bisnis yang sah sebagai tanda error.

[Baca pembahasan · Menampilkan status tanpa mengubah stok](../assessments/14-pembahasan.md)

<button type="button" data-complete="javascript-14">Tandai modul selesai</button>

[Sebelumnya · Fetch API dan JSON](13-fetch.md) · [Roadmap](../roadmap.md) · [Lanjut ke 15 · Penyimpanan dengan localStorage](15-storage.md)

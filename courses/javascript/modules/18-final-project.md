# 18 · Proyek akhir · Inventaris dan pengadaan

**JavaScript · Studi kasus akhir · Bacaan 10 menit**

Gudang memiliki dua buku dengan target sepuluh dan delapan pensil dengan target lima. Tim pengadaan ingin mengetahui barang yang harus dibeli, total biaya, dan stok setelah sebagian barang datang. Satu kesalahan yang sering terjadi adalah menganggap jumlah yang sudah dipesan sebagai stok fisik.

Studi kasus ini mengikuti satu transaksi dari data awal sampai laporan. Setiap potongan JavaScript di halaman ini melanjutkan potongan sebelumnya. Hasilnya tercantum langsung pada contoh.

## 1 · Model data dan aturan

| Bidang | Arti | Nilai awal untuk buku |
| --- | --- | --- |
| kode | Identitas unik berupa teks | 007 |
| stok | Unit yang benar-benar tersedia | 2 |
| target | Jumlah ideal | 10 |
| dipesan | Unit yang belum diterima | 0 |
| harga | Rupiah per unit | 12500 |

```js
const awal = [
  { kode: "007", nama: "Buku", stok: 2, target: 10, dipesan: 0, harga: 12500 },
  { kode: "012", nama: "Pensil", stok: 8, target: 5, dipesan: 0, harga: 3000 }
];
const kebutuhan = p => Math.max(0, p.target - p.stok - p.dipesan);
console.log(awal.map(kebutuhan).join()); // 8,0
```

`Math.max` membatasi kebutuhan minimum pada nol. Kelebihan tiga pensil tidak mengurangi kebutuhan buku. Contoh mengasumsikan kode unik, nilai awal valid, bilangan bulat kecil dan satu mata uang.

## 2 · Menyusun usulan pembelian

```js
function usulkan(data) {
  return data.map(p => {
    const jumlah = kebutuhan(p);
    return { kode: p.kode, jumlah, biaya: jumlah * p.harga };
  }).filter(b => b.jumlah > 0);
}
const usulan = usulkan(awal);
const total = usulan.reduce((n, b) => n + b.biaya, 0);
console.log(JSON.stringify(usulan));
// [{"kode":"007","jumlah":8,"biaya":100000}]
console.log(total); // 100000
```

Usulan dibuat dari kebutuhan saat ini. Filter menyingkirkan baris nol dan reduce menjumlahkan biaya. Menampilkan usulan tidak mengubah stok. Angka Rp100.000 adalah estimasi komitmen pembelian sebelum pajak atau ongkir.

## 3 · Mengonfirmasi pesanan

```js
function pesan(data, kode, n) {
  const produk = data.find(p => p.kode === kode);
  if (!produk) throw new Error("Kode tidak ditemukan");
  if (!Number.isSafeInteger(n) || n <= 0 || n > kebutuhan(produk)) {
    throw new RangeError("Pesanan tidak sesuai kebutuhan");
  }
  return data.map(p => p.kode === kode
    ? { ...p, dipesan: p.dipesan + n }
    : p);
}
const terbuka = pesan(awal, "007", 8);
console.log(terbuka[0].stok, terbuka[0].dipesan); // 2 8
console.log(usulkan(terbuka).length);              // 0
```

Buku yang tersedia masih dua. Delapan buku dalam perjalanan menutup seluruh kekurangan. Membuat usulan lagi menghasilkan daftar kosong, sehingga pemesanan ganda bisa dihindari pada data lokal terkini.

## 4 · Menerima barang secara bertahap

```js
function terima(data, kode, n) {
  const produk = data.find(p => p.kode === kode);
  if (!produk) throw new Error("Kode tidak ditemukan");
  if (!Number.isSafeInteger(n) || n <= 0 || n > produk.dipesan) {
    throw new RangeError("Jumlah penerimaan tidak valid");
  }
  return data.map(p => p.kode === kode
    ? { ...p, stok: p.stok + n, dipesan: p.dipesan - n }
    : p);
}
const parsial = terima(terbuka, "007", 3);
const selesai = terima(parsial, "007", 5);
console.log(parsial[0].stok, parsial[0].dipesan); // 5 5
console.log(selesai[0].stok, selesai[0].dipesan); // 10 0
console.log(awal[0].stok);                        // 2
```

Perhatikan jumlah stok dan pesanan terbuka. Selama tidak ada transaksi lain, penambahan stok harus sama dengan pengurangan pesanan. Menyalin objek yang berubah membuat data awal tetap bisa dijadikan pembanding.

| Tahap | Fisik | Dalam perjalanan | Perlu dibeli |
| --- | --- | --- | --- |
| Awal | 2 | 0 | 8 |
| Pesanan dikonfirmasi | 2 | 8 | 0 |
| Datang tiga | 5 | 5 | 0 |
| Datang lima lagi | 10 | 0 | 0 |

## 5 · Menangani kegagalan dan memeriksa hasil

```js
try {
  terima(parsial, "007", 6);
} catch (error) {
  if (!(error instanceof RangeError)) throw error;
  console.log(error.message); // Jumlah penerimaan tidak valid
}
const buku = selesai[0];
const cek = [
  total === 100000,
  awal[0].stok === 2,
  parsial[0].stok + parsial[0].dipesan === 10,
  buku.stok === 10 && buku.dipesan === 0,
  selesai[1].stok === 8,
  usulkan(selesai).length === 0
];
console.log(cek.every(Boolean)); // true
```

Penerimaan enam unit ketika hanya lima tersisa akan membuat saldo terbuka negatif. Validasi menghentikan perubahan sebelum pembaruan. Pemeriksaan terakhir mencakup harga, riwayat, barang lain dan kebutuhan setelah transaksi.

## 6 · Dari fungsi menuju aplikasi web

Pada antarmuka, listener submit membaca teks jumlah dan memvalidasi kolom kosong sebelum konversi. Fungsi terima menghasilkan keadaan berikutnya. Tampilan merender data yang sudah berhasil disimpan. Jika penyimpanan gagal, pertahankan keadaan terakhir yang terkonfirmasi dan jelaskan kegagalannya.

| Lapisan | Tanggung jawab | Materi terkait |
| --- | --- | --- |
| Data | Validasi jumlah dan identitas | 01–03 |
| Aturan | Hitung kebutuhan dan ubah saldo | 04–09 |
| Halaman | Formulir, tabel, pesan status | 10–11 |
| Integrasi | Tunggu respons dan tangani penolakan | 12–14 |
| Pemeliharaan | Simpan data, pisahkan modul, uji aturan | 15–17 |

## Kesalahan umum

Dua pengguna bisa membaca sisa pesanan yang sama sebelum salah satunya menyimpan perubahan. Dalam aplikasi bersama, server perlu memeriksa ulang sisa dan memperbarui saldo dalam satu transaksi. Contoh ini membahas alur satu pengguna dengan data di memori.

## Ringkasan

Pesanan mengubah komitmen. Penerimaan memindahkan jumlah yang sama dari komitmen ke stok fisik. Dengan memisahkan dua angka itu, laporan dapat menjelaskan kapan harus memesan, berapa biaya pesanan dan apa yang sudah bisa dipakai.

[Baca pembahasan · Dampak dua penerimaan pada nilai persediaan](../assessments/18-pembahasan.md)

<button type="button" data-complete="javascript-18">Tandai modul selesai</button>

[Sebelumnya · Pengujian dan debugging](17-testing.md) · [Roadmap](../roadmap.md)

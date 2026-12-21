# 15 · Penyimpanan dengan localStorage

**JavaScript · Pengembangan aplikasi · Bacaan 5 menit**

Status sebuah modul berubah menjadi selesai. Setelah halaman dimuat ulang, variabel yang menyimpan status kembali ke nilai awal. Browser menyediakan localStorage untuk data kecil yang perlu bertahan melewati pemuatan ulang.

## 1 · Kunci dan nilai

Contoh berikut mengasumsikan halaman web biasa dengan penyimpanan yang diizinkan. Semua kunci contoh memakai awalan demo agar terpisah dari progres sebenarnya.

```js
const kunci = "demo.lab.v1.jumlah";
localStorage.setItem(kunci, 2);
const nilai = localStorage.getItem(kunci);
console.log(nilai, typeof nilai); // 2 string
localStorage.removeItem(kunci);
console.log(localStorage.getItem(kunci)); // null
```

Web Storage menyimpan string. Jika kunci tidak ada, getItem mengembalikan null. Ini berbeda dari teks `"null"`. Hindari clear() untuk menghapus satu preferensi karena semua kunci localStorage pada origin tersebut ikut terhapus.

## 2 · Menyimpan daftar

```js
const kunciModul = "demo.lab.v1.selesai";
const awal = ["js-01", "js-02"];
localStorage.setItem(kunciModul, JSON.stringify(awal));
const pulih = JSON.parse(localStorage.getItem(kunciModul));
console.log(pulih.includes("js-02")); // true
console.log(pulih === awal);          // false
localStorage.removeItem(kunciModul);
```

Serialisasi mengubah array menjadi teks JSON. Parsing membuat array baru yang isinya sama. Mengubah array di memori sesudah setItem tidak memperbarui simpanan secara otomatis.

## 3 · Membaca data lama

```js
function bacaDaftar(teks) {
  if (teks === null) return [];
  const data = JSON.parse(teks);
  if (!Array.isArray(data) || !data.every(id => typeof id === "string")) {
    throw new TypeError("Format progres tidak sesuai");
  }
  return [...new Set(data)];
}
console.log(bacaDaftar(null).length);            // 0
console.log(bacaDaftar('["A","A","B"]').join()); // A,B
```

Set mempertahankan satu salinan setiap ID. Nomor versi dalam kunci memudahkan perubahan format. Data rusak perlu ditangani saat membaca agar halaman tetap dapat dibuka tanpa langsung menimpa data lama.

## Kesalahan umum

Penyimpanan dapat ditolak oleh pengaturan browser atau gagal karena kuota. Akses dan penulisan perlu ditangani dengan try/catch. localStorage dibatasi oleh origin, yang mencakup skema, host dan port. Dua proyek pada host GitHub Pages yang sama bisa berbagi ruang penyimpanan walau path berbeda. Progres tidak otomatis berpindah perangkat dan bisa hilang saat data browser dihapus.

## Ringkasan

Pilih kunci spesifik, ubah data kompleks menjadi JSON, lalu periksa bentuknya saat dibaca. Bedakan keadaan belum pernah disimpan, gagal dibaca, dan gagal ditulis.

[Baca pembahasan · Mencegah progres ganda](../assessments/15-pembahasan.md)

<button type="button" data-complete="javascript-15">Tandai modul selesai</button>

[Sebelumnya · Penanganan error](14-errors.md) · [Roadmap](../roadmap.md) · [Lanjut ke 16 · ES Modules dan arsitektur](16-modules.md)

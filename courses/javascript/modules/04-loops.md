# 04 · Perulangan dan akumulasi

**JavaScript · Dasar · Bacaan 5 menit**

Laporan gudang berisi tiga pengiriman yang masing-masing membawa 2, 5, dan 3 unit. Jumlah baris berubah setiap hari. Perulangan memisahkan aturan menghitung dari banyaknya baris.

## 1 · Anatomi for

```js
const unit = [2, 5, 3];
let total = 0;
for (let i = 0; i < unit.length; i++) {
  total += unit[i];
  console.log(i, total);
}
// 0 2
// 1 7
// 2 10
```

Daftar dalam kurung siku adalah array. Indeksnya mulai dari nol. `i` diinisialisasi sekali, syarat diperiksa sebelum setiap putaran, lalu `i++` menaikkan indeks setelah badan loop selesai. `total += unit[i]` berarti menambahkan nilai saat ini ke akumulator.

| Indeks | Total sebelum | Tambahan | Total sesudah |
| --- | --- | --- | --- |
| 0 | 0 | 2 | 2 |
| 1 | 2 | 5 | 7 |
| 2 | 7 | 3 | 10 |

Saat i mencapai 3, syarat menjadi false. Jika daftar kosong, badan loop tidak pernah dijalankan sehingga total tetap nol.

## 2 · Mengambil nilai langsung

```js
let diterima = 0;
for (const jumlah of [2, 0, 5, -1, 3]) {
  if (jumlah === 0) continue;
  if (jumlah < 0) break;
  diterima += jumlah;
}
console.log(diterima); // 7
```

`for...of` membaca nilai secara berurutan. `continue` melewati sisa putaran saat ini. `break` menghentikan seluruh loop. Di sini nilai negatif menandai akhir batch, sehingga tiga unit terakhir tidak dibaca. Jika angka negatif berarti retur, aturan pengolahannya harus berbeda.

## 3 · Pengulangan berdasarkan kondisi

```js
let sisa = 12;
let kotak = 0;
while (sisa > 0) {
  sisa -= Math.min(5, sisa);
  kotak++;
}
console.log(kotak, sisa); // 3 0
```

Setiap putaran mengemas paling banyak lima unit. Sisa berkurang dari 12 ke 7, lalu 2, kemudian 0. Berbeda dengan while, `do...while` memeriksa kondisi setelah badan loop sehingga selalu berjalan setidaknya sekali.

## Kesalahan umum

`i <= unit.length` membaca satu posisi terlalu jauh. Menambahkan undefined ke angka dapat menghasilkan NaN. Menaruh `let total = 0` di dalam loop juga menghapus akumulasi sebelumnya. Pada while, pastikan setiap jalur yang mengulang mendekati kondisi berhenti.

## Ringkasan

Gunakan for untuk posisi, for...of untuk nilai, dan while ketika kondisi menentukan akhir proses. Tempatkan keadaan yang harus bertahan di luar loop.

[Baca pembahasan · Memisahkan barang masuk dan retur](../assessments/04-pembahasan.md)

<button type="button" data-complete="javascript-04">Tandai modul selesai</button>

[Sebelumnya · Percabangan dan logika kondisi](03-conditions.md) · [Roadmap](../roadmap.md) · [Lanjut ke 05 · Fungsi dan nilai kembali](05-functions.md)

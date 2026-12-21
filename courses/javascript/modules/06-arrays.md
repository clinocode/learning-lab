# 06 · Array dan urutan data

**JavaScript · Dasar · Bacaan 5 menit**

Tiga permintaan masuk berurutan. Gudang perlu mengetahui permintaan pertama, mengeluarkannya setelah diproses, lalu melihat isi antrean tanpa mengubah catatan sebelumnya. Ketiga kebutuhan ini melibatkan operasi array yang berbeda.

## 1 · Posisi dan panjang

Array menyimpan nilai dalam urutan tertentu. Indeks pertama adalah nol dan indeks terakhir pada array padat adalah panjang dikurangi satu.

```js
const antrean = ["PR-01", "PR-02", "PR-03"];
console.log(antrean.length); // 3
console.log(antrean[0]);     // PR-01
console.log(antrean.at(-1)); // PR-03
console.log(antrean[3]);     // undefined
```

`.at(-1)` menghitung dari belakang. Sebaliknya, `antrean[-1]` mencari properti bernama "-1". Pada array kosong, membaca elemen pertama maupun terakhir menghasilkan undefined.

## 2 · Operasi yang mengubah daftar

```js
const daftar = ["B", "C"];
const panjang = daftar.push("D");
daftar.unshift("A");
const awal = daftar.shift();
const akhir = daftar.pop();
console.log(panjang, awal, akhir); // 3 A D
console.log(daftar.join(", "));    // B, C
```

| Posisi | Tambah | Ambil dan hapus |
| --- | --- | --- |
| Depan | unshift | shift |
| Belakang | push | pop |

Operasi tambah mengembalikan panjang baru. Operasi hapus mengembalikan nilai yang diambil. Deklarasi const tetap sah karena referensi daftar tidak diganti.

## 3 · Salinan dan perubahan

```js
const asal = ["A", "B", "C", "D"];
const cuplikan = asal.slice(1, 3);
const terhapus = asal.splice(1, 2, "X");
console.log(cuplikan.join()); // B,C
console.log(terhapus.join()); // B,C
console.log(asal.join());     // A,X,D
```

`slice` mengambil rentang dari indeks awal sampai sebelum indeks akhir. `splice` menerima posisi awal, jumlah yang dihapus, lalu nilai pengganti. Keduanya menghasilkan B dan C di contoh ini, tetapi hanya splice mengubah array asal.

## Kesalahan umum

`const cadangan = asal` membuat dua nama untuk array yang sama. Gunakan `[...asal]` untuk menyalin lapisan terluar. Jika elemennya objek, kedua array masih merujuk objek yang sama. Periksa juga hasil `indexOf` sebelum memakai splice. Nilai -1 berarti pencarian gagal dan bisa menghapus elemen terakhir secara tidak sengaja.

## Ringkasan

Pisahkan tiga hal ketika membaca sebuah metode array, yaitu nilai kembali, posisi yang terpengaruh dan keadaan daftar sesudahnya.

[Baca pembahasan · Membatalkan permintaan berdasarkan kode](../assessments/06-pembahasan.md)

<button type="button" data-complete="javascript-06">Tandai modul selesai</button>

[Sebelumnya · Fungsi dan nilai kembali](05-functions.md) · [Roadmap](../roadmap.md) · [Lanjut ke 07 · Objek dan referensi](07-objects.md)

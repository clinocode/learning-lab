# 10 · DOM dan tampilan halaman

**JavaScript · Browser dan alur eksekusi · Bacaan 5 menit**

Data stok di JavaScript sudah berubah dari 2 ke 0, tetapi halaman masih menampilkan angka 2. Browser menyimpan struktur halaman dalam Document Object Model (DOM). Mengubah variabel biasa tidak otomatis mengubah simpul di struktur itu.

## 1 · Mencari elemen

Contoh dalam modul ini dibaca berurutan di browser. HTML berikut sudah tersedia ketika skrip berjalan, misalnya karena skrip eksternal dimuat dengan atribut `defer`.

```html
<section id="gudang">
  <p id="jumlah">2</p>
  <ul id="produk"></ul>
</section>
```

```js
const angka = document.querySelector("#jumlah");
console.log(angka.textContent); // 2
console.log(typeof angka.textContent); // string
console.log(document.querySelector("#harga")); // null
```

`querySelector` memilih elemen pertama yang cocok dengan selektor CSS. Tanda pagar memilih ID dan titik memilih kelas. Ketika tidak ada kecocokan, hasilnya null. Mengakses properti pada null memicu TypeError.

## 2 · Memperbarui teks dan kelas

```js
const stok = 0;
angka.textContent = String(stok);
angka.classList.toggle("habis", stok === 0);
console.log(angka.textContent);                 // 0
console.log(angka.classList.contains("habis")); // true
```

Argumen kedua toggle memaksa kelas hadir saat syarat benar dan menghapusnya saat salah. Pemanggilan berulang dengan stok sama menghasilkan keadaan sama. CSS bisa mengatur warna kelas habis, sementara teks tetap menyampaikan jumlah.

## 3 · Membentuk daftar dari data

```js
const daftar = document.querySelector("#produk");
const baris = ["Buku", "Pensil"].map(nama => {
  const item = document.createElement("li");
  item.textContent = nama;
  return item;
});
daftar.replaceChildren(...baris);
console.log(daftar.children.length); // 2
console.log(daftar.firstElementChild.textContent); // Buku
```

`createElement` membuat elemen di memori. `replaceChildren` memasang semua baris sekaligus dan mengganti isi sebelumnya. Spread di pemanggilan ini mengirim masing-masing simpul sebagai argumen terpisah.

## Kesalahan umum

Menambah baris dengan append setiap kali merender dapat menggandakan isi. Untuk nama dari masukan pengguna, pilih textContent agar karakter seperti tanda kurung sudut tampil sebagai teks. `innerHTML` memproses markup sehingga tidak cocok untuk teks mentah dari pengguna.

## Ringkasan

Pilih elemen setelah HTML tersedia, hitung keadaan dari data, lalu perbarui teks, kelas atau daftar. Biarkan fungsi render menerima data yang sama dan menghasilkan tampilan yang konsisten.

[Baca pembahasan · Daftar kosong setelah filter](../assessments/10-pembahasan.md)

<button type="button" data-complete="javascript-10">Tandai modul selesai</button>

[Sebelumnya · Metode array dan laporan](09-array-methods.md) · [Roadmap](../roadmap.md) · [Lanjut ke 11 · Event dan formulir](11-events.md)

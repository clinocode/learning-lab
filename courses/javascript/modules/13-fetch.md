# 13 · Fetch API dan JSON

**JavaScript · Pengembangan aplikasi · Bacaan 5 menit**

Halaman daftar produk menampilkan “kosong” saat server sebenarnya mengembalikan 404. Tiga tahap perlu dibedakan, yaitu memperoleh respons, membaca isi, dan memeriksa apakah bentuk datanya sesuai kontrak.

## 1 · Data JavaScript dan teks JSON

```js
const barang = { kode: "007", stok: 4 };
const teks = JSON.stringify(barang);
console.log(teks);                 // {"kode":"007","stok":4}
console.log(typeof teks);          // string
console.log(JSON.parse(teks).stok); // 4
```

JSON adalah format teks untuk pertukaran data. Nama properti ditulis dengan tanda kutip ganda. JSON tidak memiliki undefined atau fungsi. Menjalankan JSON.parse pada objek yang sudah dibaca dari JSON biasanya menyebabkan error.

## 2 · Membaca respons

```js
async function bacaProduk(url, kirim = fetch) {
  const respons = await kirim(url);
  if (!respons.ok) throw new Error("HTTP " + respons.status);
  const data = await respons.json();
  if (!Array.isArray(data)) throw new Error("Daftar tidak valid");
  return data;
}
const tiruan = async () => new Response('[{"kode":"007","stok":4}]');
bacaProduk("/produk", tiruan).then(rows => console.log(rows.length)); // 1
```

Tanpa argumen kedua, fungsi memakai fetch bawaan. Contoh menggunakan Response tiruan agar hasil tidak tergantung server. Await pertama menunggu respons. Await kedua menunggu isi dibaca dan diurai. `ok` bernilai true untuk status 200 sampai 299.

| Kejadian | Dampak |
| --- | --- |
| 200 dengan `[]` | Daftar valid, belum ada produk |
| 404 dengan halaman HTML | Pemeriksaan status gagal sebelum parsing |
| 200 dengan HTML | Pembacaan JSON gagal |
| 200 dengan `{}` | JSON valid, bentuk daftar salah |
| Jaringan terputus sebelum respons | Promise fetch dapat ditolak |

## 3 · Mengirim data

```js
const opsi = {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ kode: "007", stok: 4 })
};
console.log(opsi.method, typeof opsi.body); // POST string
```

Pemanggilan `fetch("/produk", opsi)` mengirim isi dalam format yang dijelaskan header. Contoh hanya membentuk opsi. Endpoint perlu disediakan oleh layanan API tersendiri. Halaman statis Learning Lab tidak memiliki endpoint penyimpanan ini.

## Kesalahan umum

Respons 204 bisa berhasil tanpa isi sehingga pemanggilan json() tidak sesuai. Baca badan respons satu kali dan simpan hasilnya. Untuk data nyata, validasi juga properti setiap baris sebelum menggunakan harga atau jumlah.

## Ringkasan

Keberhasilan jaringan, status HTTP, format JSON dan bentuk data memiliki pemeriksaan masing-masing. Bedakan kegagalan itu dari daftar valid yang kebetulan kosong.

[Baca pembahasan · Respons berbentuk objek pembungkus](../assessments/13-pembahasan.md)

<button type="button" data-complete="javascript-13">Tandai modul selesai</button>

[Sebelumnya · JavaScript asinkron](12-async.md) · [Roadmap](../roadmap.md) · [Lanjut ke 14 · Penanganan error](14-errors.md)

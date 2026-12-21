# 11 · Event dan formulir

**JavaScript · Browser dan alur eksekusi · Bacaan 5 menit**

Pengguna menekan Enter di kolom jumlah. Validasi yang dipasang hanya pada klik tombol bisa melewatkan jalur pengiriman lain. Event submit pada formulir memberi satu titik untuk menangani pengiriman.

## 1 · Hubungan HTML dan event

```html
<form id="pesan">
  <label>Jumlah <input name="unit" inputmode="numeric"></label>
  <button type="submit">Simpan</button>
  <output id="pesan-status" aria-live="polite"></output>
</form>
```

Contoh JavaScript berikut dibaca setelah formulir tersedia. Event adalah pemberitahuan dari browser. Listener adalah fungsi yang dipanggil ketika pemberitahuan itu terjadi.

```js
const form = document.querySelector("#pesan");
const statusPesan = document.querySelector("#pesan-status");
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const mentah = String(data.get("unit") ?? "").trim();
  const unit = Number(mentah);
  const sah = mentah !== "" && Number.isSafeInteger(unit) && unit > 0;
  statusPesan.textContent = sah ? "Jumlah " + unit : "Jumlah tidak valid";
});
```

| Isi saat submit | Teks pada halaman |
| --- | --- |
| `"03"` | Jumlah 3 |
| `"0"` | Jumlah tidak valid |
| `"2.5"` atau spasi | Jumlah tidak valid |

`preventDefault()` membatalkan pengiriman bawaan sehingga halaman tidak dimuat ulang. Contoh hanya memperbarui tampilan lokal. FormData memakai atribut name sebagai kunci. `inputmode` memberi petunjuk papan ketik dan tetap memerlukan validasi.

## 2 · Waktu terjadinya event

`input` memberi tahu perubahan saat pengguna mengetik. `change` umumnya terjadi saat perubahan dikonfirmasi, misalnya ketika kolom teks kehilangan fokus. `submit` menangani keputusan mengirim formulir.

```js
const kolom = form.elements.namedItem("unit");
kolom.addEventListener("input", event => {
  statusPesan.textContent = "Karakter " + event.target.value.length;
});
// Ketika pengguna mengetik 03, halaman menampilkan Karakter 2.
```

## 3 · Target dan perambatan

`event.target` menunjukkan asal event. `event.currentTarget` adalah elemen tempat listener yang sedang berjalan terpasang. Saat pengguna mengeklik ikon dalam tombol, event klik bisa merambat ke tombol dan wadahnya. Satu listener pada wadah dapat melayani tombol yang ditambahkan kemudian.

## Kesalahan umum

`addEventListener("submit", simpan())` segera memanggil fungsi simpan. Berikan referensi `simpan` jika ia sendiri merupakan listener. Memasang fungsi anonim baru setiap render juga bisa menggandakan respons. Untuk aplikasi dengan server, periksa ulang data di server.

## Ringkasan

Pilih event sesuai tindakan, baca nilai melalui nama kolom, lalu bedakan validasi input dari efek pengiriman. Tampilkan umpan balik di dekat kolom.

[Baca pembahasan · Menghapus baris dengan satu listener](../assessments/11-pembahasan.md)

<button type="button" data-complete="javascript-11">Tandai modul selesai</button>

[Sebelumnya · DOM dan tampilan halaman](10-dom.md) · [Roadmap](../roadmap.md) · [Lanjut ke 12 · JavaScript asinkron](12-async.md)

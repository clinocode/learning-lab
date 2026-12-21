# 10 · Daftar kosong setelah filter

Dengan elemen ul ber-ID produk yang sama seperti pada modul, satu fungsi dapat menangani dua keadaan.

```js
function tampilkan(nama) {
  const daftar = document.querySelector("#produk");
  const isi = nama.length ? nama : ["Belum ada produk"];
  daftar.replaceChildren(...isi.map(teks => {
    const li = document.createElement("li");
    li.textContent = teks;
    return li;
  }));
  console.log(daftar.textContent);
}
tampilkan([]);       // Belum ada produk
tampilkan(["Buku"]); // Buku
```

Setelah data tersedia, baris informasi kosong ikut terganti. Panjang data aplikasi tetap diambil dari array asli karena baris pesan juga dihitung sebagai anak DOM.

[Kembali ke 10 · DOM dan tampilan halaman](../modules/10-dom.md) · [Roadmap](../roadmap.md)

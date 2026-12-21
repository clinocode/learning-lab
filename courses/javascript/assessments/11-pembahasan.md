# 11 · Menghapus baris dengan satu listener

Misalkan tersedia daftar `<ul id="baris"><li>Buku <button data-hapus><span>Hapus</span></button></li></ul>`. Klik bisa mengenai span maupun tombol.

```js
const daftar = document.querySelector("#baris");
daftar.addEventListener("click", event => {
  const tombol = event.target.closest("button[data-hapus]");
  if (!tombol || !daftar.contains(tombol)) return;
  tombol.closest("li")?.remove();
  console.log(daftar.children.length); // 0 setelah klik pertama
});
```

`closest` menelusuri elemen dan leluhurnya sampai menemukan kecocokan. Klik pada teks Buku di luar tombol tidak menghapus baris. Menghapus simpul hanya memengaruhi tampilan. Aplikasi yang menyimpan array produk juga perlu memperbarui array itu agar baris tidak muncul lagi setelah render.

[Kembali ke 11 · Event dan formulir](../modules/11-events.md) · [Roadmap](../roadmap.md)

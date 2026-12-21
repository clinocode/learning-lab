# 12 · Satu sumber harga gagal

Saat dua sumber harga independen tersedia, dashboard bisa menampilkan hasil yang berhasil walaupun satu sumber gagal.

```js
async function bandingkan() {
  const hasil = await Promise.allSettled([
    Promise.resolve(12000),
    Promise.reject(new Error("Vendor tidak merespons"))
  ]);
  for (const entri of hasil) {
    console.log(entri.status === "fulfilled"
      ? entri.value : entri.reason.message);
  }
}
bandingkan();
// 12000
// Vendor tidak merespons
```

Promise.allSettled menunggu seluruh hasil dan menyimpan status tiap entri. Harga termurah yang terlihat hanya mewakili sumber yang merespons. Informasi kegagalan diperlukan agar pengguna tahu perbandingan belum lengkap.

[Kembali ke 12 · JavaScript asinkron](../modules/12-async.md) · [Roadmap](../roadmap.md)

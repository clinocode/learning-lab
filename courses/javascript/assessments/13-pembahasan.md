# 13 · Respons berbentuk objek pembungkus

Sebagian API mengirim daftar dalam properti data. Pemeriksaan array pada objek terluar akan keliru menolak respons ini.

```js
async function ambilKode(respons) {
  if (!respons.ok) throw new Error("HTTP " + respons.status);
  const { data } = await respons.json();
  if (!Array.isArray(data) || !data.every(p => typeof p?.kode === "string")) {
    throw new Error("Format produk salah");
  }
  return data.map(p => p.kode);
}
const r = new Response('{"data":[{"kode":"007"},{"kode":"012"}]}');
ambilKode(r).then(kode => console.log(kode.join())); // 007,012
```

Validasi mempertahankan nol di depan karena kode disyaratkan berupa string. Respons kosong yang sah berupa objek dengan properti data berisi array kosong. Properti yang hilang memberi sinyal perubahan kontrak dan sebaiknya dilaporkan.

[Kembali ke 13 · Fetch API dan JSON](../modules/13-fetch.md) · [Roadmap](../roadmap.md)

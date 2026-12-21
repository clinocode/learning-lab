# 03 · Membaca batas nominal

| Nominal | Status | Alasan |
| --- | --- | --- |
| 0 | Tidak valid | Harus positif |
| 999999 | Otomatis | Di bawah ambang |
| 1000000 | Tinjau | Batas termasuk |
| 1000001 | Tinjau | Melebihi ambang |

Jika satu dokumen tambahan diwajibkan untuk nominal besar, periksa persyaratan itu di dalam cabang tinjauan.

```js
const nominal = 1000000;
const lengkap = false;
const tertahan = nominal >= 1000000 && !lengkap;
console.log(tertahan); // true
```

Nilai tepat satu juta masuk aturan dokumen. Mengganti `>=` dengan `>` hanya mengubah satu titik batas, tetapi titik itulah yang sering luput dari pengujian.

[Kembali ke 03 · Percabangan dan logika kondisi](../modules/03-conditions.md) · [Roadmap](../roadmap.md)

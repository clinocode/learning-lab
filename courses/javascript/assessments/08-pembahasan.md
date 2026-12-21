# 08 · Dua metode dengan satu saldo

```js
function buatSaldo(awal) {
  let sisa = awal;
  return {
    baca: () => sisa,
    ambil: n => {
      if (!Number.isSafeInteger(n) || n <= 0 || n > sisa) return false;
      sisa -= n;
      return true;
    }
  };
}
const rak = buatSaldo(5);
console.log(rak.ambil(3), rak.baca()); // true 2
console.log(rak.ambil(4), rak.baca()); // false 2
```

Kedua fungsi berasal dari satu pemanggilan sehingga berbagi sisa yang sama. Permintaan kedua ditolak sebelum saldo diubah. Memanggil buatSaldo lagi menghasilkan pasangan metode dengan saldo independen.

[Kembali ke 08 · Scope dan closure](../modules/08-closures.md) · [Roadmap](../roadmap.md)

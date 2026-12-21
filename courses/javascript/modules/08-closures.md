# 08 · Scope dan closure

**JavaScript · Dasar · Bacaan 5 menit**

Nomor penerimaan di gudang A dan B harus berjalan sendiri. Satu variabel global membuat kedua gudang berbagi nomor. Sebaliknya, membuat penghitung dari nol pada setiap panggilan selalu menghasilkan satu.

## 1 · Di mana nama dicari?

Scope adalah wilayah tempat sebuah nama bisa diakses. Saat menemukan nama variabel, JavaScript mencari deklarasi terdekat dalam susunan kode tempat fungsi ditulis.

```js
const lokasi = "Pusat";
function baca() {
  return lokasi;
}
{
  const lokasi = "Cabang";
  console.log(lokasi); // Cabang
  console.log(baca()); // Pusat
}
```

Deklarasi dalam blok menutupi nama luar untuk pembacaan langsung di blok itu. Fungsi baca tetap mengacu pada lokasi di luar karena fungsi tersebut dibuat di sana. Perilaku ini disebut *lexical scope*.

## 2 · Fungsi yang membawa akses ke variabel

```js
function buatNomor(awalan) {
  let urutan = 0;
  return function berikut() {
    urutan += 1;
    return awalan + "-" + urutan;
  };
}
const a = buatNomor("A");
const b = buatNomor("B");
console.log(a()); // A-1
console.log(a()); // A-2
console.log(b()); // B-1
```

Closure adalah fungsi bersama aksesnya ke lingkungan leksikal saat dibuat. Meskipun pemanggilan buatNomor sudah selesai, fungsi berikut masih dapat membaca awalan dan memperbarui urutan. Setiap pemanggilan pembuat memiliki lingkungan sendiri.

## 3 · Akses ke nilai terkini

```js
let tarif = 1000;
const hitung = unit => unit * tarif;
console.log(hitung(2)); // 2000
tarif = 1500;
console.log(hitung(2)); // 3000
```

Fungsi mengakses variabel tarif saat dipanggil. Jika tarif perlu terkunci saat pesanan dibuat, terima tarif sebagai parameter fungsi pembuat dan jangan ubah parameter itu lagi.

## Kesalahan umum

Menulis `buatNomor("A")()` berkali-kali membuat penghitung baru setiap kali. Di sisi lain, `const c = a` hanya memberi nama kedua pada penghitung yang sama. Penghitung di memori halaman hilang saat muat ulang, sehingga nomor transaksi bersama lintas pengguna perlu dikelola di server.

## Ringkasan

Untuk memahami closure, telusuri tempat fungsi dibuat, variabel luar yang diakses dan berapa kali fungsi pembuat dipanggil.

[Baca pembahasan · Dua metode dengan satu saldo](../assessments/08-pembahasan.md)

<button type="button" data-complete="javascript-08">Tandai modul selesai</button>

[Sebelumnya · Objek dan referensi](07-objects.md) · [Roadmap](../roadmap.md) · [Lanjut ke 09 · Metode array dan laporan](09-array-methods.md)

# 02 · Operator dan konversi tipe

**JavaScript · Dasar · Bacaan 5 menit**

Subtotal dua buku seharga Rp10.000 sudah benar. Begitu ongkir Rp5.000 dimasukkan, tagihan melonjak menjadi 200005000. Bagaimana satu ekspresi bisa menghitung perkalian dengan benar lalu salah menjumlahkan?

## 1 · Urutan evaluasi

Operator bekerja pada nilai yang disebut operand. JavaScript mengerjakan perkalian sebelum penjumlahan. Tanda kurung membantu menunjukkan bagian yang perlu dihitung dahulu.

```js
console.log(10000 * 2 + 5000);    // 25000
console.log(10000 * (2 + 5000));  // 50020000
console.log(17 % 5);              // 2
```

Pada baris kedua, jumlah unit dan ongkir terlanjur dijumlahkan. Secara sintaks sah, tetapi satuannya berbeda. Operator `%` memberi sisa pembagian. Jika 17 barang dikemas lima per kotak, ada dua barang tersisa setelah tiga kotak penuh.

## 2 · Kapan JavaScript mengubah tipe?

Untuk pasangan string dan number, perkalian mencoba memakai nilai numerik. Penjumlahan bisa menyambung teks. Konversi otomatis ini disebut *type coercion*.

```js
const subtotal = "10000" * "2";
const ongkir = "5000";
console.log(subtotal, typeof subtotal); // 20000 number
console.log(subtotal + ongkir);         // 200005000
console.log(subtotal + Number(ongkir)); // 25000
```

Konversi eksplisit memperjelas maksud. `Number("5.000")` menghasilkan 5 karena titik dibaca sebagai desimal. Pisahkan angka mentah dari format rupiah yang ditampilkan.

## 3 · Perbandingan dan nilai cadangan

```js
console.log("2" == 2);      // true
console.log("2" === 2);     // false
console.log("12" < "3");    // true
console.log(0 || 15000);    // 15000
console.log(0 ?? 15000);    // 0
```

`==` dapat mengubah tipe sebelum membandingkan. `===` mempertahankan perbedaan tipe. Dua string dibandingkan berdasarkan urutan karakter, sehingga karakter pertama `1` mendahului `3`.

`||` memakai nilai kanan saat nilai kiri falsy, termasuk nol dan string kosong. `??` hanya memakai cadangan untuk `null` atau `undefined`. Ongkir gratis bernilai nol perlu dipertahankan.

## Kesalahan umum

`Boolean("false")` menghasilkan true karena stringnya berisi karakter. Jika API mengirim teks status, bandingkan dengan nilai yang disepakati, misalnya `status === "true"`.

## Ringkasan

Periksa urutan operasi, tipe setiap operand dan arti nilai nol. Konversikan data ketika masuk ke perhitungan, lalu format hasilnya untuk tampilan.

[Baca pembahasan · Ongkir gratis dan diskon](../assessments/02-pembahasan.md)

<button type="button" data-complete="javascript-02">Tandai modul selesai</button>

[Sebelumnya · Variabel dan tipe data](01-variables.md) · [Roadmap](../roadmap.md) · [Lanjut ke 03 · Percabangan dan logika kondisi](03-conditions.md)

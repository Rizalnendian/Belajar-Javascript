console.log("=== Variabel Let ===");

// 1. Variabel let
let nama = "Rizal Nendian";

// Menampilkan data
console.log(nama);

// let dapat diubah nilainya
nama = "Tony Stark";
console.log(nama);

// perilaku let
let namaBelakang = "Nendian";
{
  let namaBelakang = "Rezkita";
  console.log(namaBelakang); //menampilkan variabel namaBelakang yang ada di dalam scope saja
}
console.log(namaBelakang); //menampilkan variabel namaBelakang yang ada di luar scope saja

console.log("=== Variabel var ===");
// 2. Variabel dengan var
var namaDepan = "Rizal";
console.log(namaDepan);
namaDepan = "Nendian";
console.log(namaDepan);

// perilaku dari var
var namaTengah = "Nendian";
{
  var namaTengah = "Nendians";
  console.log(namaTengah); //Ini akan memunculkan data variabel namaTengah yang ada di dalam scope
}
console.log(namaTengah); //Ini akan tetap memunculkan data variabel namaTengah yang ada di dalam scope

// kasus khusus
// tanpa keyword otomatis jadi var
gorengan = "Bala-bala";
//ini namanya scope
{
  gorengan = "Combro";
}
console.log(gorengan);

console.log("=== Variabel const ===");
// const atau constanta
const TL = "25 Mei 2000"; //tidak bisa di rubah di bawah ini
console.log(TL);

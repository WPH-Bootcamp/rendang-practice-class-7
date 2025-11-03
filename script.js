'use strict';

// Karakter (huruf, kata, kalimat, paragraf)
let karakter = `I'm learning JavaScript!`;

// Numerik (bilangan bulat, pecahan)
let angka_sepuluh = 10;
let angka_sepuluh_dua = 10.5;
angka_sepuluh = 20;

const phi = 3.14;

// Boolean (true/false)
let isActive = true;
isActive = false;

// Null dan Undefined
let dataKosong = null;
let dataTidakTerdefinisi;

let nama = "Fauzi";
let profesi = "Developer";
let alamat = "Bandung";

console.log(`Nama saya ${nama}, saya seorang ${profesi} dari ${alamat}.`);

// Objek (key - value)
let orang = {
    nama: "Fauzi",
    profesi: "Developer",
    alamat: "Bandung"
};
console.log(orang.nama);

let namaHewan = ["Kucing", "Kodok", "Burung"];

console.log(namaHewan[0]);

let katakan_hello = function (kondisi) {
    return `Selamat, ${kondisi}!`;
}

console.log(katakan_hello("pagi"));
console.log(katakan_hello("siang"));
console.log(katakan_hello("malam"));

// INPUT -> PROCESSING -> OUTPUT

// Built-in Functions
const str = "123";
console.log(typeof str); // "string"
const num = Number(str); // Mengonversi String ke Number
console.log(typeof num); // "number"

const hasil1 = "5" + "3"; // "53"
const hasil2 = 5 + 3; // 8
const hasil3 = 10 % 8; // 2 (modulus)

// shortcut, shorthand
hasil2 = hasil2 + 2;
hasil2 += 2;
hasil2++; // hasil2 = hasil2 + 1
hasil2--;

// Kondisional
// if else
// Jika aku umurnya lebih dari 18 tampilkan "boleh buat KTP"
let umur = 18;
if (umur >= 18) {
    console.log("Boleh buat KTP");
} else {
    console.log("Belum boleh buat KTP");
}

// tenary operator
let statusKTP = (umur >= 18) ? "Boleh buat KTP" : "Belum boleh buat KTP";
console.log(statusKTP);
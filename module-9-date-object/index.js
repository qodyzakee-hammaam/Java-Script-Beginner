/*  DATE OBJECT */

// tanggal dan waktu saat ini
let now = new Date();

// dengan string
let staticdate = new Date("July 23, 2025 12:00:12");
// console.log(staticdate)

// dengan parameter
let custom = new Date(2025, 12, 23, 8, 0);
// console.log(custom);

// ambil informasi date
let sek = new Date();
// console.log(sek.getFullYear());
// console.log(sek.getMonth());
// console.log(sek.getDate())
// console.log(sek.getHours())
// console.log(sek.getMinutes())
// console.log(sek.getSeconds())

// mengatur tanggal dan waktu
// let day = new Date()
// day.setFullYear(2026)
// day.setMonth(0)
// day.setDate(10)
// console.log(day)

// perhitungan waktu
let start = new Date(2025, 12, 23, 8, 0);
let end = new Date(2026, 0, 1, 8, 0);
let diff = end - start;
let difin = diff/(10000 * 3600 * 24);
console.log(difin);
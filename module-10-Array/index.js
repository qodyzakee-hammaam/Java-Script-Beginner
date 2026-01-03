/* ARRAYY */

// Membuat array
let buah = ["apel","anggur", "pisang"];
// console.log(buah)

// New Array
let num = new Array(1,2,3,4,5)
// console.log(num)

//  Mengakses Element
console.log(buah[0]);
console.log(buah[1]);

//  Menambah atau Ubah Element
buah[3] = "mangga";
buah[0] = "jeruk";
console.log(buah);

// Manipulasi Array
let abp = [1,2,3,4,5];
// abp.push(6) // taro paling belakang
// abp.pop() // apus paling belakang
// abp.shift() // apus paling depan
// abp.unshift(1) // taro paling depan
// console.log(abp)

let abc = [6,7,8,9,10];
let gabung = abp.concat(abc);
// console.log(gabung);
gabung.splice(0,4,12);
let pp = gabung.indexOf(12);
// let pop = ;
console.log(gabung.includes(10))
// console.log(gabung.slice(1,9))

// Matrix
let Matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
]
console.log(Matrix)
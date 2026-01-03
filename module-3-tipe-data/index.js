/* Primitive Tipe Data*/

// String
const nama = 'Bodayy';
const negara = 'Indonesia';
const domisili = `${nama} bandung`;

// Number
const umur = 19;

// Boolean
const isMarried = true;

// Undifine
let x;

// null
const isnull = null

//  symbol
const symbol = symbol("Deskripsi 1")

// Big int
let Bigint = 123n

/* Reference Tipe Data*/

// Object
const orang = {
    nama: "Bodayy",
    umur: "19",
    negara: "Indonesia"
}

// Array
const hobby = ["olahraga", "Game", "Tidur" ]

// Fungtion
function sayHello(){
    return "Errorrrrr"
}

const ouput = sayHello();
console.log(ouput, typeof ouput)


/* Perbedaan Primitive Reference Tipe Data*/

// Primitive
let a = 10;
let b = a;
a = 20;

// Reference
let obj2 = {nama: "Bodayy",umur: 40}
let obj3 = obj2
obj2.umur = 19

console.log(obj2)
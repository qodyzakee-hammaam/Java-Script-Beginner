// /* Strings */

// // Membuat String
// let singleQ = 'Hayy';
// let doubleQ = "Hayy";
// let backtics = `Hayy`;

// // Akses Indeks Strings
// let str = 'javaaaaScripttt';
// console.log(str[2])

// // Properti dan Methods
// console.log(str.length);
// console.log(str.toUpperCase());
// console.log(str.toLowerCase());

// let tess = '         Java bujettttttt       '
// console.log(tess);
// console.log(tess.trim());

// Manipulasi Strings

// let first = 'qody';
// let last = 'zakee';
// // let sil = first + ' ' +  last
// let sil = `${first} ${last}`
// console.log(sil)

// Mengambil bagian strings
// let text = "JavaScript";
// console.log(text.slice(1,4))

// Megganti bagian strings
// let text1 = "Java, Script";
// let rep = text1.replace('Java', 'ooooooooooo')
// console.log(text1.replace('Java', 'ooooooooooo'));

// const array = ['a', 'b', 'c', 'd']
// console.log(array.join('--> '))

// const array = 'a-b-c-d';
// console.log(array.split('-', 4));

// Pencarian dalam strings
let kata = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Aut voluptate adipisci asperiores recusandae in id amet ea unde quo at exercitationem blanditiis nemo quas laboriosam similique, nihil harum doloribus. Ullam?"
let idx = kata.indexOf("dolor") // depan
let lastidx = kata.lastIndexOf("dolor") // belakang
let ada = kata.includes("Lorem") // cari kata true or false 
console.log(idx, lastidx, ada)
/* LOOP */

// For
// for (let i = 1; i <=5; i++ ) {
//     console.log(`iterasi for ke-${i}`)
// }

// While
// let y = 1;
// while (y <=5){
//     console.log(`iterasi whlie ke-${y}`)
//     y++ // atau y = y + 1 (sama saja)
// }

// Do-while
// let doWhile = 1
// do{
//     console.log(`iterasi dowhile ke-${doWhile}`)
//     doWhile++
// } while(doWhile <= 5)

// For-in Loop
// const objek = {
//     nama: "qody",
//     umur: "19"
// }
// for (let properti in objek){
//     console.log(properti)
//     console.log(objek[properti])
// }

// For-off Loop
// let sum = 0
// const arr = [1,2,3,4,5,];
// for (let tampil of arr){
//     // console.log(tampil)
//     sum += tampil
// }
// console.log(sum)

// Tugas
for (let i = 1; i <= 10; i++){
    if (i == 5){
        continue;
    }
    console.log(`Iterasi ke-${i}`)
}
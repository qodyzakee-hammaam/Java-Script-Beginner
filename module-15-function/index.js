/* Fungtion */

// Membuat function
function sapaPengguna(nama){
    console.log(`Halo, ${nama}...`)
    console.log("Halo,", nama, "!")
}
sapaPengguna("ckckckck")

// function argumen dan parameter
function sum(a,b){
    console.log(a+b);
}
sum(2,8)

//  Return Statement
function tambah(a,b){
    return a+b
}
console.log(tambah(4,5));

function kuadrat(x){
    if (x > 0){
        return x**2
    }
    return "angka negatif tidak di pangkatkan!!"
}
let kuadratIsi = kuadrat(-7)
console.log(kuadratIsi)

// Tugass
function kali(a,b){
    return a*b;
}
let kali2 = kali(2,10);
console.log(kali2);
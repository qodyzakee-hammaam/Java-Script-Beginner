/* IF ELSE STATEMENT */

// Sintask Dasar
let ab = 12;
if (ab >= 10) {
    console.log('kecil')
} else {
    console.log('besar')
}

// if-else if
let skor = 85;
if (skor >= 90) {
    console.log('Grade : A')
}else if(skor >= 80){
    console.log('Grade : B')
}else if(skor >= 70){
    console.log('Grade : C')
}else if(skor >= 60){
    console.log('Grade : D')
}else if(skor >= 50){
    console.log('Grade : E')
}else {
    console.log('Grade : F')
}



// if-nested if
let num = 10;
if (num >= 0) {
    if (num % 2 == 0) {
        console.log('Genap')
    } else {
        console.log('Ganjil')
    }
} else {
    console.log('negatif')
}
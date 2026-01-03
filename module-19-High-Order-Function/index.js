/* HIGH ORDER FUNCTION */

// High-order functions
function selesaikanTugas(tugas, callBack){
    console.log('menyelesaikan Tugas:' + tugas);
    callBack()
}
function tugasSelesai() {
    console.log('Tugas Selesai');
}
selesaikanTugas("Learn Java Script", tugasSelesai)

// Callback Function
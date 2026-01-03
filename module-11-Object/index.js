/* OBJECT */

// membuat object
    // Literal
let mobil = {
    merk: 'lambo',
    model: 'sport',
    tahun: '2022'
}
// console.log(mobil)

    // Konstruktor
let sendal = new Object();
sendal.merkk = "swallow"
sendal.ukuran = "43"
sendal.bahan = "karet"
// console.log(sendal)

let mahasiswa = {
    nama: 'Qoday133',
    umur: '19',
    jurusan: 'TI',
    "no tlp": '+62..'
}
// Mengakses properti
    // notasi titik
console.log(mahasiswa.nama)
    // Bracket "untuk karakter istimewa kayak symbol"
console.log(mahasiswa['no tlp'])

// menambah dan mengubah properti
    // menambah
mahasiswa.alamat = 'Cileungsi';
console.log(mahasiswa)
    // mengubah
mahasiswa.nama = 'Qody'
console.log(mahasiswa)

    // menghapus
delete mahasiswa["no tlp"]
console.log(mahasiswa)

    // nested (object dalam object)
let universitas = {
    nama: 'UPM',
    fakultas: {
        nama: 'FIR',
        jurusan: 'TI'
    }
};
console.log(universitas)

// Destruktor obj
let {nama,umur,jurusan} = mahasiswa;
console.log(nama,jurusan,umur)
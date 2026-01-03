/* SWITCH CASE */

// Dasar
const hari = 1;
let nama;
// switch (hari) {
//     case 1:
//         nama = 'Senin'
//         break;
//     case 2:
//         nama = 'Selasa'
//         break;
//     case 3:
//         nama = 'Rabu'
//         break
//     case 4:
//         nama = 'Kamis'
//         break;
//     case 5:
//         nama = 'Jumat'
//         break;
//     case 6:
//         nama = 'Sabtu'
//         break;
//     case 7:
//         nama = 'Minggu'
//         break;
//     default:
//         console.log('Tidak Valid')
// }
// console.log(nama)

// Tanpa Break
// switch (hari) {
//     case 1:
//         nama = 'Senin'
//         console.log('Senin');
//     case 2:
//         nama = 'Selasa'
//         console.log('Selasa');
//     case 3:
//         nama = 'Rabu'
//         console.log('Rabu')
//     case 4:
//         nama = 'Kamis'
//         console.log('Kamis');
//     case 5:
//         nama = 'Jumat'
//         console.log('Jumat');
//     case 6:
//         nama = 'Sabtu'
//         console.log('Sabtu');
//     case 7:
//         nama = 'Minggu'
//         console.log('Minggu');
//     default:
//         console.log('Tidak Valid')
// }
// console.log(nama)

// Dengan expresi atau operasi
let nilai = 100;
switch (true){
    case nilai >= 90:
    console.log('Grade :  A')
    break;
        case nilai >= 80:
    console.log('Grade :  B')
    break;
        case nilai >= 70:
    console.log('Grade :  C')
    break;
        case nilai >= 60:
    console.log('Grade :  D')
    break;
        case nilai >= 50:
    console.log('Grade :  E')
    break;
    default:
        console.log('Grade : F')
}

// Tugass
const Bulan = 8;
let namabulan;
switch (Bulan) {
    case 1:
        namabulan = 'Januari'
        break;
    case 2:
        namabulan = 'Febuari'
        break;
    case 3:
        namabulan = 'Maret'
        break;
    case 4:
        namabulan = 'April'
        break;
    case 5:
        namabulan = 'Mei'
        break;
    case 6:
        namabulan = 'Juni'
        break;
    case 7:
        namabulan = 'Juli'
        break;
    case 8:
        namabulan = 'Agustus'
        break;
    case 9:
        namabulan = 'September'
        break;
    case 10:
        namabulan = 'Oktober'
        break;
    case 11:
        namabulan = 'November'
        break
    case 12:
        namabulan = 'Desember'
        break;
    default:
        console.log('Tidak Valid')
}
console.log(namabulan)

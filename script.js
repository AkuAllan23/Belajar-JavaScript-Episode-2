// ini adalah tipe data

let DataString = "MAINAN";
console.log(DataString);
console.log("kata", DataString, "adalah kata yang menggunakan tipedata", typeof DataString);

let DataNumber = 3.14;
console.log(DataNumber);
console.log("angka dari", DataNumber, "adalah angka yang menggunakan tipedata", typeof DataNumber);

let DataBollean = false; // bisa juga true atau (0 = false, 1 = true )
console.log(DataBollean);
console.log(DataBollean, "Adalah tipe data dari", typeof DataBollean)

DataString = 2;
console.log(DataString);
console.log("kata", DataString, "adalah kata yang menggunakan tipedata", typeof DataString, "data ini telah di ubah dari DataString");

// data kosong
let DataKosong;
console.log(DataKosong); // undefined
console.log("Data dari", typeof DataKosong, "Adalah data kosong yang tidak ada jenis tipe datanya")


let dataNaN = Math.sqrt(-1);
console.log(dataNaN);
console.log("Kenapa NaN? Karena", dataNaN, "adalah data yang bukan number (Not a Number)")
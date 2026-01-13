//! Outer loop untuk nilai 1-5
for (let nilai = 1; nilai <= 5; nilai++) {
    //! Inner loop untuk pangkat 1-3
    for (let pangkat = 1; pangkat <= 3; pangkat++) {
        //! Menghitung hasil perpangkatan menggunakan Math.pow
        const hasil = Math.pow(nilai, pangkat);
        //! Menampilkan format
        console.log(`${nilai} pangkat ${pangkat} = ${hasil}`);
    }
    console.log("===================");
}
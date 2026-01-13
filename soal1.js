//! Looping dari 1 hingga 20
for (let bilangan = 1; bilangan <= 20; bilangan++) {
    console.log(`Bilangan: ${bilangan}`);
    
    //! IF, ELSE, ELSE IF pertama: Untuk mengecek ganjil atau genap
    if (bilangan % 2 !== 0) {
        console.log(`${bilangan} merupakan bilangan Ganjil`);
    } else {
        console.log(`${bilangan} merupakan bilangan Genap`);
    }
    
    //! IF, ELSE, ELSE IF kedua: Mengecek pembagian
    if (bilangan % 4 === 0 && bilangan % 6 === 0) {
        console.log(`${bilangan} habis dibagi dengan angka 4 dan 6`);
    } else if (bilangan % 4 === 0) {
        console.log(`${bilangan} habis dibagi dengan 4`);
    } else if (bilangan % 6 === 0) {
        console.log(`${bilangan} habis dibagi dengan 6`);
    } else if (bilangan % 3 === 0 || bilangan % 5 === 0) {
        console.log(`${bilangan} habis dibagi dengan angka 3 atau 5`);
    } else {
        //! console.log(`${bilangan}`);
    }
    
    console.log("=================================");
}
//! Array untuk menyimpan nilai 5 semester
const nilaiSemester = [85, 95.20, 67.75, 78, 75];

//! Menghitung total nilai
let totalNilai = 0;
for (let i = 0; i < nilaiSemester.length; i++) {
    totalNilai += nilaiSemester[i];
}

//! Menghitung rata-rata
const rataRata = totalNilai / nilaiSemester.length;

//! Menentukan grade berdasarkan rata-rata
function tentukanGrade(rataRata) {
    if (rataRata >= 90 && rataRata <= 100) {
        return 'A';
    } else if (rataRata >= 80 && rataRata < 90) {
        return 'B';
    } else if (rataRata >= 75 && rataRata < 80) {
        return 'C';
    } else if (rataRata >= 60 && rataRata < 75) {
        return 'D';
    } else {
        return 'E';
    }
}

//! Menentukan grade
const gradeAkhir = tentukanGrade(rataRata);

//! Print hasil
console.log("Nilai semester Gabriel: " + nilaiSemester.join(", "));
console.log("Rata-rata nilai: " + rataRata.toFixed(2));
console.log("Grade akhir: " + gradeAkhir);
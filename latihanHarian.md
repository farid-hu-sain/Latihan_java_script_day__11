# 🎯 *TUGAS LATIHAN*

## *📝 SOAL 1: Kelola Nilai Mahasiswa*

### *Data yang diberikan:*

javascript
const mahasiswa = {
    alice: { math: 85, english: 90, science: 88 },
    bob: { math: 78, english: 85, science: 82 },
    carol: { math: 92, english: 89, science: 94 }
};



### *Yang harus dikerjakan:*

1. *Extract semua nama mahasiswa* menggunakan Object.keys()
2. *Hitung rata-rata nilai setiap mahasiswa* menggunakan Object.values() dan reduce()
3. *Loop semua mahasiswa* menggunakan Object.entries() dan destructuring
4. *Gabungkan dengan data baru* menggunakan spread operator:

javascript
const dataTambahan = { david: { math: 88, english: 91, science: 85 } };



### *Expected Output:*

javascript
// 1. Nama mahasiswa: ["alice", "bob", "carol"]
// 2. alice rata-rata: 87.67, bob rata-rata: 81.67, carol rata-rata: 91.67
// 3. alice: math=85, english=90, science=88 (dst...)
// 4. Object gabungan dengan 4 mahasiswa



***
## *📝 SOAL 2: Sistem Playlist Murottal*
### *Data yang diberikan:*

javascript
const playlist = [
    { judul: "Al-Fatihah", qari: "Mishary Rashid", durasi: 42, juz: 1 },
    { judul: "Al-Baqarah", qari: "Abdul Rahman As-Sudais", durasi: 7380, juz: 1 },
    { judul: "Ar-Rahman", qari: "Saad Al-Ghamdi", durasi: 810, juz: 27 },
    { judul: "Al-Mulk", qari: "Maher Al Muaiqly", durasi: 540, juz: 29 }
];


### *Yang harus dikerjakan:*

1. *Filter murottal Juz 1* menggunakan filter() dan destructuring
2. *Hitung total durasi semua murottal* menggunakan reduce()
3. *Buat list "Surat - Qari"* menggunakan map() dan destructuring
4. *Cari murottal terpanjang* menggunakan reduce()
5. *Tambah murottal baru di awal* menggunakan spread operator

### *Expected Output:*

javascript
// 1. [Al-Fatihah dan Al-Baqarah dari Juz 1]
// 2. Total: 8772 detik (146.2 menit atau 2.44 jam)
// 3. ["Al-Fatihah - Mishary Rashid", "Al-Baqarah - Abdul Rahman As-Sudais", ...]
// 4. Al-Baqarah (7380 detik atau 123 menit)
// 5. Array dengan murottal baru di posisi pertama



***

## *📝 SOAL 3: Pengeluaran Mingguan*

### *Data yang diberikan:*

javascript
const pengeluaran = [
    { hari: "Senin", kategori: "makan", jumlah: 25000 },
    { hari: "Senin", kategori: "transport", jumlah: 15000 },
    { hari: "Selasa", kategori: "makan", jumlah: 30000 },
    { hari: "Selasa", kategori: "hiburan", jumlah: 50000 },
    { hari: "Rabu", kategori: "makan", jumlah: 20000 }
];



### *Yang harus dikerjakan:*

1. *Total pengeluaran semua* menggunakan reduce() dan destructuring
2. *Group berdasarkan kategori* menggunakan reduce() dan spread
3. *Pengeluaran per hari* menggunakan reduce()
4. *Cari pengeluaran terbesar* menggunakan reduce()
5. *Filter pengeluaran >= 25000* menggunakan filter()

### *Expected Output:*

javascript
// 1. Total: Rp 140.000
// 2. { makan: 75000, transport: 15000, hiburan: 50000 }
// 3. { Senin: 40000, Selasa: 80000, Rabu: 20000 }
// 4. { hari: "Selasa", kategori: "hiburan", jumlah: 50000 }
// 5. [3 pengeluaran >= 25000]



***

## *📝 SOAL 4: Kontak Telepon*

### *Data yang diberikan:*

javascript
const kontakLama = { mama: "08123456789", papa: "08987654321" };
const kontakBaru = [["adik", "08111222333"], ["kakak", "08444555666"]];



### *Yang harus dikerjakan:*

1. *Gabungkan kontak lama dan baru* menggunakan spread dan Object.fromEntries()
2. *Extract semua nomor telepon* menggunakan Object.values()
3. *Buat format tampilan* menggunakan Object.entries() dan map()
4. *Tambah prefix +62* menggunakan destructuring dan spread

### *Expected Output:*

javascript
// 1. { mama: "08123456789", papa: "08987654321", adik: "08111222333", kakak: "08444555666" }
// 2. ["08123456789", "08987654321", "08111222333", "08444555666"]
// 3. ["Mama: 08123456789", "Papa: 08987654321", ...]
// 4. Semua nomor dengan prefix +62



***

## *📝 SOAL 5: Sistem Penilaian Kelas*

### *Data yang diberikan:*

javascript
const nilaiKelas = [
    { nama: "Alice", tugas: [80, 85, 90], uts: 88, uas: 92 },
    { nama: "Bob", tugas: [75, 80, 85], uts: 82, uas: 86 },
    { nama: "Carol", tugas: [90, 95, 88], uts: 91, uas: 89 }
];



### *Yang harus dikerjakan:*

1. *Hitung rata-rata tugas setiap siswa* menggunakan spread dan reduce()
2. *Hitung nilai akhir* (tugas 30%, UTS 30%, UAS 40%) menggunakan destructuring
3. *Filter siswa yang lulus* (nilai akhir >= 80) menggunakan filter()
4. *Cari siswa terbaik* menggunakan reduce()
5. *Buat laporan* menggunakan map() dan destructuring

### *Expected Output:*

javascript
// 1. Alice: 85, Bob: 80, Carol: 91
// 2. Alice: 88.5, Bob: 82.3, Carol: 90.1
// 3. [Semua siswa lulus]
// 4. Carol (nilai akhir tertinggi)
// 5. ["Alice: 88.5 (Lulus)", "Bob: 82.3 (Lulus)", "Carol: 90.1 (Lulus)"]

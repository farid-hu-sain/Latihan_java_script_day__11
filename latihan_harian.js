// // 1
// const mahasiswa = {
//   alice: { math: 85, english: 90, science: 88 },
//   bob: { math: 78, english: 85, science: 82 },
//   carol: { math: 92, english: 89, science: 94 }
// };

// //  Extract semua nama mahasiswa
// const namaMahasiswa = Object.keys(mahasiswa);
// console.log("1. Nama mahasiswa:", namaMahasiswa);

// //  Hitung rata-rata nilai setiap mahasiswa
// for (let [nama, nilai] of Object.entries(mahasiswa)) {
//   const avg =
//     Object.values(nilai).reduce((total, n) => total + n, 0) /
//     Object.values(nilai).length;
//   console.log(`2. ${nama} rata-rata: ${avg.toFixed(2)}`);
// }

// //  Loop semua mahasiswa dengan Object.entries dan destructuring
// for (let [nama, nilai] of Object.entries(mahasiswa)) {
//   const { math, english, science } = nilai;
//   console.log(
//     `3. ${nama}: math=${math}, english=${english}, science=${science}`
//   );
// }

// //  Gabungkan dengan data baru
// const dataTambahan = { david: { math: 88, english: 91, science: 85 } };
// const gabungan = { ...mahasiswa, ...dataTambahan };
// console.log("4. Object gabungan:", gabungan);

// // 2.
// const playlist = [
//     { judul: "Al-Fatihah", qari: "Mishary Rashid", durasi: 42, juz: 1 },
//     { judul: "Al-Baqarah", qari: "Abdul Rahman As-Sudais", durasi: 7380, juz: 1 },
//     { judul: "Ar-Rahman", qari: "Saad Al-Ghamdi", durasi: 810, juz: 27 },
//     { judul: "Al-Mulk", qari: "Maher Al Muaiqly", durasi: 540, juz: 29 }
// ];

// // 1. [Al-Fatihah dan Al-Baqarah dari Juz 1]
// let juz1 = playlist.filter(item => item.juz === 1);
// let judulJuz1 = juz1.map(item => item.judul);
// let gabung = judulJuz1.join(" dan ");
// console.log(`1. [${gabung} dari Juz 1]`);

// // 2. Total: 8772 detik (146.2 menit atau 2.44 jam)
// let durasi = playlist.reduce((total, item) => total + item.durasi, 0);
// let menit = (durasi / 60);
// let jam = (durasi / 3600);
// console.log(`total: ${durasi} (${menit} menit atau ${jam.toFixed(2)} jam)`);

// // 3. ["Al-Fatihah - Mishary Rashid", "Al-Baqarah - Abdul Rahman As-Sudais", ...]
// let mappingJudul = playlist.map(item => item.judul)
// let mappingQori = playlist.map(item => item.qari)
// let judul0 = mappingJudul[0];
// let judul1 = mappingJudul[1];
// let qori0 = mappingQori[0]; 
// let qori1 = mappingQori[1];
// let gabungan = `["${judul0} dari ${qori0}", "${judul1} dari ${qori1}",...]`;
// console.log(gabungan);

// // 4. Al-Baqarah (7380 detik atau 123 menit)
// let soal4 = mappingJudul[1]
// let durasiBaqoroh = playlist[1].durasi
// let menitBaqoroh = (durasiBaqoroh / 60);
// console.log(`${soal4} (${durasiBaqoroh} detik atau ${menitBaqoroh} menit)`);

// // 5. Array dengan murottal baru di posisi pertama
// playlist.unshift({ 
//   judul: "Maryam", 
//   qari: "Ucup IT", 
//   durasi: 489, 
//   juz: 16 
// });
// console.table(playlist);

// // 3
// const pengeluaran = [
//     { hari: "Senin", kategori: "makan", jumlah: 25000 },
//     { hari: "Senin", kategori: "transport", jumlah: 15000 },
//     { hari: "Selasa", kategori: "makan", jumlah: 30000 },
//     { hari: "Selasa", kategori: "hiburan", jumlah: 50000 },
//     { hari: "Rabu", kategori: "makan", jumlah: 20000 }
// ];

// let TotalMakan = pengeluaran.filter(item => item.kategori)
// let jumlahMakan = TotalMakan.reduce((total, item) => total + item.jumlah, 0)
// console.log(jumlahMakan)

// const byKategori = pengeluaran.reduce((obj, p) => {
//   obj[p.kategori] = (obj[p.kategori] || 0) + p.jumlah;
//   return obj;
// }, {});
// console.log( byKategori);

// const byHari = pengeluaran.reduce((obj, p) => {
//   obj[p.hari] = (obj[p.hari] || 0) + p.jumlah;
//   return obj;
// }, {});
// console.log( byHari);

// const max = pengeluaran.reduce((m, p) => p.jumlah > m.jumlah ? p : m);
// console.log( max);

// const filtered = pengeluaran.filter(p => p.jumlah >= 25000);
// console.log( filtered);

// // 4.
// const kontakLama = { mama: "08123456789", papa: "08987654321" };
// const kontakBaru = [["adik", "08111222333"], ["kakak", "08444555666"]];

// const kontakGabung = { ...kontakLama, ...Object.fromEntries(kontakBaru) };
// console.log(kontakGabung);

// const semuaNomor = Object.values(kontakGabung);
// console.log( semuaNomor);

// const formatTampilan = Object.entries(kontakGabung).map(
//   ([nama, nomor]) => `${nama[0].toUpperCase() + nama.slice(1)}: ${nomor}`
// );
// console.log( formatTampilan);

// const kontakPrefix = Object.fromEntries(
//   Object.entries(kontakGabung).map(([nama, nomor]) => {
//     const nomorBaru = nomor.startsWith("0") ? "+62" + nomor.slice(1) : nomor;
//     return [nama, nomorBaru];
//   })
// );
// console.log( kontakPrefix);

// // 5.
// const nilaiKelas = [
//   { nama: "Alice", tugas: [80, 85, 90], uts: 88, uas: 92 },
//   { nama: "Bob", tugas: [75, 80, 85], uts: 82, uas: 86 },
//   { nama: "Carol", tugas: [90, 95, 88], uts: 91, uas: 89 }
// ];

// const rataTugas = nilaiKelas.map(({ nama, tugas }) => {
//   const avg = tugas.reduce((a, b) => a + b, 0) / tugas.length;
//   return { nama, avg };
// });
// console.log( rataTugas.map(s => `${s.nama}: ${s.avg}`));

// const nilaiAkhir = nilaiKelas.map(({ nama, tugas, uts, uas }) => {
//   const avgTugas = tugas.reduce((a, b) => a + b, 0) / tugas.length;
//   const total = avgTugas * 0.3 + uts * 0.3 + uas * 0.4;
//   return { nama, total: parseFloat(total.toFixed(1)) };
// });
// console.log( nilaiAkhir.map(s => `${s.nama}: ${s.total}`));

// const lulus = nilaiAkhir.filter(s => s.total >= 80);
// console.log( lulus.map(s => s.nama + " Lulus"));

// const terbaik = nilaiAkhir.reduce((max, s) => s.total > max.total ? s : max);
// console.log( terbaik.nama, "(nilai akhir tertinggi)");

// const laporan = nilaiAkhir.map(({ nama, total }) =>
//   `${nama}: ${total} (${total >= 80 ? "Lulus" : "Tidak Lulus"})`
// );
// console.log(" laporan);



















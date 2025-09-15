let dataSiswa =[
    {nama: "Owi", nilai: 85, jurusan: "IPA"},
    {nama: "Owo", nilai: 11, jurusan: "IPS"},
    {nama: "Gbrn", nilai: 23, jurusan: "IPS"},
]

let nilaiLebih = dataSiswa.filter(item => item.nilai > 80)
console.log("Nilai diatas 80:", nilaiLebih);

let rata2 = dataSiswa.reduce((total, item) => total + item.nilai, 0) / dataSiswa.length
console.log("Rata-rata nilai:", rata2)



let transaksi = [
    {namaBarang: "Iphone", jumlah: 1, harga: 15000000},
    {namaBarang: "Charger", jumlah: 3, harga: 100000},
    {namaBarang: "aksessoris", jumlah: 5, harga: 5000}
]


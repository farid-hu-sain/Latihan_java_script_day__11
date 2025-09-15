function getDate() {
    let date = new Date();
    let day = date.getDate();
    let month = date.getMonth() + 1;
    const year = date.getFullYear();
    if (day < 10) {
        day = '0' + day;
    }
    if (month < 10) {
        month = '0' + month;
    }
    return `${day}X${month}X${year}`
}

function restF(...params) {
    console.log(`Kamu memasukan Params sebanyak: ${params.length}`);
    
    return `Ini Params: ${params}`
}

console.log(restF('Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1','Isi 1'));



const todoApp = {

    data: [],

    nextId: 1,

    defaultId: `IDPIT${getDate()}`,

    tambahBanyak: function (...tugas) {
        console.log(`Akan menambah ${tugas.length} tugas:`);

        let i = 1;
        tugas.forEach((item,idx,arr) => {
            let edit = arr[idx] = `Edit Tugas ${i++}`
            console.log(`edit`);
            
            if (item) {
                const todo = {
                    id: `${this.defaultId}X${this.nextId++}`,
                    tugas: item,
                    selesai: false
                };
                this.data.push(todo);
                console.log(`✅ "${item}" ditambahkan!`);
            }
        });
    },


    lihat: function () {
        console.log("\n📋 === TO-DO LIST ===");

        if (this.data.length === 0) {
            console.log("Tidak ada tugas.");
            return;
        }

        this.data.forEach((item, index) => {
            const { id, tugas, selesai } = item;
            const status = selesai ? "✅" : "⭕";
            console.log(`${index + 1}. [${id}] ${tugas} ${status}`);
        });
    },

    edit: function (id, tugasBaru) {
        const index = this.data.findIndex(item => item.id === id);

        if (index === -1) {
            console.log(`❌ Tugas ID ${id} tidak ada!`);
            return;
        }

        this.data[index] = {
            ...this.data[index],
            tugas: tugasBaru
        };
        console.log(`✅ Tugas ID ${id} diupdate!`);
    },

    hapusBanyak: function (...ids) {
        const dihapus = [];

        ids.forEach(id => {
            const index = this.data.findIndex(item => item.id === id);
            if (index !== -1) {
                const { tugas } = this.data[index];
                this.data.splice(index, 1);
                dihapus.push(tugas);
            }
        });

        console.log(`✅ Berhasil hapus: ${dihapus.join(', ')}`);
        return [...dihapus];
    },

    salin: function (...pilihId) {
        if (pilihId.length === 0) {
            return [...this.data];
        }

        const dipilih = this.data.filter(item => pilihId.includes(item.id));
        return [...dipilih];
    }
};

console.log(todoApp.tambahBanyak(`Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},Tugas${todoApp.nextId++},`));
console.table(todoApp.data);



console.log("🚀 TESTING TO-DO APP");

todoApp.tambahBanyak("Belajar JavaScript", "Buat program CRUD", "Push ke GitHub");

todoApp.lihat();

todoApp.edit(2, "Buat program CRUD keren");

todoApp.hapusBanyak(1, 3);

todoApp.lihat();

const backup = todoApp.salin();
console.log("Backup data:", backup);


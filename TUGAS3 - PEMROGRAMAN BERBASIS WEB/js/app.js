// Filter Global Mengubah Angka Menjadi Format Rupiah Rapi
Vue.filter('currency', function (value) {
    if (value === undefined || value === null || isNaN(value)) return 'Rp 0';
    return 'Rp ' + Number(value).toLocaleString('id-ID');
});

// Filter Global Menambahkan Teks Satuan 'buah' di Setiap Output Kuantitas Gudang
Vue.filter('qtyLabel', function (value) {
    if (value === undefined || value === null || value === '') return '0 buah';
    return value + ' buah';
});

new Vue({
    el: '#app',
    data() {
        return {
            tab: 'stok',
            state: {
                upbjjList: [],
                kategoriList: [],
                paket: [],
                pengirimanList: [],
                stok: [],
                tracking: []
            }
        };
    },
    methods: {
        requestDeleteConfirmation(item) {
            // Membuka modal box kustom milik komponen anak
            this.$refs.deleteModal.open(item);
        },
        executeDeletion(kodeBuku) {
            const index = this.state.stok.findIndex(b => b.kode === kodeBuku);
            if (index !== -1) {
                this.state.stok.splice(index, 1);
            }
        },
        handleNewOrder(orderData) {
            this.state.tracking.push(orderData);
            this.tab = 'tracking'; // Alihkan tampilan menuju Tab Pelacakan Manifes secara otomatis
        }
    },
    async created() {
        // Membaca data json lokal secara asinkronus via ApiService saat siklus kompilasi dimulai
        const res = await ApiService.fetchBahanAjar();
        if (res) {
            this.state = res;
        }
    }
});
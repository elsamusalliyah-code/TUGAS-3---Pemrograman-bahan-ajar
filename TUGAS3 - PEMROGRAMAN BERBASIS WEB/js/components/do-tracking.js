Vue.component('ba-stock-table', {
    template: '#tpl-stock',
    props: ['stokData', 'upbjjList', 'kategoriList'],
    data() {
        return {
            showForm: false,
            isEdit: false,
            filterUpbjj: '',
            filterKategori: '',
            filterKoris: false,
            sortBy: 'judul',
            form: { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: '' }
        };
    },
    watch: {
        // DEPENDENT OPSI FILTER: Jika UT-Daerah diubah, reset isian Kategori (Screenshot 2026-06-14 231413_2.jpg)
        filterUpbjj(newVal) {
            this.filterKategori = '';
        }
    },
    computed: {
        processedStock() {
            let items = [...this.stokData];
            
            if (this.filterUpbjj) {
                items = items.filter(el => el.upbjj === this.filterUpbjj);
            }
            if (this.filterKategori) {
                items = items.filter(el => el.kategori === this.filterKategori);
            }
            if (this.filterKoris) {
                items = items.filter(el => el.qty < el.safety);
            }
            
            return items.sort((x, y) => {
                if (this.sortBy === 'harga') return x.harga - y.harga;
                if (this.sortBy === 'qty') return x.qty - y.qty;
                return x.judul.localeCompare(y.judul);
            });
        }
    },
    methods: {
        toggleForm() {
            this.showForm = !this.showForm;
            if (!this.showForm) this.clearForm();
        },
        saveData() {
            if (!this.form.kode || !this.form.judul || !this.form.kategori || !this.form.upbjj) {
                alert("Semua field wajib diisi lengkap!");
                return;
            }
            
            if (this.isEdit) {
                const index = this.stokData.findIndex(d => d.kode === this.form.kode);
                if (index !== -1) {
                    Vue.set(this.stokData, index, { ...this.form });
                }
            } else {
                // Cegah duplikasi kode buku baru
                if (this.stokData.some(d => d.kode.toLowerCase() === this.form.kode.toLowerCase())) {
                    alert("Kode Bahan Ajar sudah terdaftar di sistem!");
                    return;
                }
                this.stokData.push({ ...this.form });
            }
            this.clearForm();
            this.showForm = false;
        },
        editData(item) {
            this.isEdit = true;
            this.form = { ...item };
            this.showForm = true;
        },
        clearForm() {
            this.isEdit = false;
            this.form = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: '', qty: '', safety: '', catatanHTML: '' };
        },
        resetFilters() {
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterKoris = false;
            this.sortBy = 'judul';
        }
    }
});
Vue.component('order-form', {
    template: '#tpl-order',
    props: ['paketList', 'ekspedisiList', 'upbjjList'],
    data() {
        return {
            selectedPaketIndex: 0,
            formOrder: { nim: '', nama: '', upbjj: 'Jakarta', ekspedisi: 'JNE Regular', tanggalKirim: '' }
        };
    },
    computed: {
        generatedDO() {
            const year = new Date().getFullYear();
            const seed = Math.floor(Math.random() * 900) + 100;
            return `DO${year}-${seed}`;
        },
        selectedPaketDetail() {
            return this.paketList[this.selectedPaketIndex] || null;
        }
    },
    methods: {
        submitNewOrder() {
            if (!this.formOrder.nim || !this.formOrder.nama || !this.formOrder.tanggalKirim) {
                alert("Mohon lengkapi identitas NIM, Nama, dan Rencana Tanggal Pengiriman!");
                return;
            }

            // Memformat Tanggal Masukan Input Menjadi Struktur Lokalisasi Indonesia (cth: 29 Mei 2026)
            const dateObj = new Date(this.formOrder.tanggalKirim);
            const formatStr = dateObj.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

            const payload = {
                noDO: this.generatedDO,
                nim: this.formOrder.nim,
                nama: this.formOrder.nama,
                upbjj: this.formOrder.upbjj,
                ekspedisi: this.formOrder.ekspedisi,
                paketKode: this.selectedPaketDetail.kode,
                tanggalKirim: formatStr,
                progress: [
                    { waktu: new Date().toLocaleString('id-ID'), keterangan: "Pesanan berhasil diregistrasikan ke database SITTA." }
                ]
            };

            this.$emit('submit-order', payload);

            // Bersihkan data form setelah submit
            this.formOrder.nim = '';
            this.formOrder.nama = '';
            this.formOrder.tanggalKirim = '';
        }
    }
});
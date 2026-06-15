// js/components/app-modal.js
Vue.component('app-modal', {
    template: '#modal-template',
    props: {
        show: {
            type: Boolean,
            default: false
        },
        title: {
            type: String,
            default: 'Konfirmasi'
        },
        message: {
            type: String,
            default: ''
        }
    },
    methods: {
        closeModal() {
            // Mengirim event ke root/parent untuk mengubah state 'showModal' menjadi false
            this.$emit('close');
        },
        confirmAction() {
            // Mengirim event ke root/parent bahwa tombol konfirmasi/Hapus ditekan
            this.$emit('confirm');
        }
    }
});
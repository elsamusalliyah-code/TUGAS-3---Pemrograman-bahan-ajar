Vue.component('status-badge', {
    template: '#tpl-badge',
    props: {
        qty: Number,
        safety: Number
    },
    computed: {
        badgeText() {
            if (this.qty === 0) return '● Kosong';
            if (this.qty < this.safety) return '▲ Menipis';
            return '✔ Aman';
        },
        badgeClass() {
            return {
                'badge-danger': this.qty === 0,
                'badge-warning': this.qty > 0 && this.qty < this.safety,
                'badge-success': this.qty >= this.safety
            };
        }
    }
});
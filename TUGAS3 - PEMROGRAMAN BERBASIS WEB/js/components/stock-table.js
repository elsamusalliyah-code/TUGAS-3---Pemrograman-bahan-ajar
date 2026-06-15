Vue.component('ba-stock-table', {
  props: ['items'],
  template: '#tpl-stock',
  data() {
    return {
      filter: { utbjj: '', reorder: false },
      sortByJudul: false
    };
  },
  computed: {
    uniqueUT() {
      return [...new Set(this.items.map(i => i.upbjj))];
    },
    filteredStocks() {
      let data = this.items;
      if (this.filter.utbjj) {
        data = data.filter(i => i.upbjj === this.filter.utbjj);
      }
      if (this.filter.reorder) {
        data = data.filter(i => i.qty < i.safety);
      }
      if (this.sortByJudul) {
        data = [...data].sort((a,b) => a.judul.localeCompare(b.judul));
      }
      return data;
    }
  },
  methods: {
    formatHarga(val) {
      return 'Rp ' + val.toLocaleString('id-ID');
    },
    filterReorder() {
      this.filter.reorder = true;
    },
    sortJudul() {
      this.sortByJudul = true;
    },
    resetFilters() {
      this.filter.utbjj = '';
      this.filter.reorder = false;
      this.sortByJudul = false;
    },
    editItem(index) {
      alert('Edit item: ' + this.items[index].judul);
    },
    deleteItem(index) {
      this.items.splice(index,1);
    },
    addItem() {
      alert('Form tambah bahan ajar muncul di sini');
    }
  }
});

const ApiService = {
    async fetchBahanAjar() {
        try {
            const response = await fetch('data/dataBahanAjar.json');
            return await response.json();
        } catch (error) {
            console.error("Gagal menjangkau API Dummy JSON Data Bahan Ajar:", error);
            return null;
        }
    }
};
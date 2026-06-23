// assets/js/components/Supplier.js
const Supplier = {
    template: `
        <div class="supplier-container">
            <div class="flex justify-between items-center mb-6">
                <h1 class="text-2xl font-bold text-gray-800">Manajemen Supplier</h1>
                <button @click="openModal" class="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg flex items-center gap-2">
                    <span>+</span> Tambah Supplier
                </button>
            </div>

            <!-- Search Bar -->
            <div class="mb-6">
                <input 
                    v-model="searchQuery" 
                    @input="searchSuppliers" 
                    type="text" 
                    placeholder="Cari supplier..." 
                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
            </div>

            <!-- Table -->
            <div class="bg-white rounded-lg shadow overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-800 text-white">
                            <tr>
                                <th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">ID</th>
                                <th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Nama Supplier</th>
                                <th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Kontak</th>
                                <th class="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Alamat</th>
                                <th class="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Aksi</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-200">
                            <tr v-if="filteredSuppliers.length === 0">
                                <td colspan="5" class="px-6 py-8 text-center text-gray-500">Belum ada supplier</td>
                            </tr>
                            <tr v-for="supplier in filteredSuppliers" :key="supplier.id" class="hover:bg-gray-50">
                                <td class="px-6 py-4 whitespace-nowrap">{{ supplier.id }}</td>
                                <td class="px-6 py-4 whitespace-nowrap font-medium">{{ supplier.supplier_name }}</td>
                                <td class="px-6 py-4">{{ supplier.phone || '-' }}</td>
                                <td class="px-6 py-4">{{ supplier.address || '-' }}</td>
                                <td class="px-6 py-4 whitespace-nowrap text-center">
                                    <button @click="editSupplier(supplier)" class="text-yellow-600 hover:text-yellow-800 mr-3">
                                        <svg class="w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                        </svg>
                                    </button>
                                    <button @click="deleteSupplier(supplier.id)" class="text-red-600 hover:text-red-800">
                                        <svg class="w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Pilihan Batch Action -->
            <div class="mt-4 flex items-center gap-4 text-sm text-gray-600">
                <label class="flex items-center gap-2">
                    <input type="checkbox" @change="toggleSelectAll" :checked="allSelected" />
                    Pilih Semua
                </label>
                <span class="text-gray-300">|</span>
                <span class="text-gray-500">Dengan pilihan:</span>
                <button @click="batchAction('ubah')" class="text-yellow-600 hover:text-yellow-800">Ubah</button>
                <button @click="batchAction('salin')" class="text-blue-600 hover:text-blue-800">Salin</button>
                <button @click="batchAction('hapus')" class="text-red-600 hover:text-red-800">Hapus</button>
                <button @click="batchAction('ekspor')" class="text-green-600 hover:text-green-800">Ekspor</button>
            </div>

            <!-- Modal Tambah/Edit Supplier -->
            <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-lg p-6 w-full max-w-md">
                    <h2 class="text-xl font-bold mb-4">{{ isEditing ? 'Edit Supplier' : 'Tambah Supplier' }}</h2>
                    <form @submit.prevent="saveSupplier">
                        <input type="hidden" v-model="form.id" />
                        
                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Nama Supplier *</label>
                            <input 
                                v-model="form.supplier_name" 
                                type="text" 
                                required 
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                placeholder="Masukkan nama supplier"
                            />
                        </div>

                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Kontak / Telepon</label>
                            <input 
                                v-model="form.phone" 
                                type="tel" 
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                placeholder="Masukkan nomor telepon"
                            />
                        </div>

                        <div class="mb-4">
                            <label class="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
                            <textarea 
                                v-model="form.address" 
                                rows="3"
                                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                placeholder="Masukkan alamat lengkap"
                            ></textarea>
                        </div>

                        <div class="flex justify-end gap-2">
                            <button type="button" @click="closeModal" class="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400">
                                Batal
                            </button>
                            <button type="submit" class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                                Simpan
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            // DATA SESUAI DATABASE - TANPA EMAIL
            suppliers: [
                { id: 1, supplier_name: 'PT Maju Jaya', phone: '081234567890', address: 'Bandung' },
                { id: 2, supplier_name: 'CV Sukses', phone: '081234567891', address: 'Jakarta' },
                { id: 3, supplier_name: 'PT Sejahtera', phone: '081234567892', address: 'Bekasi' },
                { id: 4, supplier_name: 'PT Multi Media', phone: '089764564327', address: 'Semarang'}
            ],
            searchQuery: '',
            filteredSuppliers: [],
            showModal: false,
            isEditing: false,
            selectedIds: [],
            form: {
                id: null,
                supplier_name: '',
                phone: '',
                address: ''
            }
        };
    },
    computed: {
        allSelected() {
            return this.filteredSuppliers.length > 0 && 
                   this.selectedIds.length === this.filteredSuppliers.length;
        }
    },
    mounted() {
        this.filteredSuppliers = [...this.suppliers];
    },
    methods: {
        openModal() {
            this.isEditing = false;
            this.form = { 
                id: null, 
                supplier_name: '', 
                phone: '', 
                address: '' 
            };
            this.showModal = true;
        },
        closeModal() {
            this.showModal = false;
        },
        editSupplier(supplier) {
            this.isEditing = true;
            this.form = { 
                id: supplier.id,
                supplier_name: supplier.supplier_name,
                phone: supplier.phone || '',
                address: supplier.address || ''
            };
            this.showModal = true;
        },
        saveSupplier() {
            if (!this.form.supplier_name.trim()) {
                alert('Nama supplier harus diisi!');
                return;
            }

            if (this.isEditing) {
                const index = this.suppliers.findIndex(s => s.id === this.form.id);
                if (index !== -1) {
                    this.suppliers[index] = { 
                        id: this.form.id,
                        supplier_name: this.form.supplier_name,
                        phone: this.form.phone || null,
                        address: this.form.address || null
                    };
                }
            } else {
                const newId = Math.max(0, ...this.suppliers.map(s => s.id)) + 1;
                this.suppliers.push({
                    id: newId,
                    supplier_name: this.form.supplier_name,
                    phone: this.form.phone || null,
                    address: this.form.address || null
                });
            }

            this.closeModal();
            this.searchSuppliers();
        },
        deleteSupplier(id) {
            const supplier = this.suppliers.find(s => s.id === id);
            if (!supplier) return;

            if (confirm(`Apakah Anda yakin ingin menghapus supplier "${supplier.supplier_name}"?`)) {
                this.suppliers = this.suppliers.filter(s => s.id !== id);
                this.selectedIds = this.selectedIds.filter(sid => sid !== id);
                this.searchSuppliers();
            }
        },
        searchSuppliers() {
            if (!this.searchQuery.trim()) {
                this.filteredSuppliers = [...this.suppliers];
                return;
            }

            const keyword = this.searchQuery.toLowerCase();
            this.filteredSuppliers = this.suppliers.filter(sup =>
                sup.supplier_name.toLowerCase().includes(keyword) ||
                (sup.phone && sup.phone.includes(keyword)) ||
                (sup.address && sup.address.toLowerCase().includes(keyword))
            );
            this.selectedIds = [];
        },
        toggleSelectAll(event) {
            if (event.target.checked) {
                this.selectedIds = this.filteredSuppliers.map(s => s.id);
            } else {
                this.selectedIds = [];
            }
        },
        batchAction(action) {
            if (this.selectedIds.length === 0) {
                alert('Pilih minimal satu supplier!');
                return;
            }

            switch(action) {
                case 'hapus':
                    if (confirm(`Hapus ${this.selectedIds.length} supplier yang dipilih?`)) {
                        this.suppliers = this.suppliers.filter(s => !this.selectedIds.includes(s.id));
                        this.selectedIds = [];
                        this.searchSuppliers();
                    }
                    break;
                case 'ekspor':
                    const selectedData = this.suppliers.filter(s => this.selectedIds.includes(s.id));
                    this.exportSuppliers(selectedData);
                    break;
                case 'ubah':
                case 'salin':
                    alert(`Fitur "${action}" sedang dalam pengembangan`);
                    break;
                default:
                    break;
            }
        },
        exportSuppliers(data) {
            const headers = ['ID', 'Nama Supplier', 'Telepon', 'Alamat'];
            const rows = data.map(s => [
                s.id,
                s.supplier_name,
                s.phone || '',
                s.address || ''
            ]);
            
            let csv = headers.join(',') + '\n';
            rows.forEach(row => {
                csv += row.join(',') + '\n';
            });

            const blob = new Blob([csv], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `suppliers_${new Date().toISOString().slice(0,10)}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
        }
    }
};

// Register component
const SupplierComponent = Supplier;
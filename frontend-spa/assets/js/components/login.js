const Login = {
    template: `
        <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
            <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
                <h1 class="text-3xl font-bold text-center text-blue-800 mb-2">E-INVENTORY</h1>
                <p class="text-center text-gray-500 mb-6">Masuk ke akun administrator Anda</p>
                
                <div v-if="errorMessage" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
                    {{ errorMessage }}
                </div>

                <form @submit.prevent="handleLogin">
                    <div class="mb-4">
                        <label class="block text-gray-700 font-semibold mb-2">Username</label>
                        <input 
                            v-model="username"
                            type="text" 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Masukkan username"
                            required
                        >
                    </div>
                    <div class="mb-6">
                        <label class="block text-gray-700 font-semibold mb-2">Password</label>
                        <input 
                            v-model="password"
                            type="password" 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Masukkan password"
                            required
                        >
                    </div>
                    <button 
                        type="submit"
                        :disabled="loading"
                        class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50"
                    >
                        {{ loading ? 'Memproses...' : 'Masuk ke Dashboard →' }}
                    </button>
                </form>
                
                <div class="mt-4 text-center text-sm text-gray-500">
                    <p>Demo: admin2 / admin123</p>
                </div>
            </div>
        </div>
    `,
    data() {
        return {
            username: '',
            password: '',
            loading: false,
            errorMessage: ''
        }
    },
    methods: {
        async handleLogin() {
            this.loading = true;
            this.errorMessage = '';
            
            try {
                // ← PERBAIKI URL DI SINI!
                const response = await axios.post('http://localhost:8080/api/auth/login', {
                    username: this.username,
                    password: this.password
                });

                if (response.data.success) {
                    localStorage.setItem('token', response.data.token);
                    localStorage.setItem('user', JSON.stringify(response.data.user));
                    this.$root.isLoggedIn = true;
                    this.$router.push('/dashboard');
                }
            } catch (error) {
                console.error('Login error:', error);
                this.errorMessage = error.response?.data?.message || 'Terjadi kesalahan!';
            } finally {
                this.loading = false;
            }
        }
    }
};
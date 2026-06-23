// ============================================
// 1. KONFIGURASI AXIOS
// ============================================
const API_URL = 'http://localhost:8080/api';

axios.defaults.baseURL = API_URL;
axios.defaults.headers.common['Content-Type'] = 'application/json';
axios.defaults.headers.common['Accept'] = 'application/json';

// Request Interceptor - tambahkan token otomatis
axios.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    error => Promise.reject(error)
);

// Response Interceptor - handle error 401
axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            alert('Sesi habis! Silakan login ulang.');
            window.location.hash = '#/login';
        }
        return Promise.reject(error);
    }
);

// ============================================
// 2. ROUTING - PAKAI HASH MODE (URL TETAP SAMA)
// ============================================
const routes = [
    { path: '/login', component: Login },
    { path: '/dashboard', component: Dashboard },
    { path: '/kategori', component: Kategori },
    { path: '/supplier', component: Supplier },
    { path: '/histori', component: Histori },
    { path: '/about', component: About },
    { path: '/', redirect: '/dashboard' }
];

const router = VueRouter.createRouter({
    history: VueRouter.createWebHashHistory(),
    routes: routes,
});

// ============================================
// 3. VUE APP
// ============================================
const app = Vue.createApp({
    data() {
        return {
            isLoggedIn: false
        }
    },
    methods: {
        logout() {
            this.isLoggedIn = false;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            this.$router.push('/login');
        }
    }
});

// 4. Hubungkan router ke aplikasi
app.use(router);
app.mount('#app');
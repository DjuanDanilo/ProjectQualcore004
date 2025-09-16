// Qualcore - Sistema de Loja de Hardware com Compatibilidade
// Desenvolvido para mobile-first com funcionalidades completas

class QualcoreStore {
    constructor() {
        this.products = [];
        this.cart = [];
        this.buildComponents = {
            motherboard: null,
            cpu: null,
            ram: [],
            gpu: null,
            storage: [],
            psu: null,
            case: null,
            monitor: null,
            cooler: null
        };
        this.isBuildMode = false;
        this.currentCategory = 'all';
        this.currentSort = 'name';
        this.isDarkMode = false;
        this.searchQuery = '';
        
        this.init();
    }

    init() {
        this.initializeProducts();
        this.setupEventListeners();
        this.loadUserPreferences();
        this.renderProducts();
        this.updateUI();
    }

    // ==================== DADOS DOS PRODUTOS ====================
    initializeProducts() {
        this.products = [
            // PLACAS-MÃE
            {
                id: 'mb-asus-b550',
                name: 'ASUS ROG Strix B550-F Gaming',
                description: 'Placa-mãe gaming ATX com suporte AMD AM4, DDR4, PCIe 4.0, WiFi 6',
                price: 899.99,
                image: 'https://img.terabyteshop.com.br/produto/g/placa-mae-asus-rog-strix-b550-f-gaming-wi-fi-ii-chipset-b550-amd-am4-atx-ddr4-90mb19v0-m0eay0_199228.jpg',
                category: 'motherboard',
                brand: 'ASUS',
                specs: {
                    socket: 'AM4',
                    ramType: 'DDR4',
                    ramSlots: 4,
                    maxRam: 128,
                    pciSlots: 2,
                    storageSlots: 6,
                    formFactor: 'ATX'
                },
                inStock: true
            },
            {
                id: 'mb-msi-b660',
                name: 'MSI MAG B660M Mortar WiFi',
                description: 'Placa-mãe micro-ATX Intel LGA1700, DDR4, WiFi 6, RGB Mystic Light',
                price: 699.99,
                image: 'https://m.media-amazon.com/images/I/81G9dEjfZdL._UF894,1000_QL80_.jpg',
                category: 'motherboard',
                brand: 'MSI',
                specs: {
                    socket: 'LGA1700',
                    ramType: 'DDR4',
                    ramSlots: 4,
                    maxRam: 128,
                    pciSlots: 1,
                    storageSlots: 4,
                    formFactor: 'mATX'
                },
                inStock: true
            },
            {
                id: 'mb-gigabyte-x570',
                name: 'Gigabyte X570 AORUS Elite',
                description: 'Placa-mãe ATX premium AMD AM4, DDR4, PCIe 4.0, RGB Fusion 2.0',
                price: 1199.99,
                image: 'https://m.media-amazon.com/images/I/71hktnx-KvL.jpg',
                category: 'motherboard',
                brand: 'Gigabyte',
                specs: {
                    socket: 'AM4',
                    ramType: 'DDR4',
                    ramSlots: 4,
                    maxRam: 128,
                    pciSlots: 2,
                    storageSlots: 8,
                    formFactor: 'ATX'
                },
                inStock: true
            },

            // PROCESSADORES
            {
                id: 'cpu-amd-5600x',
                name: 'AMD Ryzen 5 5600X',
                description: 'Processador 6-core/12-thread, 3.7GHz base, 4.6GHz boost, AM4',
                price: 1199.99,
                image: 'https://images1.kabum.com.br/produtos/fotos/129451/processador-amd-ryzen-9-5950x-cache-72mb-3-4ghz-4-9ghz-max-turbo-am4-100-100000065box_1602603581_gg.jpg',
                category: 'cpu',
                brand: 'AMD',
                specs: {
                    socket: 'AM4',
                    cores: 6,
                    threads: 12,
                    baseClock: 3.7,
                    boostClock: 4.6,
                    tdp: 65,
                    architecture: 'Zen 3'
                },
                inStock: true
            },
            {
                id: 'cpu-intel-12600k',
                name: 'Intel Core i5-12600K',
                description: 'Processador 10-core (6P+4E), 3.7GHz base, 4.9GHz boost, LGA1700',
                price: 1399.99,
                image: 'https://images.kabum.com.br/produtos/fotos/sync_mirakl/277256/xlarge/Processador-Intel-Core-I5-12600K-3-7GHz-4-9GHz-Turbo-Cache-20MB-10-N-cleos-16-Threads-LGA-1700-Bx8071512600k_1756303487.jpg',
                category: 'cpu',
                brand: 'Intel',
                specs: {
                    socket: 'LGA1700',
                    cores: 10,
                    threads: 16,
                    baseClock: 3.7,
                    boostClock: 4.9,
                    tdp: 125,
                    architecture: 'Alder Lake'
                },
                inStock: true
            },
            {
                id: 'cpu-amd-7800x3d',
                name: 'AMD Ryzen 7 7800X3D',
                description: 'Processador 8-core/16-thread com 3D V-Cache, ideal para gaming, AM5',
                price: 2299.99,
                image: 'https://images.tcdn.com.br/img/img_prod/591628/processador_amd_ryzen_7_7800x3d_socket_am5_4_2ghz_5_0ghz_cache_104mb_100_100000910wof_36063_1_648e3ed88573842a8c3470a5bb960f44.jpg',
                category: 'cpu',
                brand: 'AMD',
                specs: {
                    socket: 'AM5',
                    cores: 8,
                    threads: 16,
                    baseClock: 4.2,
                    boostClock: 5.0,
                    tdp: 120,
                    architecture: 'Zen 4'
                },
                inStock: true
            },

            // MEMÓRIAS RAM
            {
                id: 'ram-corsair-ddr4-16gb',
                name: 'Corsair Vengeance LPX 16GB DDR4-3200',
                description: 'Memória RAM DDR4 3200MHz, 2x8GB, CL16, Low Profile, Alta Performance',
                price: 299.99,
                image: 'https://img.terabyteshop.com.br/produto/g/memoria-ddr4-corsair-vengeance-lpx-16gb-2x8gb-3200mhz-cmk16gx4m2b3200c16_85786.png',
                category: 'ram',
                brand: 'Corsair',
                specs: {
                    ramType: 'DDR4',
                    capacity: 16,
                    speed: 3200,
                    latency: 'CL16',
                    modules: 2,
                    voltage: 1.35
                },
                inStock: true
            },
            {
                id: 'ram-kingston-ddr3-8gb',
                name: 'Kingston Fury Beast 8GB DDR3-1600',
                description: 'Memória RAM DDR3 1600MHz, 8GB, CL10 para sistemas legados',
                price: 149.99,
                image: 'https://www.kingstonstore.com.br/cdn/shop/products/DDR4FBK11_f80e115e-f13c-487b-bb82-ffa562b9ef2b.jpg?v=1627418620&width=1920',
                category: 'ram',
                brand: 'Kingston',
                specs: {
                    ramType: 'DDR3',
                    capacity: 8,
                    speed: 1600,
                    latency: 'CL10',
                    modules: 1,
                    voltage: 1.5
                },
                inStock: true
            },
            {
                id: 'ram-gskill-ddr5-32gb',
                name: 'G.Skill Trident Z5 RGB 32GB DDR5-6000',
                description: 'Memória RAM DDR5 6000MHz, 2x16GB, CL36, RGB, Para AM5/LGA1700',
                price: 899.99,
                image: 'https://m.media-amazon.com/images/I/71DiVTefKBL.jpg',
                category: 'ram',
                brand: 'G.Skill',
                specs: {
                    ramType: 'DDR5',
                    capacity: 32,
                    speed: 6000,
                    latency: 'CL36',
                    modules: 2,
                    voltage: 1.35
                },
                inStock: true
            },

            // PLACAS DE VÍDEO
            {
                id: 'gpu-rtx-4070ti',
                name: 'NVIDIA GeForce RTX 4070 Ti Gaming TrioX',
                description: 'Placa de vídeo high-end, 12GB GDDR6X, Ray Tracing, DLSS 3.0',
                price: 3299.99,
                image: 'https://br.octoshop.com/cdn/shop/files/RTX4070Ti-TRIO-12G_0.jpg?v=1739307409',
                category: 'gpu',
                brand: 'NVIDIA/MSI',
                specs: {
                    memory: 12,
                    memoryType: 'GDDR6X',
                    coreClock: 2310,
                    boostClock: 2610,
                    powerConsumption: 285,
                    recommendedPSU: 700,
                    outputs: ['HDMI 2.1', 'DisplayPort 1.4a']
                },
                inStock: true
            },
            {
                id: 'gpu-rx-7600xt',
                name: 'AMD Radeon RX 7600 XT',
                description: 'Placa de vídeo 1440p gaming, 16GB GDDR6, Ray Tracing, FSR 3.0',
                price: 2499.99,
                image: 'https://www.kabum.com.br/_next/image?url=https%3A%2F%2Fimages1.kabum.com.br%2Fprodutos%2Ffotos%2F529101%2Fplaca-de-video-rx-7600-xt-asus-amd-radeon-dual-o16g-16gb-gddr6-90yv0k21-m0na00_1713956735_gg.jpg&w=640&q=75',
                category: 'gpu',
                brand: 'AMD',
                specs: {
                    memory: 16,
                    memoryType: 'GDDR6',
                    coreClock: 1900,
                    boostClock: 2755,
                    powerConsumption: 190,
                    recommendedPSU: 600,
                    outputs: ['HDMI 2.1', 'DisplayPort 2.1']
                },
                inStock: true
            },
            {
                id: 'gpu-rtx-4090',
                name: 'NVIDIA GeForce RTX 4090',
                description: 'Placa de vídeo flagship, 24GB GDDR6X, 4K gaming, criação de conteúdo',
                price: 8999.99,
                image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/NVIDIA_RTX_4090_Founders_Edition_-_Verpackung_%28ZMASLO%29.png/2560px-NVIDIA_RTX_4090_Founders_Edition_-_Verpackung_%28ZMASLO%29.png',
                category: 'gpu',
                brand: 'NVIDIA',
                specs: {
                    memory: 24,
                    memoryType: 'GDDR6X',
                    coreClock: 2230,
                    boostClock: 2520,
                    powerConsumption: 450,
                    recommendedPSU: 850,
                    outputs: ['HDMI 2.1', 'DisplayPort 1.4a']
                },
                inStock: true
            },

            // ARMAZENAMENTO
            {
                id: 'ssd-samsung-980pro-1tb',
                name: 'Samsung 980 PRO 1TB NVMe',
                description: 'SSD NVMe PCIe 4.0, 7000MB/s leitura, ideal para gaming e workstations',
                price: 499.99,
                image: 'https://m.media-amazon.com/images/I/812DsfxDSVL.jpg', 
                category: 'storage',
                brand: 'Samsung',
                specs: {
                    type: 'NVMe SSD',
                    capacity: 1000,
                    interface: 'PCIe 4.0',
                    readSpeed: 7000,
                    writeSpeed: 5000,
                    formFactor: 'M.2 2280'
                },
                inStock: true
            },
            {
                id: 'hdd-wd-black-2tb',
                name: 'WD Black 2TB HDD',
                description: 'HD mecânico 7200RPM, 2TB, para armazenamento em massa e backup',
                price: 349.99,
                image: 'https://m.media-amazon.com/images/I/713qJ+n3VUL.jpg', 
                category: 'storage',
                brand: 'WD',
                specs: {
                    type: 'HDD',
                    capacity: 2000,
                    interface: 'SATA III',
                    rpm: 7200,
                    cache: 64,
                    formFactor: '3.5"'
                },
                inStock: true
            },

            // FONTES
            {
                id: 'psu-corsair-rm850x',
                name: 'Corsair RM850x 850W 80+ Gold',
                description: 'Fonte modular 850W, certificação 80+ Gold, silenciosa, 10 anos garantia',
                price: 699.99,
                image: 'https://m.media-amazon.com/images/I/81OwObzrzLL.jpg', 
                category: 'psu',
                brand: 'Corsair',
                specs: {
                    wattage: 850,
                    efficiency: '80+ Gold',
                    modular: true,
                    fanSize: 135,
                    warranty: 10,
                    cables: 'Sleeved'
                },
                inStock: true
            },
            {
                id: 'psu-seasonic-focus-650w',
                name: 'Seasonic Focus GX-650 650W 80+ Gold',
                description: 'Fonte semi-modular 650W, 80+ Gold, ventilador híbrido, 10 anos garantia',
                price: 549.99,
                image: 'https://m.media-amazon.com/images/I/51wOpEuo7rL._UF1000,1000_QL80_.jpg', 
                category: 'psu',
                brand: 'Seasonic',
                specs: {
                    wattage: 650,
                    efficiency: '80+ Gold',
                    modular: false,
                    fanSize: 120,
                    warranty: 10,
                    cables: 'Standard'
                },
                inStock: true
            },

            // GABINETES
            {
                id: 'case-nzxt-h510',
                name: 'NZXT H510 Mid Tower',
                description: 'Gabinete mid-tower, painel lateral de vidro, excelente fluxo de ar',
                price: 399.99,
                image: 'https://images2.kabum.com.br/produtos/fotos/110022/gabinete-gamer-nzxt-h510-elite-mid-tower-rgb-com-fan-lateral-e-frontal-em-vidro-branco-ca-h510e-w1_1581539235_gg.jpg',
                category: 'case',
                brand: 'NZXT',
                specs: {
                    type: 'Mid Tower',
                    motherboardSupport: ['ATX', 'mATX', 'Mini-ITX'],
                    maxGpuLength: 381,
                    maxCpuCoolerHeight: 165,
                    frontPorts: ['USB 3.1', 'USB-C', '3.5mm'],
                    includedFans: 2
                },
                inStock: true
            },
            {
                id: 'case-corsair-4000d',
                name: 'Corsair 4000D Airflow',
                description: 'Gabinete mid-tower com foco em airflow, suporte para radiadores 360mm',
                price: 499.99,
                image: 'https://m.media-amazon.com/images/I/81BJl9d8iHL.jpg',
                category: 'case',
                brand: 'Corsair',
                specs: {
                    type: 'Mid Tower',
                    motherboardSupport: ['ATX', 'mATX', 'Mini-ITX'],
                    maxGpuLength: 360,
                    maxCpuCoolerHeight: 170,
                    frontPorts: ['USB 3.0', 'USB-C', '3.5mm'],
                    includedFans: 2
                },
                inStock: true
            },

            // MONITORES
            {
                id: 'monitor-lg-27gp850',
                name: 'LG 27GP850-B 27" 1440p 165Hz',
                description: 'Monitor gamer IPS 27", 2560x1440, 165Hz, 1ms, G-Sync Compatible',
                price: 1299.99,
                image: 'https://nissei.com/media/wysiwyg/mnt-27gp850-08-1-stylish-desgn-d.jpg',
                category: 'monitor',
                brand: 'LG',
                specs: {
                    size: 27,
                    resolution: '2560x1440',
                    refreshRate: 165,
                    responseTime: 1,
                    panelType: 'IPS',
                    features: ['G-Sync Compatible', 'FreeSync', 'HDR10']
                },
                inStock: true
            },
            {
                id: 'monitor-asus-pg279qm',
                name: 'ASUS ROG Swift PG279QM 27" 1440p 240Hz',
                description: 'Monitor gamer premium IPS 27", 2560x1440, 240Hz, G-Sync Ultimate',
                price: 2499.99,
                image: 'https://plecom.imgix.net/iit-398638-668901.png?fit=fillmax&fill=solid&fill-color=ffffff&auto=format&w=1000&h=1000',
                category: 'monitor',
                brand: 'ASUS',
                specs: {
                    size: 27,
                    resolution: '2560x1440',
                    refreshRate: 240,
                    responseTime: 1,
                    panelType: 'Fast IPS',
                    features: ['G-Sync Ultimate', 'HDR600', 'ELMB-Sync']
                },
                inStock: true
            },

            // COOLERS
            {
                id: 'cooler-noctua-nhd15',
                name: 'Noctua NH-D15 Dual Tower',
                description: 'Cooler a ar premium dual-tower, 2 ventiladores, compatível AM4/LGA1700',
                price: 399.99,
                image: 'https://m.media-amazon.com/images/I/91t48GBv8TL.jpg',
                category: 'cooler',
                brand: 'Noctua',
                specs: {
                    type: 'Air Cooler',
                    height: 165,
                    compatibility: ['AM4', 'AM5', 'LGA1700', 'LGA1200'],
                    fans: 2,
                    tdpRating: 250,
                    noise: 24.6
                },
                inStock: true
            },
            {
                id: 'cooler-corsair-h100i',
                name: 'Corsair H100i RGB PLATINUM SE',
                description: 'Water cooler AIO 240mm, RGB, software iCUE, radiador branco',
                price: 699.99,
                image: 'https://images.kabum.com.br/produtos/fotos/103357/water-cooler-corsair-h100i-rgb-platinum-se-hydro-series-240mm-rgb-branco-cw-9060042-ww-_water-cooler-corsair-h100i-rgb-platinum-se-hydro-series-240mm-rgb-branco-cw-9060042-ww-_1566333582_gg.jpg',
                category: 'cooler',
                brand: 'Corsair',
                specs: {
                    type: 'AIO Liquid',
                    radiatorSize: 240,
                    compatibility: ['AM4', 'AM5', 'LGA1700', 'LGA1200'],
                    fans: 2,
                    tdpRating: 250,
                    rgb: true
                },
                inStock: true
            }
        ];
    }

    // ==================== EVENT LISTENERS ====================
    setupEventListeners() {
        // Menu e navegação
        document.getElementById('menuToggle').addEventListener('click', () => this.toggleSidebar());
        document.getElementById('sidebarClose').addEventListener('click', () => this.closeSidebar());
        document.getElementById('overlay').addEventListener('click', () => this.closeSidebar());

        // Tema (sidebar e mobile)
        document.getElementById('themeToggle').addEventListener('click', () => this.toggleTheme());
        document.getElementById('themeToggleMobile').addEventListener('click', () => this.toggleTheme());

        // Pesquisa
        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch(e.target.value);
            }
        });
        document.getElementById('searchBtn').addEventListener('click', () => this.handleSearch());

        // Modo build
        document.getElementById('buildModeBtn').addEventListener('click', () => this.toggleBuildMode());
        document.getElementById('buildModeClose').addEventListener('click', () => this.toggleBuildMode(false));

        // Carrinho
        document.getElementById('cartBtn').addEventListener('click', () => this.openCartModal());
        document.getElementById('cartModalClose').addEventListener('click', () => this.closeModal('cartModal'));

        // Modais
        document.getElementById('productModalClose').addEventListener('click', () => this.closeModal('productModal'));

        // Navegação por categoria (sidebar)
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const category = item.dataset.category;
                this.setCategory(category);
                this.closeSidebar();
            });
        });

        // Tabs de categoria
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;
                this.setCategory(category);
            });
        });

        // Ordenação
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.currentSort = e.target.value;
            this.renderProducts();
        });

        // Checkout
        document.getElementById('checkoutBtn').addEventListener('click', () => this.handleCheckout());

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));

        // Fechar modais clicando fora
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }

    // ==================== UI MANAGEMENT ====================
    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('overlay');
        
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
        
        // Prevent body scroll when sidebar is open
        if (sidebar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    closeSidebar() {
        document.getElementById('sidebar').classList.remove('active');
        document.getElementById('overlay').classList.remove('active');
        document.body.style.overflow = '';
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        document.documentElement.setAttribute('data-theme', this.isDarkMode ? 'dark' : 'light');
        
        // Update sidebar theme button
        const themeIcon = document.querySelector('#themeToggle i');
        const themeText = document.querySelector('.theme-text');
        
        // Update mobile theme button
        const mobileThemeIcon = document.querySelector('#themeToggleMobile i');
        
        if (this.isDarkMode) {
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light Mode';
            mobileThemeIcon.className = 'fas fa-sun';
        } else {
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark Mode';
            mobileThemeIcon.className = 'fas fa-moon';
        }
        
        this.saveUserPreferences();
    }

    toggleBuildMode(force = null) {
        this.isBuildMode = force !== null ? force : !this.isBuildMode;
        
        const banner = document.getElementById('buildModeBanner');
        const buildBtn = document.getElementById('buildModeBtn');
        
        if (this.isBuildMode) {
            banner.style.display = 'block';
            buildBtn.classList.add('active');
            this.showToast('Modo Monte seu PC ativado! Selecione componentes compatíveis.', 'info');
        } else {
            banner.style.display = 'none';
            buildBtn.classList.remove('active');
            this.clearBuild();
            this.showToast('Modo Monte seu PC desativado.', 'info');
        }
        
        this.renderProducts();
        this.updateBuildCounter();
    }

    setCategory(category) {
        this.currentCategory = category;
        
        // Update active states
        document.querySelectorAll('.nav-item, .tab-btn').forEach(item => {
            item.classList.remove('active');
        });
        
        document.querySelectorAll(`[data-category="${category}"]`).forEach(item => {
            item.classList.add('active');
        });
        
        this.renderProducts();
    }

    updateUI() {
        this.updateCartCounter();
        this.updateBuildCounter();
    }

    updateCartCounter() {
        const counter = document.getElementById('cartCounter');
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        counter.textContent = totalItems;
        counter.classList.toggle('active', totalItems > 0);
    }

    updateBuildCounter() {
        const counter = document.getElementById('buildCounter');
        let totalComponents = 0;
        
        Object.values(this.buildComponents).forEach(component => {
            if (Array.isArray(component)) {
                totalComponents += component.length;
            } else if (component) {
                totalComponents += 1;
            }
        });
        
        counter.textContent = totalComponents;
        counter.classList.toggle('active', totalComponents > 0);
    }

    // ==================== SEARCH FUNCTIONALITY ====================
    handleSearch(query = null) {
        if (query === null) {
            query = document.getElementById('searchInput').value;
        }
        
        this.searchQuery = query.toLowerCase().trim();
        this.renderProducts();
        
        if (this.searchQuery) {
            this.showToast(`Pesquisando por: "${query}"`, 'info');
        }
    }

    // ==================== PRODUCT RENDERING ====================
    renderProducts() {
        const grid = document.getElementById('productsGrid');
        const loading = document.getElementById('loading');
        
        // Show loading with improved UX
        loading.style.display = 'flex';
        grid.style.opacity = '0.5';
        
        // Filter products
        let filteredProducts = this.products;
        
        // Apply category filter
        if (this.currentCategory !== 'all') {
            filteredProducts = filteredProducts.filter(p => p.category === this.currentCategory);
        }
        
        // Apply search filter
        if (this.searchQuery) {
            filteredProducts = filteredProducts.filter(product =>
                product.name.toLowerCase().includes(this.searchQuery) ||
                product.description.toLowerCase().includes(this.searchQuery) ||
                product.brand.toLowerCase().includes(this.searchQuery) ||
                this.getCategoryName(product.category).toLowerCase().includes(this.searchQuery)
            );
        }
        
        // Sort products
        filteredProducts = this.sortProducts(filteredProducts);
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            loading.style.display = 'none';
            grid.style.opacity = '1';
            grid.innerHTML = '';
            
            if (filteredProducts.length === 0) {
                grid.innerHTML = `
                    <div class="no-products">
                        <i class="fas fa-search" style="font-size: 3rem; color: var(--accent-gray); margin-bottom: 1rem;"></i>
                        <h3>Nenhum produto encontrado</h3>
                        <p>${this.searchQuery ? 
                            `Não encontramos produtos para "${this.searchQuery}". Tente outras palavras-chave.` :
                            'Tente alterar os filtros ou categoria selecionada.'}</p>
                    </div>
                `;
                return;
            }
            
            filteredProducts.forEach(product => {
                const productCard = this.createProductCard(product);
                grid.appendChild(productCard);
            });
        }, 400);
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.productId = product.id;
        
        // Check compatibility in build mode
        const compatibility = this.isBuildMode ? this.checkProductCompatibility(product) : { compatible: true, reasons: [] };
        
        if (!compatibility.compatible) {
            card.classList.add('incompatible');
        }
        
        // Check if product is in build
        const inBuild = this.isProductInBuild(product);
        
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            
            <div class="product-content">
                <div class="product-header">
                    <span class="product-category">${this.getCategoryName(product.category)}</span>
                    <span class="product-brand">${product.brand}</span>
                </div>
                
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                
                <div class="product-specs">
                    ${this.renderProductSpecs(product)}
                </div>
                
                ${!compatibility.compatible ? `
                    <div class="incompatibility-warning">
                        <div class="warning-title">
                            <i class="fas fa-exclamation-triangle"></i>
                            Incompatível:
                        </div>
                        <ul class="warning-reasons">
                            ${compatibility.reasons.map(reason => `<li>${reason}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
                
                <div class="product-price">R$ ${product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                
                <div class="product-actions">
                    ${this.isBuildMode ? `
                        ${inBuild ? `
                            <button class="btn btn-danger" onclick="qualcore.removeFromBuild('${product.id}', '${product.category}')">
                                <i class="fas fa-minus"></i>
                                Remover
                            </button>
                        ` : `
                            <button class="btn btn-primary" onclick="qualcore.addToBuild('${product.id}')" ${!compatibility.compatible ? 'disabled' : ''}>
                                <i class="fas fa-plus"></i>
                                Adicionar
                            </button>
                        `}
                        <button class="btn btn-secondary" onclick="qualcore.showProductDetails('${product.id}')">
                            <i class="fas fa-info-circle"></i>
                            Detalhes
                        </button>
                    ` : `
                        <button class="btn btn-primary" onclick="qualcore.addToCart('${product.id}')">
                            <i class="fas fa-shopping-cart"></i>
                            Comprar
                        </button>
                        <button class="btn btn-secondary" onclick="qualcore.showProductDetails('${product.id}')">
                            <i class="fas fa-info-circle"></i>
                            Detalhes
                        </button>
                    `}
                </div>
            </div>
        `;
        
        return card;
    }

    renderProductSpecs(product) {
        const specs = product.specs;
        let html = '';
        
        switch (product.category) {
            case 'motherboard':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Socket:</span>
                        <span class="spec-value">${specs.socket}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">RAM:</span>
                        <span class="spec-value">${specs.ramType} (${specs.ramSlots} slots)</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Formato:</span>
                        <span class="spec-value">${specs.formFactor}</span>
                    </div>
                `;
                break;
            case 'cpu':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Socket:</span>
                        <span class="spec-value">${specs.socket}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Cores/Threads:</span>
                        <span class="spec-value">${specs.cores}/${specs.threads}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Clock:</span>
                        <span class="spec-value">${specs.baseClock}GHz - ${specs.boostClock}GHz</span>
                    </div>
                `;
                break;
            case 'ram':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Tipo:</span>
                        <span class="spec-value">${specs.ramType}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Capacidade:</span>
                        <span class="spec-value">${specs.capacity}GB (${specs.modules}x${specs.capacity/specs.modules}GB)</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Velocidade:</span>
                        <span class="spec-value">${specs.speed}MHz ${specs.latency}</span>
                    </div>
                `;
                break;
            case 'gpu':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">VRAM:</span>
                        <span class="spec-value">${specs.memory}GB ${specs.memoryType}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Boost Clock:</span>
                        <span class="spec-value">${specs.boostClock}MHz</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Consumo:</span>
                        <span class="spec-value">${specs.powerConsumption}W</span>
                    </div>
                `;
                break;
            case 'storage':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Tipo:</span>
                        <span class="spec-value">${specs.type}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Capacidade:</span>
                        <span class="spec-value">${specs.capacity >= 1000 ? specs.capacity/1000 + 'TB' : specs.capacity + 'GB'}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Interface:</span>
                        <span class="spec-value">${specs.interface}</span>
                    </div>
                `;
                break;
            case 'psu':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Potência:</span>
                        <span class="spec-value">${specs.wattage}W</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Eficiência:</span>
                        <span class="spec-value">${specs.efficiency}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Modular:</span>
                        <span class="spec-value">${specs.modular ? 'Sim' : 'Semi'}</span>
                    </div>
                `;
                break;
            case 'case':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Tipo:</span>
                        <span class="spec-value">${specs.type}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">GPU Max:</span>
                        <span class="spec-value">${specs.maxGpuLength}mm</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Cooler Max:</span>
                        <span class="spec-value">${specs.maxCpuCoolerHeight}mm</span>
                    </div>
                `;
                break;
            case 'monitor':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Tamanho:</span>
                        <span class="spec-value">${specs.size}"</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Resolução:</span>
                        <span class="spec-value">${specs.resolution}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Taxa:</span>
                        <span class="spec-value">${specs.refreshRate}Hz ${specs.responseTime}ms</span>
                    </div>
                `;
                break;
            case 'cooler':
                html = `
                    <div class="spec-row">
                        <span class="spec-label">Tipo:</span>
                        <span class="spec-value">${specs.type}</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">TDP Rating:</span>
                        <span class="spec-value">${specs.tdpRating}W</span>
                    </div>
                    <div class="spec-row">
                        <span class="spec-label">Altura:</span>
                        <span class="spec-value">${specs.height || specs.radiatorSize || 'N/A'}${specs.height ? 'mm' : specs.radiatorSize ? 'mm rad.' : ''}</span>
                    </div>
                `;
                break;
        }
        
        return html;
    }

    sortProducts(products) {
        return products.sort((a, b) => {
            switch (this.currentSort) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                case 'brand':
                    return a.brand.localeCompare(b.brand);
                default:
                    return 0;
            }
        });
    }

    getCategoryName(category) {
        const categoryNames = {
            'motherboard': 'Placa-mãe',
            'cpu': 'Processador',
            'ram': 'Memória RAM',
            'gpu': 'Placa de Vídeo',
            'storage': 'Armazenamento',
            'psu': 'Fonte',
            'case': 'Gabinete',
            'monitor': 'Monitor',
            'cooler': 'Cooler'
        };
        return categoryNames[category] || category;
    }

    // ==================== COMPATIBILITY SYSTEM ====================
    checkProductCompatibility(product) {
        const reasons = [];
        let compatible = true;

        if (!this.isBuildMode) return { compatible: true, reasons: [] };

        const { motherboard, cpu, ram, gpu, psu, case: pcCase } = this.buildComponents;

        switch (product.category) {
            case 'cpu':
                if (motherboard && motherboard.specs.socket !== product.specs.socket) {
                    compatible = false;
                    reasons.push(`Socket incompatível (${product.specs.socket} ≠ ${motherboard.specs.socket})`);
                }
                break;

            case 'motherboard':
                if (cpu && cpu.specs.socket !== product.specs.socket) {
                    compatible = false;
                    reasons.push(`Socket incompatível com CPU selecionado (${product.specs.socket} ≠ ${cpu.specs.socket})`);
                }
                if (ram.length > 0 && ram[0].specs.ramType !== product.specs.ramType) {
                    compatible = false;
                    reasons.push(`Tipo de RAM incompatível (${product.specs.ramType} ≠ ${ram[0].specs.ramType})`);
                }
                break;

            case 'ram':
                if (motherboard && motherboard.specs.ramType !== product.specs.ramType) {
                    compatible = false;
                    reasons.push(`Tipo de RAM incompatível (${product.specs.ramType} ≠ ${motherboard.specs.ramType})`);
                }
                if (ram.length >= 4) {
                    compatible = false;
                    reasons.push('Máximo de slots de RAM atingido (4 slots)');
                }
                break;

            case 'gpu':
                if (psu && psu.specs.wattage < product.specs.recommendedPSU) {
                    compatible = false;
                    reasons.push(`Fonte insuficiente (${psu.specs.wattage}W < ${product.specs.recommendedPSU}W recomendado)`);
                }
                if (pcCase && product.specs.length && pcCase.specs.maxGpuLength < product.specs.length) {
                    compatible = false;
                    reasons.push(`GPU muito grande para o gabinete selecionado`);
                }
                break;

            case 'psu':
                if (gpu && product.specs.wattage < gpu.specs.recommendedPSU) {
                    compatible = false;
                    reasons.push(`Potência insuficiente para GPU selecionado (${product.specs.wattage}W < ${gpu.specs.recommendedPSU}W)`);
                }
                break;

            case 'case':
                if (motherboard && !product.specs.motherboardSupport.includes(motherboard.specs.formFactor)) {
                    compatible = false;
                    reasons.push(`Formato de placa-mãe não suportado (${motherboard.specs.formFactor})`);
                }
                if (gpu && gpu.specs.length && product.specs.maxGpuLength < gpu.specs.length) {
                    compatible = false;
                    reasons.push(`GPU selecionado muito grande (${gpu.specs.length}mm)`);
                }
                break;
        }

        return { compatible, reasons };
    }

    // ==================== BUILD SYSTEM ====================
    addToBuild(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const category = product.category;
        
        // Handle array categories (storage, ram)
        if (['storage', 'ram'].includes(category)) {
            this.buildComponents[category].push(product);
        } else {
            // Handle single component categories
            if (this.buildComponents[category]) {
                this.showToast(`${this.getCategoryName(category)} substituído no seu build!`, 'info');
            }
            this.buildComponents[category] = product;
        }

        this.showToast(`${product.name} adicionado ao build!`, 'success');
        this.renderProducts();
        this.updateBuildCounter();
    }

    removeFromBuild(productId, category) {
        if (['storage', 'ram'].includes(category)) {
            this.buildComponents[category] = this.buildComponents[category].filter(p => p.id !== productId);
        } else {
            this.buildComponents[category] = null;
        }

        const product = this.products.find(p => p.id === productId);
        this.showToast(`${product.name} removido do build!`, 'info');
        this.renderProducts();
        this.updateBuildCounter();
    }

    isProductInBuild(product) {
        const category = product.category;
        
        if (['storage', 'ram'].includes(category)) {
            return this.buildComponents[category].some(p => p.id === product.id);
        } else {
            return this.buildComponents[category]?.id === product.id;
        }
    }

    clearBuild() {
        this.buildComponents = {
            motherboard: null,
            cpu: null,
            ram: [],
            gpu: null,
            storage: [],
            psu: null,
            case: null,
            monitor: null,
            cooler: null
        };
        this.updateBuildCounter();
    }

    // ==================== CART SYSTEM ====================
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.showToast(`${product.name} adicionado ao carrinho!`, 'success');
        this.updateCartCounter();
        this.saveUserPreferences();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartCounter();
        this.renderCartModal();
        this.saveUserPreferences();
    }

    updateCartQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeFromCart(productId);
            return;
        }

        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.updateCartCounter();
            this.renderCartModal();
            this.saveUserPreferences();
        }
    }

    // ==================== MODAL SYSTEM ====================
    openCartModal() {
        this.renderCartModal();
        this.openModal('cartModal');
    }

    renderCartModal() {
        const content = document.getElementById('cartModalContent');
        const total = document.getElementById('cartTotal');

        if (this.cart.length === 0) {
            content.innerHTML = `
                <div style="text-align: center; padding: 2rem;">
                    <i class="fas fa-shopping-cart" style="font-size: 3rem; color: var(--accent-gray); margin-bottom: 1rem;"></i>
                    <h3>Seu carrinho está vazio</h3>
                    <p>Adicione produtos para continuar com a compra.</p>
                </div>
            `;
            total.textContent = 'Total: R$ 0,00';
            return;
        }

        const totalPrice = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        content.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="qualcore.updateCartQuantity('${item.id}', ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="qualcore.updateCartQuantity('${item.id}', ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="btn btn-danger" onclick="qualcore.removeFromCart('${item.id}')" style="margin-left: 1rem; padding: 0.5rem;">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        total.textContent = `Total: R$ ${totalPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    }

    showProductDetails(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const modal = document.getElementById('productModal');
        const title = document.getElementById('productModalTitle');
        const content = document.getElementById('productModalContent');

        title.textContent = product.name;
        
        content.innerHTML = `
            <div style="display: flex; gap: 2rem; margin-bottom: 2rem;">
                <div style="flex-shrink: 0;">
                    <img src="${product.image}" alt="${product.name}" style="width: 200px; height: 200px; object-fit: contain; border-radius: var(--border-radius); background: var(--bg-secondary);">
                </div>
                <div style="flex: 1;">
                    <div style="display: flex; gap: 1rem; margin-bottom: 1rem;">
                        <span class="product-category">${this.getCategoryName(product.category)}</span>
                        <span class="product-brand" style="padding: 0.25rem 0.5rem; background: var(--bg-secondary); border-radius: 4px;">${product.brand}</span>
                    </div>
                    <p style="color: var(--text-secondary); margin-bottom: 1rem; line-height: 1.6;">${product.description}</p>
                    <div class="product-price" style="font-size: 1.5rem; margin-bottom: 1rem;">R$ ${product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                    <div class="product-actions">
                        ${this.isBuildMode ? `
                            <button class="btn btn-primary" onclick="qualcore.addToBuild('${product.id}'); qualcore.closeModal('productModal');">
                                <i class="fas fa-plus"></i>
                                Adicionar ao Build
                            </button>
                        ` : `
                            <button class="btn btn-primary" onclick="qualcore.addToCart('${product.id}'); qualcore.closeModal('productModal');">
                                <i class="fas fa-shopping-cart"></i>
                                Adicionar ao Carrinho
                            </button>
                        `}
                    </div>
                </div>
            </div>
            
            <div class="product-specs" style="padding: 1.5rem; background: var(--bg-secondary); border-radius: var(--border-radius);">
                <h4 style="margin-bottom: 1rem; color: var(--text-primary);">Especificações Técnicas:</h4>
                ${this.renderProductSpecs(product)}
            </div>
        `;

        this.openModal('productModal');
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ==================== CHECKOUT SYSTEM ====================
    handleCheckout() {
        if (this.cart.length === 0) {
            this.showToast('Seu carrinho está vazio!', 'error');
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        
        // Simulate checkout process
        this.showToast('Processando compra...', 'info');
        
        setTimeout(() => {
            this.cart = [];
            this.updateCartCounter();
            this.closeModal('cartModal');
            this.showToast(`Compra finalizada! Total: R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} (${itemCount} itens)`, 'success');
            this.saveUserPreferences();
        }, 2000);
    }

    // ==================== UTILITY FUNCTIONS ====================
    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        // Auto remove after 4 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 4000);
    }

    handleKeyboardShortcuts(e) {
        // Esc key to close modals/sidebar
        if (e.key === 'Escape') {
            this.closeSidebar();
            this.closeModal('cartModal');
            this.closeModal('productModal');
        }
        
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('searchInput').focus();
        }
        
        // Ctrl/Cmd + B to toggle build mode
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            this.toggleBuildMode();
        }
    }

    // ==================== DATA PERSISTENCE ====================
    saveUserPreferences() {
        const preferences = {
            isDarkMode: this.isDarkMode,
            cart: this.cart,
            buildComponents: this.buildComponents,
            currentCategory: this.currentCategory,
            currentSort: this.currentSort
        };
        
        try {
            localStorage.setItem('qualcore-preferences', JSON.stringify(preferences));
        } catch (e) {
            console.warn('Could not save user preferences:', e);
        }
    }

    loadUserPreferences() {
        try {
            const saved = localStorage.getItem('qualcore-preferences');
            if (saved) {
                const preferences = JSON.parse(saved);
                
                this.isDarkMode = preferences.isDarkMode || false;
                this.cart = preferences.cart || [];
                this.buildComponents = preferences.buildComponents || this.buildComponents;
                this.currentCategory = preferences.currentCategory || 'all';
                this.currentSort = preferences.currentSort || 'name';
                
                // Apply theme
                if (this.isDarkMode) {
                    this.toggleTheme();
                }
                
                // Set category
                this.setCategory(this.currentCategory);
                
                // Set sort
                document.getElementById('sortSelect').value = this.currentSort;
            }
        } catch (e) {
            console.warn('Could not load user preferences:', e);
        }
    }
}

// ==================== INITIALIZATION ====================
let qualcore;

document.addEventListener('DOMContentLoaded', () => {
    qualcore = new QualcoreStore();
});

// Export for global access
window.qualcore = qualcore;
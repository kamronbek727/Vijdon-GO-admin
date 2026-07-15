/* ==========================================
   VIJDON GO ADMIN - CORE LOGIC (SPA)
   ========================================== */

// 1. DEFAULT DATA SEEDING (Tashkent Lat/Longs)
const DEFAULT_STATE = {
    currentUser: null, // Stores logged in admin details
    settings: {
        acceptTime: 15,
        searchRadius: 3000,
        autoDispatch: true
    },
    tariffs: [
        { key: "START", name: "START", desc: "Iqtisodiy toifadagi oddiy tarif", basePrice: 10000, kmPrice: 2000, minPrice: 300, active: true },
        { key: "KOMFORT", name: "KOMFORT", desc: "Yuqori qulaylikdagi tarif", basePrice: 12000, kmPrice: 2500, minPrice: 350, active: true },
        { key: "BIZNES", name: "BIZNES", desc: "Premium va VIP xizmat", basePrice: 20000, kmPrice: 4000, minPrice: 500, active: true }
    ],
    drivers: [
        { id: "D1258", name: "Jasurbek", surname: "Xasanov", phone: "+998 90 123-45-67", brand: "Chevrolet", model: "Cobalt", year: "2022", color: "Oq", plate: "01 A 345 BC", rating: 4.8, status: "Faol", region: "Toshkent", city: "Toshkent", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200", created: "2024-01-12", earnings: 4250000, tripsCount: 154, completedTrips: 148, cancelledTrips: 6, acceptRate: 96, onlineTime: 42, lat: 41.311081, lng: 69.240562 },
        { id: "D1257", name: "Akmal", surname: "To'xtayev", phone: "+998 91 234-56-78", brand: "Chevrolet", model: "Nexia 3", year: "2021", color: "To'q kulrang", plate: "01 B 678 CD", rating: 4.6, status: "Faol", region: "Toshkent", city: "Toshkent", photo: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&q=80&w=200", created: "2024-02-05", earnings: 3120000, tripsCount: 110, completedTrips: 104, cancelledTrips: 6, acceptRate: 92, onlineTime: 36, lat: 41.327000, lng: 69.228500 },
        { id: "D1256", name: "Otabek", surname: "Mirzayev", phone: "+998 93 345-67-89", brand: "Chevrolet", model: "Tracker", year: "2023", color: "Qora", plate: "01 C 901 DE", rating: 4.9, status: "Faol", region: "Toshkent", city: "Toshkent", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200", created: "2024-02-18", earnings: 6480000, tripsCount: 180, completedTrips: 175, cancelledTrips: 5, acceptRate: 98, onlineTime: 50, lat: 41.315000, lng: 69.244000 },
        { id: "D1255", name: "Shaxrux", surname: "Karimov", phone: "+998 94 456-78-90", brand: "Chevrolet", model: "Malibu", year: "2022", color: "Qora", plate: "01 D 234 FF", rating: 4.7, status: "Dam olishda", region: "Toshkent", city: "Toshkent", photo: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200", created: "2024-03-01", earnings: 2850000, tripsCount: 78, completedTrips: 74, cancelledTrips: 4, acceptRate: 90, onlineTime: 28, lat: 41.332600, lng: 69.263800 },
        { id: "D1254", name: "Farrux", surname: "Olimov", phone: "+998 95 567-89-01", brand: "Chevrolet", model: "Cobalt", year: "2020", color: "Ko'k", plate: "01 E 567 FG", rating: 4.3, status: "Nofaol", region: "Samarqand", city: "Samarqand", photo: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200", created: "2024-03-10", earnings: 1450000, tripsCount: 45, completedTrips: 40, cancelledTrips: 5, acceptRate: 85, onlineTime: 15, lat: 39.654700, lng: 66.959700 }
    ],
    customers: [
        { id: "C9001", name: "Abdulloh Normurodov", phone: "+998 90 999-88-77", created: "2024-02-15", ordersCount: 24, totalSpent: 1240000, status: "Faol" },
        { id: "C9002", name: "Barno Ergasheva", phone: "+998 91 888-77-66", created: "2024-02-28", ordersCount: 15, totalSpent: 780000, status: "Faol" },
        { id: "C9003", name: "Sardor Salimov", phone: "+998 93 777-66-55", created: "2024-03-05", ordersCount: 8, totalSpent: 350000, status: "Faol" },
        { id: "C9004", name: "Madina Alimova", phone: "+998 94 666-55-44", created: "2024-03-12", ordersCount: 3, totalSpent: 120000, status: "Bloklangan" }
    ],
    orders: [
        {
            id: "12540",
            customerName: "Abdulloh Normurodov",
            customerPhone: "+998 90 999-88-77",
            addressFrom: "Navoiy sh., Navbahor MFY",
            addressTo: "Tashkent City Park",
            driverId: "D1258",
            driverName: "Jasurbek Xasanov",
            driverPhone: "+998 90 123-45-67",
            driverCar: "Cobalt (01 A 345 BC)",
            tariff: "START",
            price: 45000,
            status: "Bajarilmoqda",
            date: "2026-07-15",
            time: "12:45",
            timeCreated: "12:40",
            timeAccepted: "12:41",
            timeStarted: "12:43",
            timeEnded: "--:--",
            distance: "4.2 km",
            passengers: [
                { ism: "Abdulloh Normurodov", telefon: "+998 90 999-88-77", olib_ketilgan: "Navoiy sh., Navbahor MFY", tushirilgan: "Tashkent City Park" },
                { ism: "Madina Normurodova", telefon: "+998 90 111-22-33", olib_ketilgan: "Navoiy sh., Navbahor MFY", tushirilgan: "Tashkent City Park" }
            ],
            routeCoordinates: [[41.311081, 69.240562], [41.315000, 69.244000]]
        },
        {
            id: "12539",
            customerName: "Barno Ergasheva",
            customerPhone: "+998 91 888-77-66",
            addressFrom: "Chorsu bozori",
            addressTo: "Amir Temur xiyoboni",
            driverId: "D1257",
            driverName: "Akmal To'xtayev",
            driverPhone: "+998 91 234-56-78",
            driverCar: "Nexia 3 (01 B 678 CD)",
            tariff: "KOMFORT",
            price: 28000,
            status: "Bajarilgan",
            date: "2026-07-15",
            time: "11:20",
            timeCreated: "11:05",
            timeAccepted: "11:07",
            timeStarted: "11:10",
            timeEnded: "11:20",
            distance: "3.5 km",
            passengers: [
                { ism: "Barno Ergasheva", telefon: "+998 91 888-77-66", olib_ketilgan: "Chorsu bozori", tushirilgan: "Amir Temur xiyoboni" }
            ],
            routeCoordinates: [[41.327000, 69.228500], [41.311300, 69.279700]]
        },
        {
            id: "12538",
            customerName: "Sardor Salimov",
            customerPhone: "+998 93 777-66-55",
            addressFrom: "Toshkent Aeroporti",
            addressTo: "Minor Masjidi",
            driverId: "D1256",
            driverName: "Otabek Mirzayev",
            driverPhone: "+998 93 345-67-89",
            driverCar: "Tracker (01 C 901 DE)",
            tariff: "BIZNES",
            price: 65000,
            status: "Bajarilgan",
            date: "2026-07-14",
            time: "18:40",
            timeCreated: "18:15",
            timeAccepted: "18:18",
            timeStarted: "18:22",
            timeEnded: "18:40",
            distance: "8.2 km",
            passengers: [
                { ism: "Sardor Salimov", telefon: "+998 93 777-66-55", olib_ketilgan: "Toshkent Aeroporti", tushirilgan: "Minor Masjidi" }
            ],
            routeCoordinates: [[41.258000, 69.281000], [41.332600, 69.263800]]
        },
        {
            id: "12537",
            customerName: "Shirin Gulyamova",
            customerPhone: "+998 99 555-44-33",
            addressFrom: "Bodomzor metro",
            addressTo: "Mega Planet",
            driverId: "",
            driverName: "Haydovchi qidirilmoqda",
            driverPhone: "",
            driverCar: "",
            tariff: "START",
            price: 15000,
            status: "Haydovchi qidirilmoqda",
            date: "2026-07-15",
            time: "18:02",
            timeCreated: "18:02",
            timeAccepted: "--:--",
            timeStarted: "--:--",
            timeEnded: "--:--",
            distance: "2.8 km",
            passengers: [
                { ism: "Shirin Gulyamova", telefon: "+998 99 555-44-33", olib_ketilgan: "Bodomzor metro", tushirilgan: "Mega Planet" }
            ],
            routeCoordinates: [[41.339800, 69.278500], [41.368800, 69.288900]]
        },
        {
            id: "12536",
            customerName: "Zafar Qodirov",
            customerPhone: "+998 90 222-33-44",
            addressFrom: "Next Mall",
            addressTo: "Buyuk Ipak Yo'li metro",
            driverId: "D1258",
            driverName: "Jasurbek Xasanov",
            driverPhone: "+998 90 123-45-67",
            driverCar: "Cobalt (01 A 345 BC)",
            tariff: "START",
            price: 32000,
            status: "Bekor qilingan",
            date: "2026-07-15",
            time: "10:15",
            timeCreated: "10:10",
            timeAccepted: "10:12",
            timeStarted: "--:--",
            timeEnded: "--:--",
            distance: "7.1 km",
            passengers: [
                { ism: "Zafar Qodirov", telefon: "+998 90 222-33-44", olib_ketilgan: "Next Mall", tushirilgan: "Buyuk Ipak Yo'li metro" }
            ],
            routeCoordinates: [[41.303200, 69.249800], [41.326200, 69.327200]]
        }
    ],
    payments: [
        { id: "P5001", date: "2026-07-15", orderId: "12539", customerName: "Barno Ergasheva", driverName: "Akmal To'xtayev", amount: 28000, type: "Karta", commission: 5600, status: "Muvaffaqiyatli" },
        { id: "P5002", date: "2026-07-14", orderId: "12538", customerName: "Sardor Salimov", driverName: "Otabek Mirzayev", amount: 65000, type: "Naqd", commission: 13000, status: "Muvaffaqiyatli" }
    ],
    chats: [
        {
            id: "CH-01",
            name: "Jasurbek Xasanov",
            role: "Haydovchi",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
            unread: 1,
            lastMsgTime: "17:50",
            messages: [
                { sender: "driver", text: "Assalomu alaykum, buyurtma navigatsiyasida xatolik borga o'xshaydi.", time: "17:48" },
                { sender: "admin", text: "Va alaykum assalom. Qaysi buyurtmada aynan?", time: "17:49" },
                { sender: "driver", text: "Oxirgi buyurtmada, yo'nalish noto'g'ri ko'rsatilyapti.", time: "17:50" }
            ]
        },
        {
            id: "CH-02",
            name: "Abdulloh Normurodov",
            role: "Mijoz",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
            unread: 0,
            lastMsgTime: "Yesterday",
            messages: [
                { sender: "customer", text: "Mashinada sumkamni unutib qoldiribman, qanday bog'lansam bo'ladi?", time: "Kecha 14:15" },
                { sender: "admin", text: "Assalomu alaykum. Safar tarixidan haydovchining ma'lumotlarini topishingiz mumkin. Hozir biz ham bog'lanamiz.", time: "Kecha 14:22" }
            ]
        }
    ],
    promotions: [
        { id: "PR-01", title: "Yozgi bonus kampaniyasi", text: "Haydovchilar uchun har bir 10 ta bajarilgan safar uchun qo'shimcha 50,000 so'm bonus!", target: "drivers", date: "2026-07-10", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=300" }
    ],
    notifications: [
        { id: "N-01", title: "Yangi buyurtma", text: "Yangi buyurtma yaratildi (ID #12540). Haydovchi qidirilmoqda.", unread: true, time: "18:02" },
        { id: "N-02", title: "Haydovchi ro'yxatdan o'tdi", text: "Yangi haydovchi Akmal To'xtayev tizimga qo'shildi.", unread: true, time: "17:15" }
    ]
};

// 2. MAIN STATE STORE
let state = null;

function loadState() {
    const saved = localStorage.getItem('vijdon_admin_state');
    if (saved) {
        try {
            state = JSON.parse(saved);
        } catch (e) {
            console.error("State parse error, fallback to default", e);
            state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        }
    } else {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        saveState();
    }
}

function saveState() {
    localStorage.setItem('vijdon_admin_state', JSON.stringify(state));
}

// 3. CORE APP ROUTING & GLOBAL EVENT HANDLERS
document.addEventListener("DOMContentLoaded", () => {
    loadState();
    initApp();
});

// Yandex Map reference
let yMapInstance = null;
let orderMapInstance = null;

// Apex Chart references
let dashAreaChart = null;
let dashDonutChart = null;
let statsOrdersChart = null;
let statsRevenueChart = null;

function initApp() {
    setupAuth();
    setupNavigation();
    setupDriverOperations();
    setupTariffOperations();
    setupPromotionOperations();
    setupChats();
    setupSettings();
    setupNotifications();
    
    // Live update simulator
    startLiveSimulation();

    // Trigger visual rendering based on current state
    if (state.currentUser) {
        showAdminContainer();
    } else {
        showLoginContainer();
    }
}

// 4. AUTH FLOW
function setupAuth() {
    const loginForm = document.getElementById("login-form");
    const errorMsg = document.getElementById("login-error");
    const togglePw = document.getElementById("toggle-pw-btn");
    const pwInput = document.getElementById("password");
    const logoutBtn = document.getElementById("logout-btn");

    togglePw.addEventListener("click", () => {
        if (pwInput.type === "password") {
            pwInput.type = "text";
            togglePw.className = "fa-regular fa-eye-slash toggle-password";
        } else {
            pwInput.type = "password";
            togglePw.className = "fa-regular fa-eye toggle-password";
        }
    });

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const username = document.getElementById("username").value.trim();
        const pw = pwInput.value.trim();
        const rememberMe = document.getElementById("remember-me").checked;

        // Login Check: accepts admin / admin
        if ((username === "admin" || username === "+998901234567") && pw === "admin") {
            state.currentUser = { username: "Super Admin", role: "Admin" };
            errorMsg.style.display = "none";
            if (rememberMe) {
                saveState();
            }
            showAdminContainer();
        } else {
            errorMsg.innerText = "Xato ma'lumotlar! Telefon: admin, Parol: admin";
            errorMsg.style.display = "block";
        }
    });

    logoutBtn.addEventListener("click", () => {
        state.currentUser = null;
        saveState();
        showLoginContainer();
    });
}

function showLoginContainer() {
    document.getElementById("login-container").classList.add("active");
    document.getElementById("admin-container").classList.remove("active");
}

function showAdminContainer() {
    document.getElementById("login-container").classList.remove("active");
    document.getElementById("admin-container").classList.add("active");
    // Switch to default Asosiy tab
    switchPage("asosiy");
}

// 5. NAVIGATION SWITCHER
function setupNavigation() {
    const menuItems = document.querySelectorAll(".sidebar-menu .menu-item");
    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            const page = item.getAttribute("data-page");
            switchPage(page);
        });
    });

    // View All links redirect to Orders
    document.getElementById("dash-view-all-orders-btn").addEventListener("click", () => {
        switchPage("buyurtmalar");
    });
}

function switchPage(pageId) {
    // 1. Highlight active menu in sidebar
    const menuItems = document.querySelectorAll(".sidebar-menu .menu-item");
    menuItems.forEach(item => {
        if (item.getAttribute("data-page") === pageId) {
            item.classList.add("active");
        } else {
            item.classList.remove("active");
        }
    });

    // 2. Hide all page-view sections, show selected
    const pages = document.querySelectorAll(".page-view");
    pages.forEach(p => p.classList.remove("active"));
    
    const targetPage = document.getElementById(`view-${pageId}`);
    if (targetPage) {
        targetPage.classList.add("active");
    }

    // 3. Update Header Title
    const titleMap = {
        asosiy: "Asosiy",
        buyurtmalar: "Buyurtmalar",
        haydovchilar: "Haydovchilar",
        mijozlar: "Mijozlar",
        safarlar: "Safarlar",
        jonli_xarita: "Jonli xarita",
        xabarlar: "Xabarlar",
        tariflar: "Tariflar",
        tolovlar: "To'lovlar",
        statistika: "Statistika",
        sozlamalar: "Sozlamalar"
    };
    
    document.getElementById("header-page-title").innerText = titleMap[pageId] || "Vijdon GO";

    // 4. Render page contents
    triggerPageRender(pageId);
}

function triggerPageRender(pageId) {
    // Date picker is usually shown on dashboard or statistics
    const dateSelector = document.getElementById("header-date-selector");
    if (pageId === "asosiy" || pageId === "statistika" || pageId === "tolovlar") {
        dateSelector.style.display = "flex";
    } else {
        dateSelector.style.display = "none";
    }

    switch (pageId) {
        case "asosiy":
            renderDashboard();
            break;
        case "buyurtmalar":
            renderOrders();
            break;
        case "haydovchilar":
            renderDrivers();
            break;
        case "mijozlar":
            renderCustomers();
            break;
        case "safarlar":
            renderTrips();
            break;
        case "jonli_xarita":
            initYandexLiveMap();
            break;
        case "xabarlar":
            renderChatsPane();
            break;
        case "tariflar":
            renderTariffs();
            break;
        case "tolovlar":
            renderPayments();
            break;
        case "statistika":
            renderStatistics();
            break;
        case "sozlamalar":
            renderSettings();
            break;
    }
}

// 6. ASOSIY (DASHBOARD) RENDER
function renderDashboard() {
    // KPI Data computation
    const totalOrders = state.orders.length;
    const activeDrivers = state.drivers.filter(d => d.status === "Faol").length;
    const totalCustomers = state.customers.length;
    
    let totalRevenue = 0;
    state.orders.forEach(o => {
        if (o.status === "Bajarilgan" || o.status === "Bajarilmoqda") {
            totalRevenue += o.price;
        }
    });

    document.getElementById("kpi-orders-count").innerText = totalOrders.toLocaleString();
    document.getElementById("kpi-drivers-count").innerText = activeDrivers.toLocaleString();
    document.getElementById("kpi-customers-count").innerText = totalCustomers.toLocaleString();
    document.getElementById("kpi-revenue-count").innerText = totalRevenue.toLocaleString() + " so'm";

    // Weekly orders Apex chart
    setTimeout(() => {
        initDashboardAreaChart();
        initDashboardDonutChart();
    }, 100);

    // Recent orders table (show last 5 orders)
    const tbody = document.getElementById("dashboard-recent-orders");
    tbody.innerHTML = "";
    const sorted = [...state.orders].sort((a,b) => b.id.localeCompare(a.id)).slice(0, 5);
    
    sorted.forEach(o => {
        const tr = document.createElement("tr");
        const statusClass = o.status.replace(/\s+/g, '').toLowerCase();
        
        tr.innerHTML = `
            <td>#${o.id}</td>
            <td><strong>${o.customerName}</strong></td>
            <td>${o.addressTo}</td>
            <td>${o.driverName || '<span class="text-muted">Mavjud emas</span>'}</td>
            <td><span class="badge badge-${statusClass}">${o.status}</span></td>
            <td><strong>${o.price.toLocaleString()} so'm</strong></td>
            <td>${o.time}</td>
        `;
        
        tr.addEventListener("click", () => {
            openOrderDetailsModal(o.id);
        });
        tbody.appendChild(tr);
    });
}

function initDashboardAreaChart() {
    const chartContainer = document.getElementById("orders-area-chart");
    if (!chartContainer) return;
    chartContainer.innerHTML = "";

    // Mock weekly metrics
    const options = {
        series: [{
            name: 'Buyurtmalar',
            data: [310, 400, 280, 510, 420, 109, 100]
        }],
        chart: {
            height: 280,
            type: 'area',
            toolbar: { show: false },
            fontFamily: 'Inter, sans-serif'
        },
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth', colors: ['#FFCC00'] },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.45,
                opacityTo: 0.05,
                colorStops: [
                    { offset: 0, color: "#FFCC00", opacity: 0.45 },
                    { offset: 100, color: "#FFCC00", opacity: 0.05 }
                ]
            }
        },
        xaxis: {
            categories: ["15 may", "16 may", "17 may", "18 may", "19 may", "20 may", "21 may"]
        },
        tooltip: {
            y: { formatter: (val) => val + " ta buyurtma" }
        },
        grid: { borderColor: '#E2E8F0' }
    };

    if (dashAreaChart) {
        dashAreaChart.destroy();
    }
    dashAreaChart = new ApexCharts(chartContainer, options);
    dashAreaChart.render();
}

function initDashboardDonutChart() {
    const chartContainer = document.getElementById("orders-status-donut");
    if (!chartContainer) return;
    chartContainer.innerHTML = "";

    // Dynamic Donut calculations
    const done = state.orders.filter(o => o.status === "Bajarilgan").length;
    const pending = state.orders.filter(o => o.status === "Bajarilmoqda" || o.status === "Yangi" || o.status === "Qabul qilindi" || o.status === "Haydovchi qidirilmoqda").length;
    const cancelled = state.orders.filter(o => o.status === "Bekor qilingan").length;
    const total = done + pending + cancelled;

    const options = {
        series: [done, pending, cancelled],
        labels: ['Bajarilgan', 'Bajarilmoqda', 'Bekor qilingan'],
        colors: ['#10B981', '#FFCC00', '#EF4444'],
        chart: {
            type: 'donut',
            height: 220,
            fontFamily: 'Inter, sans-serif'
        },
        plotOptions: {
            pie: {
                donut: {
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: 'Jami',
                            formatter: () => total
                        }
                    }
                }
            }
        },
        legend: { position: 'bottom' },
        dataLabels: { enabled: false }
    };

    if (dashDonutChart) {
        dashDonutChart.destroy();
    }
    dashDonutChart = new ApexCharts(chartContainer, options);
    dashDonutChart.render();
}

// 7. BUYURTMALAR (ORDERS) PAGE RENDER
let ordersPage = 1;
const ordersLimit = 10;

function renderOrders() {
    const search = document.getElementById("order-search").value.toLowerCase();
    const statusFilter = document.getElementById("order-status-filter").value;
    const driverFilter = document.getElementById("order-driver-filter").value;
    const dateFilter = document.getElementById("order-date-filter").value;
    
    // Populate driver options in select
    const driverSelect = document.getElementById("order-driver-filter");
    const currentVal = driverSelect.value;
    driverSelect.innerHTML = `<option value="all">Haydovchi: Barchasi</option>`;
    state.drivers.forEach(d => {
        driverSelect.innerHTML += `<option value="${d.id}">${d.name} ${d.surname}</option>`;
    });
    driverSelect.value = currentVal;

    // Filtering logic
    let filtered = state.orders.filter(o => {
        const matchesSearch = o.customerName.toLowerCase().includes(search) || 
                              o.addressFrom.toLowerCase().includes(search) || 
                              o.addressTo.toLowerCase().includes(search) || 
                              o.id.includes(search);
        const matchesStatus = statusFilter === "all" || o.status === statusFilter;
        const matchesDriver = driverFilter === "all" || o.driverId === driverFilter;
        const matchesDate = !dateFilter || o.date === dateFilter;

        return matchesSearch && matchesStatus && matchesDriver && matchesDate;
    });

    // Pagination
    const total = filtered.length;
    const totalPages = Math.ceil(total / ordersLimit) || 1;
    if (ordersPage > totalPages) ordersPage = totalPages;
    const startIdx = (ordersPage - 1) * ordersLimit;
    const paginated = filtered.slice(startIdx, startIdx + ordersLimit);

    document.getElementById("orders-pagination-info").innerText = `Jami ${total} ta buyurtmadan ${startIdx + 1}-${Math.min(startIdx + ordersLimit, total)} ko'rsatilmoqda`;

    const tbody = document.getElementById("orders-table-body");
    tbody.innerHTML = "";

    paginated.forEach(o => {
        const tr = document.createElement("tr");
        const statusClass = o.status.replace(/\s+/g, '').toLowerCase();

        tr.innerHTML = `
            <td>#${o.id}</td>
            <td><strong>${o.customerName}</strong><br><span style="font-size:11px;color:#64748B;">${o.customerPhone}</span></td>
            <td>${o.addressFrom}</td>
            <td>${o.addressTo}</td>
            <td>${o.driverName || '<span class="text-muted">Qidirilmoqda</span>'}</td>
            <td><span class="badge badge-warning">${o.tariff}</span></td>
            <td><strong>${o.price.toLocaleString()} so'm</strong></td>
            <td><span class="badge badge-${statusClass}">${o.status}</span></td>
            <td>${o.date} ${o.time}</td>
            <td>
                <div class="action-btns">
                    <button class="btn-action open-order-btn" title="Ko'rish"><i class="fa-regular fa-eye"></i></button>
                </div>
            </td>
        `;

        tr.querySelector(".open-order-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            openOrderDetailsModal(o.id);
        });
        
        tr.addEventListener("click", () => {
            openOrderDetailsModal(o.id);
        });

        tbody.appendChild(tr);
    });

    // Render pagination buttons
    const paginDiv = document.getElementById("orders-pagination-buttons");
    paginDiv.innerHTML = "";
    
    // Prev
    const prevBtn = document.createElement("button");
    prevBtn.className = "pagination-btn";
    prevBtn.innerHTML = "&laquo;";
    prevBtn.disabled = ordersPage === 1;
    prevBtn.addEventListener("click", () => { if(ordersPage > 1) { ordersPage--; renderOrders(); } });
    paginDiv.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.className = `pagination-btn ${ordersPage === i ? 'active' : ''}`;
        btn.innerText = i;
        btn.addEventListener("click", () => { ordersPage = i; renderOrders(); });
        paginDiv.appendChild(btn);
    }

    // Next
    const nextBtn = document.createElement("button");
    nextBtn.className = "pagination-btn";
    nextBtn.innerHTML = "&raquo;";
    nextBtn.disabled = ordersPage === totalPages;
    nextBtn.addEventListener("click", () => { if(ordersPage < totalPages) { ordersPage++; renderOrders(); } });
    paginDiv.appendChild(nextBtn);

    // Setup input filters events
    setupFilterEvents("order");
}

function setupFilterEvents(type) {
    const searchInput = document.getElementById(`${type}-search`);
    const statusSelect = document.getElementById(`${type}-status-filter`);
    
    if (searchInput && !searchInput.dataset.listening) {
        searchInput.dataset.listening = true;
        searchInput.addEventListener("input", () => {
            if (type === "order") { ordersPage = 1; renderOrders(); }
            else if (type === "driver") { driversPage = 1; renderDrivers(); }
            else if (type === "customer") { renderCustomers(); }
        });
    }

    if (statusSelect && !statusSelect.dataset.listening) {
        statusSelect.dataset.listening = true;
        statusSelect.addEventListener("change", () => {
            if (type === "order") { ordersPage = 1; renderOrders(); }
            else if (type === "driver") { driversPage = 1; renderDrivers(); }
            else if (type === "customer") { renderCustomers(); }
        });
    }

    if (type === "order") {
        const drFilter = document.getElementById("order-driver-filter");
        const dtFilter = document.getElementById("order-date-filter");
        if(drFilter && !drFilter.dataset.listening) {
            drFilter.dataset.listening = true;
            drFilter.addEventListener("change", () => { ordersPage = 1; renderOrders(); });
        }
        if(dtFilter && !dtFilter.dataset.listening) {
            dtFilter.dataset.listening = true;
            dtFilter.addEventListener("change", () => { ordersPage = 1; renderOrders(); });
        }
    }
}

// 8. HAYDOVCHILAR (DRIVERS) PAGE RENDER
let driversPage = 1;
const driversLimit = 5;

function renderDrivers() {
    const search = document.getElementById("driver-search").value.toLowerCase();
    const statusFilter = document.getElementById("driver-status-filter").value;
    const cityFilter = document.getElementById("driver-city-filter").value;

    let filtered = state.drivers.filter(d => {
        const matchesSearch = d.name.toLowerCase().includes(search) || 
                              d.surname.toLowerCase().includes(search) || 
                              d.phone.includes(search) || 
                              d.id.toLowerCase().includes(search);
        const matchesStatus = statusFilter === "all" || d.status === statusFilter;
        const matchesCity = cityFilter === "all" || d.city === cityFilter;
        return matchesSearch && matchesStatus && matchesCity;
    });

    const total = filtered.length;
    const totalPages = Math.ceil(total / driversLimit) || 1;
    if (driversPage > totalPages) driversPage = totalPages;
    const startIdx = (driversPage - 1) * driversLimit;
    const paginated = filtered.slice(startIdx, startIdx + driversLimit);

    document.getElementById("drivers-pagination-info").innerText = `Jami ${total} ta haydovchidan ${startIdx + 1}-${Math.min(startIdx + driversLimit, total)} ko'rsatilmoqda`;

    const tbody = document.getElementById("drivers-table-body");
    tbody.innerHTML = "";

    paginated.forEach(d => {
        const tr = document.createElement("tr");
        const statusClass = d.status.replace(/\s+/g, '').toLowerCase();

        tr.innerHTML = `
            <td>#${d.id}</td>
            <td>
                <div class="table-avatar-cell">
                    <img src="${d.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}" alt="Driver photo">
                    <div class="name-plate">
                        <strong>${d.name} ${d.surname}</strong>
                    </div>
                </div>
            </td>
            <td>${d.phone}</td>
            <td>${d.brand} ${d.model}<br><span style="font-size:11px;color:#64748B;">${d.plate}</span></td>
            <td><strong>${d.rating}</strong> <i class="fa-solid fa-star text-yellow" style="font-size:11px;"></i></td>
            <td><span class="badge badge-${statusClass}">${d.status}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-action edit-driver-btn" title="Tahrirlash"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="btn-action delete-driver-btn" title="O'chirish"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </td>
        `;

        // Event Listeners
        tr.querySelector(".edit-driver-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            openEditDriverModal(d.id);
        });

        tr.querySelector(".delete-driver-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            openConfirmModal(`Haqiqatan ham haydovchi #${d.id} (${d.name} ${d.surname}) ni arxivlamoqchimisiz?`, () => {
                // Soft delete
                state.drivers = state.drivers.filter(drv => drv.id !== d.id);
                saveState();
                renderDrivers();
            });
        });

        tr.addEventListener("click", () => {
            openDriverDetailsModal(d.id);
        });

        tbody.appendChild(tr);
    });

    // Render pagination buttons
    const paginDiv = document.getElementById("drivers-pagination-buttons");
    paginDiv.innerHTML = "";

    // Prev
    const prevBtn = document.createElement("button");
    prevBtn.className = "pagination-btn";
    prevBtn.innerHTML = "&laquo;";
    prevBtn.disabled = driversPage === 1;
    prevBtn.addEventListener("click", () => { if(driversPage > 1) { driversPage--; renderDrivers(); } });
    paginDiv.appendChild(prevBtn);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.className = `pagination-btn ${driversPage === i ? 'active' : ''}`;
        btn.innerText = i;
        btn.addEventListener("click", () => { driversPage = i; renderDrivers(); });
        paginDiv.appendChild(btn);
    }

    // Next
    const nextBtn = document.createElement("button");
    nextBtn.className = "pagination-btn";
    nextBtn.innerHTML = "&raquo;";
    nextBtn.disabled = driversPage === totalPages;
    nextBtn.addEventListener("click", () => { if(driversPage < totalPages) { driversPage++; renderDrivers(); } });
    paginDiv.appendChild(nextBtn);

    setupFilterEvents("driver");
    
    // Shahar filter trigger reload
    const cityFilterSel = document.getElementById("driver-city-filter");
    if (cityFilterSel && !cityFilterSel.dataset.listening) {
        cityFilterSel.dataset.listening = true;
        cityFilterSel.addEventListener("change", () => { driversPage = 1; renderDrivers(); });
    }
}

// 9. DRIVER CRUD FORM ACTIONS
function setupDriverOperations() {
    const addBtn = document.getElementById("btn-add-driver");
    const closeBtn = document.getElementById("btn-close-driver-modal");
    const cancelBtn = document.getElementById("btn-cancel-driver-modal");
    const modal = document.getElementById("modal-driver");
    const form = document.getElementById("driver-form");

    addBtn.addEventListener("click", () => {
        document.getElementById("driver-modal-title").innerText = "Yangi haydovchi qo'shish";
        document.getElementById("btn-submit-driver-modal").innerText = "Haydovchi qo'shish";
        form.reset();
        document.getElementById("driver-form-id").value = "";
        modal.classList.add("active");
    });

    closeBtn.addEventListener("click", () => modal.classList.remove("active"));
    cancelBtn.addEventListener("click", () => modal.classList.remove("active"));

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const id = document.getElementById("driver-form-id").value;
        const name = document.getElementById("driver-name").value;
        const surname = document.getElementById("driver-surname").value;
        const phone = document.getElementById("driver-phone").value;
        const photo = document.getElementById("driver-photo").value;
        const region = document.getElementById("driver-region").value;
        const city = document.getElementById("driver-city").value;
        const brand = document.getElementById("driver-car-brand").value;
        const model = document.getElementById("driver-car-model").value;
        const year = document.getElementById("driver-car-year").value;
        const color = document.getElementById("driver-car-color").value;
        const plate = document.getElementById("driver-car-plate").value;
        const tariff = document.getElementById("driver-tariff").value;
        const status = document.getElementById("driver-status").value;

        if (id) {
            // Edit existing
            const dIdx = state.drivers.findIndex(d => d.id === id);
            if (dIdx > -1) {
                state.drivers[dIdx] = {
                    ...state.drivers[dIdx],
                    name, surname, phone, photo, region, city, brand, model, year, color, plate, tariff, status
                };
            }
        } else {
            // Create new
            const newId = "D" + Math.floor(1000 + Math.random() * 9000);
            const newDriver = {
                id: newId,
                name, surname, phone, photo: photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
                region, city, brand, model, year, color, plate, tariff, status,
                rating: 5.0, created: new Date().toISOString().split('T')[0],
                earnings: 0, tripsCount: 0, completedTrips: 0, cancelledTrips: 0, acceptRate: 100, onlineTime: 0,
                lat: 41.311081 + (Math.random() - 0.5) * 0.02,
                lng: 69.240562 + (Math.random() - 0.5) * 0.02
            };
            state.drivers.push(newDriver);

            // Log notification
            state.notifications.unshift({
                id: "N-" + Date.now(),
                title: "Yangi haydovchi qo'shildi",
                text: `${name} ${surname} tizimda ro'yxatdan o'tdi.`,
                unread: true,
                time: new Date().toLocaleTimeString().slice(0,5)
            });
        }

        saveState();
        modal.classList.remove("active");
        renderDrivers();
        updateNotificationsBell();
    });
}

function openEditDriverModal(id) {
    const d = state.drivers.find(drv => drv.id === id);
    if (!d) return;

    document.getElementById("driver-modal-title").innerText = "Haydovchini tahrirlash";
    document.getElementById("btn-submit-driver-modal").innerText = "Saqlash";

    document.getElementById("driver-form-id").value = d.id;
    document.getElementById("driver-name").value = d.name;
    document.getElementById("driver-surname").value = d.surname;
    document.getElementById("driver-phone").value = d.phone;
    document.getElementById("driver-photo").value = d.photo || "";
    document.getElementById("driver-region").value = d.region;
    document.getElementById("driver-city").value = d.city;
    document.getElementById("driver-car-brand").value = d.brand;
    document.getElementById("driver-car-model").value = d.model;
    document.getElementById("driver-car-year").value = d.year;
    document.getElementById("driver-car-color").value = d.color;
    document.getElementById("driver-car-plate").value = d.plate;
    document.getElementById("driver-tariff").value = d.tariff;
    document.getElementById("driver-status").value = d.status;

    document.getElementById("modal-driver").classList.add("active");
}

// 10. DRIVER DETAILS WINDOW MODAL
function openDriverDetailsModal(id) {
    const d = state.drivers.find(drv => drv.id === id);
    if (!d) return;

    document.getElementById("det-driver-photo").src = d.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200";
    document.getElementById("det-driver-fullname").innerText = `${d.name} ${d.surname}`;
    document.getElementById("det-driver-status").innerText = d.status;
    document.getElementById("det-driver-status").className = `badge badge-${d.status.replace(/\s+/g, '').toLowerCase()}`;
    document.getElementById("det-driver-id").innerText = `#${d.id}`;
    document.getElementById("det-driver-phone").innerText = d.phone;
    document.getElementById("det-driver-car").innerText = `${d.brand} ${d.model}, ${d.year} (${d.color})`;
    document.getElementById("det-driver-plate").innerText = d.plate;
    document.getElementById("det-driver-city").innerText = `${d.city}, ${d.region}`;
    document.getElementById("det-driver-tariff").innerText = d.tariff;
    document.getElementById("det-driver-rating").innerText = d.rating;
    document.getElementById("det-driver-created").innerText = d.created;

    // Performance Stats
    document.getElementById("det-stat-trips").innerText = `${d.tripsCount} ta`;
    document.getElementById("det-stat-completed").innerText = `${d.completedTrips} ta`;
    document.getElementById("det-stat-cancelled").innerText = `${d.cancelledTrips} ta`;
    document.getElementById("det-stat-accept").innerText = `${d.acceptRate}%`;
    document.getElementById("det-stat-earnings").innerText = `${d.earnings.toLocaleString()} so'm`;
    document.getElementById("det-stat-online").innerText = `${d.onlineTime} soat`;

    // History Table
    const tbody = document.getElementById("det-driver-history");
    tbody.innerHTML = "";
    const driverTrips = state.orders.filter(o => o.driverId === d.id);

    if (driverTrips.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted">Safar tarixi topilmadi</td></tr>`;
    } else {
        driverTrips.forEach(t => {
            const statusClass = t.status.replace(/\s+/g, '').toLowerCase();
            tbody.innerHTML += `
                <tr>
                    <td>#${t.id}</td>
                    <td>${t.customerName}</td>
                    <td>${t.addressFrom}</td>
                    <td>${t.addressTo}</td>
                    <td>${t.price.toLocaleString()} so'm</td>
                    <td><span class="badge badge-${statusClass}">${t.status}</span></td>
                    <td>${t.date}</td>
                </tr>
            `;
        });
    }

    // Unblock / Block buttons toggle
    const blockBtn = document.getElementById("btn-det-block");
    const unblockBtn = document.getElementById("btn-det-unblock");

    if (d.status === "Bloklangan") {
        blockBtn.style.display = "none";
        unblockBtn.style.display = "inline-flex";
    } else {
        blockBtn.style.display = "inline-flex";
        unblockBtn.style.display = "none";
    }

    // Modal action buttons
    const closeBtn = document.getElementById("btn-close-driver-details");
    const footerClose = document.getElementById("btn-det-close");
    const modal = document.getElementById("modal-driver-details");

    const clearListeners = () => {
        closeBtn.replaceWith(closeBtn.cloneNode(true));
        footerClose.replaceWith(footerClose.cloneNode(true));
        document.getElementById("btn-det-edit").replaceWith(document.getElementById("btn-det-edit").cloneNode(true));
        blockBtn.replaceWith(blockBtn.cloneNode(true));
        unblockBtn.replaceWith(unblockBtn.cloneNode(true));
        document.getElementById("btn-det-delete").replaceWith(document.getElementById("btn-det-delete").cloneNode(true));
    };

    clearListeners();

    document.getElementById("btn-close-driver-details").addEventListener("click", () => modal.classList.remove("active"));
    document.getElementById("btn-det-close").addEventListener("click", () => modal.classList.remove("active"));

    document.getElementById("btn-det-edit").addEventListener("click", () => {
        modal.classList.remove("active");
        openEditDriverModal(d.id);
    });

    document.getElementById("btn-det-block").addEventListener("click", () => {
        openConfirmModal(`Haydovchi ${d.name} ni bloklamoqchimisiz?`, () => {
            d.status = "Bloklangan";
            saveState();
            modal.classList.remove("active");
            renderDrivers();
        });
    });

    document.getElementById("btn-det-unblock").addEventListener("click", () => {
        openConfirmModal(`Haydovchi ${d.name} ni blokdan chiqarmoqchimisiz?`, () => {
            d.status = "Faol";
            saveState();
            modal.classList.remove("active");
            renderDrivers();
        });
    });

    document.getElementById("btn-det-delete").addEventListener("click", () => {
        openConfirmModal(`Haqiqatan ham haydovchi #${d.id} ni arxivlamoqchimisiz?`, () => {
            state.drivers = state.drivers.filter(drv => drv.id !== d.id);
            saveState();
            modal.classList.remove("active");
            renderDrivers();
        });
    });

    modal.classList.add("active");
}

// 11. ORDER DETAILS VIEW MODAL
function openOrderDetailsModal(id) {
    const o = state.orders.find(ord => ord.id === id);
    if (!o) return;

    document.getElementById("ord-id-title").innerText = `#${o.id}`;
    
    const statusBadge = document.getElementById("ord-status-badge");
    statusBadge.innerText = o.status;
    statusBadge.className = `badge badge-${o.status.replace(/\s+/g, '').toLowerCase()}`;

    // Render passengers list (supporting multi-passenger tracing)
    const passContainer = document.getElementById("ord-passengers-container");
    passContainer.innerHTML = "";
    if (o.passengers && o.passengers.length > 0) {
        o.passengers.forEach(p => {
            passContainer.innerHTML += `
                <div class="details-user-box" style="margin-bottom:8px;">
                    <div class="avatar-large-placeholder" style="width:32px; height:32px; font-size:12px;">${p.ism[0]}</div>
                    <div>
                        <strong>${p.ism}</strong>
                        <p style="font-size:12px; margin-top:2px;">Tel: ${p.telefon}</p>
                        <p style="font-size:11px; color:#64748B; margin-top:4px;"><i class="fa-solid fa-location-dot text-yellow"></i> <strong>A:</strong> ${p.olib_ketilgan}</p>
                        <p style="font-size:11px; color:#64748B;"><i class="fa-solid fa-location-dot text-red"></i> <strong>B:</strong> ${p.tushirilgan}</p>
                    </div>
                </div>
            `;
        });
    } else {
        // Fallback to primary customer
        passContainer.innerHTML = `
            <div class="details-user-box">
                <div class="avatar-large-placeholder" style="width:32px; height:32px; font-size:12px;">C</div>
                <div>
                    <strong>${o.customerName}</strong>
                    <p style="font-size:12px;">Tel: ${o.customerPhone}</p>
                    <p style="font-size:11px; color:#64748B; margin-top:4px;"><strong>A:</strong> ${o.addressFrom}</p>
                    <p style="font-size:11px; color:#64748B;"><strong>B:</strong> ${o.addressTo}</p>
                </div>
            </div>
        `;
    }

    // Driver Section
    const driverBox = document.getElementById("ord-driver-box");
    const noDriver = document.getElementById("ord-no-driver");

    if (o.driverId) {
        driverBox.style.display = "flex";
        noDriver.style.display = "none";
        
        const driverObj = state.drivers.find(d => d.id === o.driverId);
        document.getElementById("ord-driver-avatar").src = driverObj ? driverObj.photo : "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200";
        document.getElementById("ord-driver-name").innerText = o.driverName;
        document.getElementById("ord-driver-phone").innerText = o.driverPhone;
        document.getElementById("ord-driver-car-desc").innerText = o.driverCar;
    } else {
        driverBox.style.display = "none";
        noDriver.style.display = "block";
    }

    // Finance Metrics
    document.getElementById("ord-tariff-name").innerText = o.tariff;
    document.getElementById("ord-distance").innerText = o.distance;
    document.getElementById("ord-price").innerText = `${o.price.toLocaleString()} so'm`;

    // Timestamps
    document.getElementById("ord-time-created").innerText = o.timeCreated || "--:--";
    document.getElementById("ord-time-accepted").innerText = o.timeAccepted || "--:--";
    document.getElementById("ord-time-started").innerText = o.timeStarted || "--:--";
    document.getElementById("ord-time-ended").innerText = o.timeEnded || "--:--";

    // Set timeline classes based on progress
    const steps = document.querySelectorAll(".timeline-step");
    steps.forEach(s => s.className = "timeline-step");

    if (o.status === "Yangi" || o.status === "Haydovchi qidirilmoqda") {
        steps[0].classList.add("active");
    } else if (o.status === "Qabul qilindi") {
        steps[0].classList.add("completed");
        steps[1].classList.add("active");
    } else if (o.status === "Bajarilmoqda") {
        steps[0].classList.add("completed");
        steps[1].classList.add("completed");
        steps[2].classList.add("active");
    } else if (o.status === "Bajarilgan") {
        steps[0].classList.add("completed");
        steps[1].classList.add("completed");
        steps[2].classList.add("completed");
        steps[3].classList.add("completed");
    }

    const modal = document.getElementById("modal-order-details");
    
    // Close events
    const closeBtn = document.getElementById("btn-close-order-details");
    const footerClose = document.getElementById("btn-close-order-det");
    
    const closeHandler = () => modal.classList.remove("active");
    closeBtn.onclick = closeHandler;
    footerClose.onclick = closeHandler;

    modal.classList.add("active");

    // Initialize Yandex Map overlay for route path
    setTimeout(() => {
        initOrderDetailsMap(o);
    }, 150);
}

function initOrderDetailsMap(order) {
    const mapContainer = document.getElementById("order-route-map");
    if (!mapContainer || !window.ymaps) return;

    mapContainer.innerHTML = ""; // reset

    ymaps.ready(() => {
        // Center on average point of from/to coordinates
        const startCoords = order.routeCoordinates ? order.routeCoordinates[0] : [41.311081, 69.240562];
        const endCoords = order.routeCoordinates && order.routeCoordinates.length > 1 ? order.routeCoordinates[1] : [41.315, 69.244];

        orderMapInstance = new ymaps.Map("order-route-map", {
            center: [(startCoords[0] + endCoords[0]) / 2, (startCoords[1] + endCoords[1]) / 2],
            zoom: 12,
            controls: []
        });

        // Add Placemarks
        const fromPlacemark = new ymaps.Placemark(startCoords, {
            balloonContent: `<strong>A:</strong> ${order.addressFrom}`
        }, {
            preset: 'islands#yellowDotIcon'
        });

        const toPlacemark = new ymaps.Placemark(endCoords, {
            balloonContent: `<strong>B:</strong> ${order.addressTo}`
        }, {
            preset: 'islands#redDotIcon'
        });

        orderMapInstance.geoObjects.add(fromPlacemark);
        orderMapInstance.geoObjects.add(toPlacemark);

        // Add Polyline route
        if (order.routeCoordinates) {
            const polyline = new ymaps.Polyline(order.routeCoordinates, {}, {
                strokeColor: "#FFCC00",
                strokeWidth: 4,
                strokeOpacity: 0.8
            });
            orderMapInstance.geoObjects.add(polyline);
        }
    });
}

// 12. MIJOZLAR (CUSTOMERS) PAGE RENDER
function renderCustomers() {
    const search = document.getElementById("customer-search").value.toLowerCase();
    const statusFilter = document.getElementById("customer-status-filter").value;

    const tbody = document.getElementById("customers-table-body");
    tbody.innerHTML = "";

    const filtered = state.customers.filter(c => {
        const matchesSearch = c.name.toLowerCase().includes(search) || 
                              c.phone.includes(search) || 
                              c.id.toLowerCase().includes(search);
        const matchesStatus = statusFilter === "all" || c.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    filtered.forEach(c => {
        const tr = document.createElement("tr");
        const statusClass = c.status.toLowerCase() === "faol" ? "success" : "danger";

        tr.innerHTML = `
            <td>#${c.id}</td>
            <td><strong>${c.name}</strong></td>
            <td>${c.phone}</td>
            <td>${c.ordersCount} ta</td>
            <td><strong>${c.totalSpent.toLocaleString()} so'm</strong></td>
            <td>${c.created}</td>
            <td><span class="badge badge-${statusClass}">${c.status}</span></td>
            <td>
                <div class="action-btns">
                    <button class="btn-action block-cust-btn" title="${c.status === 'Faol' ? 'Bloklash' : 'Blokdan chiqarish'}">
                        <i class="fa-solid ${c.status === 'Faol' ? 'fa-user-slash' : 'fa-user-check'}"></i>
                    </button>
                </div>
            </td>
        `;

        tr.querySelector(".block-cust-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            if (c.status === "Faol") {
                openConfirmModal(`Mijoz #${c.id} (${c.name}) ni bloklamoqchimisiz?`, () => {
                    c.status = "Bloklangan";
                    saveState();
                    renderCustomers();
                });
            } else {
                openConfirmModal(`Mijoz #${c.id} (${c.name}) ni blokdan chiqarmoqchimisiz?`, () => {
                    c.status = "Faol";
                    saveState();
                    renderCustomers();
                });
            }
        });

        tr.addEventListener("click", () => {
            openCustomerDetailsModal(c.id);
        });

        tbody.appendChild(tr);
    });

    setupFilterEvents("customer");
}

function openCustomerDetailsModal(id) {
    const c = state.customers.find(cust => cust.id === id);
    if (!c) return;

    // Set Initials
    const initials = c.name.split(" ").map(w => w[0]).join("").slice(0, 2);
    document.getElementById("cust-det-initials").innerText = initials.toUpperCase();
    document.getElementById("cust-det-name").innerText = c.name;
    document.getElementById("cust-det-status").innerText = c.status;
    document.getElementById("cust-det-status").className = `badge badge-${c.status === 'Faol' ? 'success' : 'danger'}`;
    document.getElementById("cust-det-phone").innerText = c.phone;
    document.getElementById("cust-det-created").innerText = c.created;
    document.getElementById("cust-det-orders-count").innerText = `${c.ordersCount} ta`;
    document.getElementById("cust-det-total-spent").innerText = `${c.totalSpent.toLocaleString()} so'm`;

    // Customer History
    const tbody = document.getElementById("cust-det-history");
    tbody.innerHTML = "";
    
    const customerOrders = state.orders.filter(o => o.customerName === c.name);
    if (customerOrders.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Safar tarixi topilmadi</td></tr>`;
    } else {
        customerOrders.forEach(o => {
            tbody.innerHTML += `
                <tr>
                    <td>#${o.id}</td>
                    <td>${o.driverName}</td>
                    <td>${o.addressFrom}</td>
                    <td>${o.addressTo}</td>
                    <td>${o.price.toLocaleString()} so'm</td>
                    <td><span class="badge badge-${o.status.replace(/\s+/g, '').toLowerCase()}">${o.status}</span></td>
                </tr>
            `;
        });
    }

    const blockBtn = document.getElementById("btn-cust-block");
    const unblockBtn = document.getElementById("btn-cust-unblock");

    if (c.status === "Bloklangan") {
        blockBtn.style.display = "none";
        unblockBtn.style.display = "inline-flex";
    } else {
        blockBtn.style.display = "inline-flex";
        unblockBtn.style.display = "none";
    }

    const modal = document.getElementById("modal-customer-details");
    const closeBtn = document.getElementById("btn-close-customer-details");
    const footerClose = document.getElementById("btn-cust-close");

    const clearListeners = () => {
        closeBtn.replaceWith(closeBtn.cloneNode(true));
        footerClose.replaceWith(footerClose.cloneNode(true));
        blockBtn.replaceWith(blockBtn.cloneNode(true));
        unblockBtn.replaceWith(unblockBtn.cloneNode(true));
    };

    clearListeners();

    document.getElementById("btn-close-customer-details").onclick = () => modal.classList.remove("active");
    document.getElementById("btn-cust-close").onclick = () => modal.classList.remove("active");

    document.getElementById("btn-cust-block").onclick = () => {
        openConfirmModal(`Mijoz ${c.name} ni bloklamoqchimisiz?`, () => {
            c.status = "Bloklangan";
            saveState();
            modal.classList.remove("active");
            renderCustomers();
        });
    };

    document.getElementById("btn-cust-unblock").onclick = () => {
        openConfirmModal(`Mijoz ${c.name} ni blokdan chiqarmoqchimisiz?`, () => {
            c.status = "Faol";
            saveState();
            modal.classList.remove("active");
            renderCustomers();
        });
    };

    modal.classList.add("active");
}

// 13. SAFARLAR (TRIPS) PAGE RENDER
function renderTrips() {
    const search = document.getElementById("trip-search").value.toLowerCase();
    const tbody = document.getElementById("trips-table-body");
    tbody.innerHTML = "";

    // Safarlar page renders only completed or cancelled trips
    const trips = state.orders.filter(o => o.status === "Bajarilgan" || o.status === "Bekor qilingan");

    const filtered = trips.filter(t => {
        return t.customerName.toLowerCase().includes(search) ||
               t.driverName.toLowerCase().includes(search) ||
               t.id.includes(search);
    });

    filtered.forEach(t => {
        const tr = document.createElement("tr");
        const statusClass = t.status.replace(/\s+/g, '').toLowerCase();

        tr.innerHTML = `
            <td>#${t.id}</td>
            <td><strong>${t.customerName}</strong></td>
            <td>${t.driverName}</td>
            <td>${t.addressFrom}</td>
            <td>${t.addressTo}</td>
            <td>${t.distance}</td>
            <td><strong>${t.price.toLocaleString()} so'm</strong></td>
            <td><span class="badge badge-${statusClass}">${t.status}</span></td>
            <td>${t.date} ${t.time}</td>
        `;

        tr.addEventListener("click", () => {
            openOrderDetailsModal(t.id);
        });

        tbody.appendChild(tr);
    });

    const searchInput = document.getElementById("trip-search");
    if (searchInput && !searchInput.dataset.listening) {
        searchInput.dataset.listening = true;
        searchInput.addEventListener("input", renderTrips);
    }
}

// 14. JONLI XARITA (LIVE MAP)
function initYandexLiveMap() {
    const canvas = document.getElementById("live-map-canvas");
    if (!canvas || !window.ymaps) return;

    canvas.innerHTML = ""; // Reset

    ymaps.ready(() => {
        yMapInstance = new ymaps.Map("live-map-canvas", {
            center: [41.311081, 69.240562], // Tashkent
            zoom: 12,
            controls: ['zoomControl', 'fullscreenControl']
        });

        renderLiveMapEntities();
    });

    setupMapFilters();
}

let activeMapFilter = "all";

function setupMapFilters() {
    const filterBtns = document.querySelectorAll(".btn-filter-map");
    filterBtns.forEach(btn => {
        btn.onclick = () => {
            filterBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeMapFilter = btn.getAttribute("data-map-filter");
            renderLiveMapEntities();
        };
    });
}

function renderLiveMapEntities() {
    if (!yMapInstance) return;

    // Clear existing overlay objects
    yMapInstance.geoObjects.removeAll();

    const entitiesListContainer = document.getElementById("map-entities-list");
    entitiesListContainer.innerHTML = "";

    // 1. Render Drivers on Map
    state.drivers.forEach(d => {
        // Skip drivers that are offline/nofaol
        if (d.status === "Nofaol") return;

        // Apply filters
        if (activeMapFilter === "free" && d.status !== "Faol") return;
        if (activeMapFilter === "busy" && d.status !== "Dam olishda") return; // active orders

        let markerColor = 'islands#greenCircleDotIcon'; // Faol (Free)
        if (d.status === "Dam olishda") {
            markerColor = 'islands#orangeCircleDotIcon'; // Busy/On break
        } else if (d.status === "Bloklangan") {
            markerColor = 'islands#redCircleDotIcon';
        }

        const placemark = new ymaps.Placemark([d.lat, d.lng], {
            balloonContent: `
                <strong>${d.name} ${d.surname}</strong><br>
                Tel: ${d.phone}<br>
                Mashina: ${d.brand} ${d.model} (${d.plate})<br>
                Holati: ${d.status}
            `
        }, {
            preset: markerColor
        });

        yMapInstance.geoObjects.add(placemark);

        // Sidebar list items
        const div = document.createElement("div");
        div.className = "map-entity-item";
        div.innerHTML = `
            <img src="${d.photo}" class="map-entity-avatar" alt="Avatar">
            <div class="map-entity-details">
                <h4>${d.name} ${d.surname}</h4>
                <p>Mashina: ${d.model} (${d.plate})</p>
                <p>Status: <span class="text-${d.status === 'Faol' ? 'green' : 'yellow'}">${d.status}</span></p>
            </div>
        `;
        div.onclick = () => {
            yMapInstance.setCenter([d.lat, d.lng], 15, { duration: 400 });
            placemark.balloon.open();
        };
        entitiesListContainer.appendChild(div);
    });

    // 2. Render Active Trips Routes
    if (activeMapFilter === "all" || activeMapFilter === "trips") {
        const activeOrders = state.orders.filter(o => o.status === "Bajarilmoqda");
        activeOrders.forEach(o => {
            if (o.routeCoordinates) {
                const polyline = new ymaps.Polyline(o.routeCoordinates, {
                    balloonContent: `Safar #${o.id}: ${o.customerName} &rarr; ${o.driverName} (${o.price.toLocaleString()} so'm)`
                }, {
                    strokeColor: "#FFCC00",
                    strokeWidth: 5,
                    strokeOpacity: 0.8
                });
                yMapInstance.geoObjects.add(polyline);

                // Sidebar active trips list
                const div = document.createElement("div");
                div.className = "map-entity-item";
                div.style.borderColor = "var(--primary-yellow)";
                div.innerHTML = `
                    <div class="avatar-large-placeholder" style="width:32px; height:32px; font-size:12px; background:#FEF3C7; color:#C27803;">TR</div>
                    <div class="map-entity-details">
                        <h4>Safar #${o.id} - ${o.customerName}</h4>
                        <p>Haydovchi: ${o.driverName}</p>
                        <p>Yo'nalish: ${o.addressFrom} &rarr; ${o.addressTo}</p>
                    </div>
                `;
                div.onclick = () => {
                    yMapInstance.setCenter(o.routeCoordinates[0], 14, { duration: 400 });
                    polyline.balloon.open();
                };
                entitiesListContainer.appendChild(div);
            }
        });
    }
}

// 15. XABARLAR (MESSAGES) & CHATS
let activeChatId = null;

function setupChats() {
    // Tabs switcher
    const tabBtns = document.querySelectorAll(".msg-tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const paneId = btn.getAttribute("data-msg-pane");
            document.querySelectorAll(".msg-pane").forEach(p => p.classList.remove("active"));
            document.getElementById(`pane-${paneId}`).classList.add("active");
            
            if(paneId === "support-chat") {
                renderChatsPane();
            } else {
                renderPromotionsPane();
            }
        });
    });

    // Chat search filter
    const searchInput = document.getElementById("chat-search-input");
    searchInput.addEventListener("input", renderChatsPane);

    // Chat reply submission
    const form = document.getElementById("chat-send-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("chat-msg-input");
        const text = input.value.trim();
        if (!text || !activeChatId) return;

        const chat = state.chats.find(c => c.id === activeChatId);
        if (chat) {
            chat.messages.push({
                sender: "admin",
                text: text,
                time: new Date().toLocaleTimeString().slice(0, 5)
            });
            chat.lastMsgTime = new Date().toLocaleTimeString().slice(0, 5);
            input.value = "";
            saveState();
            renderChatsPane();
            renderActiveChatWindow();
            scrollToChatBottom();
        }
    });
}

function renderChatsPane() {
    const search = document.getElementById("chat-search-input").value.toLowerCase();
    const container = document.getElementById("chat-list-container");
    container.innerHTML = "";

    const filtered = state.chats.filter(c => c.name.toLowerCase().includes(search));

    let unreadCount = 0;

    filtered.forEach(c => {
        const isActive = c.id === activeChatId;
        const lastMsg = c.messages[c.messages.length - 1];
        const lastMsgText = lastMsg ? lastMsg.text : "";
        
        if (c.unread > 0) {
            unreadCount += c.unread;
        }

        const div = document.createElement("div");
        div.className = `chat-item ${isActive ? 'active' : ''}`;
        div.innerHTML = `
            <img src="${c.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}" alt="User avatar" class="avatar">
            <div class="chat-item-details">
                <div class="chat-item-header">
                    <h4>${c.name}</h4>
                    <span>${c.lastMsgTime}</span>
                </div>
                <div class="chat-item-msg">${lastMsgText}</div>
            </div>
            ${c.unread > 0 ? `<div class="chat-item-badge">${c.unread}</div>` : ''}
        `;

        div.addEventListener("click", () => {
            activeChatId = c.id;
            c.unread = 0;
            saveState();
            renderChatsPane();
            renderActiveChatWindow();
        });

        container.appendChild(div);
    });

    // Update unread count badge in sidebar
    const badge = document.getElementById("unread-chats-count");
    if (unreadCount > 0) {
        badge.innerText = unreadCount;
        badge.style.display = "inline-block";
    } else {
        badge.style.display = "none";
    }
}

function renderActiveChatWindow() {
    const emptyState = document.getElementById("chat-window-empty");
    const activeState = document.getElementById("chat-window-active");

    if (!activeChatId) {
        emptyState.style.display = "flex";
        activeState.style.display = "none";
        return;
    }

    emptyState.style.display = "none";
    activeState.style.display = "flex";

    const chat = state.chats.find(c => c.id === activeChatId);
    if (!chat) return;

    document.getElementById("chat-header-avatar").src = chat.avatar;
    document.getElementById("chat-header-name").innerText = chat.name;
    document.getElementById("chat-header-role").innerText = chat.role;

    const messagesArea = document.getElementById("chat-messages-area");
    messagesArea.innerHTML = "";

    chat.messages.forEach(m => {
        const isIncoming = m.sender !== "admin";
        
        messagesArea.innerHTML += `
            <div class="chat-bubble ${isIncoming ? 'incoming' : 'outgoing'}">
                ${m.text}
                <span class="chat-bubble-time">${m.time}</span>
            </div>
        `;
    });

    scrollToChatBottom();
}

function scrollToChatBottom() {
    const messagesArea = document.getElementById("chat-messages-area");
    messagesArea.scrollTop = messagesArea.scrollHeight;
}

// Promotions Operations
function setupPromotionOperations() {
    const form = document.getElementById("promo-creation-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("promo-title").value;
        const text = document.getElementById("promo-text").value;
        const image = document.getElementById("promo-image").value;
        const target = document.getElementById("promo-target").value;

        const newPromo = {
            id: "PR-" + Date.now(),
            title,
            text,
            image: image || "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=300",
            target,
            date: new Date().toISOString().split('T')[0]
        };

        state.promotions.unshift(newPromo);
        saveState();
        form.reset();
        renderPromotionsPane();
    });
}

function renderPromotionsPane() {
    const container = document.getElementById("promo-history-container");
    container.innerHTML = "";

    state.promotions.forEach(p => {
        const targetText = p.target === "all" ? "Mijozlar va haydovchilar" : (p.target === "drivers" ? "Faqat haydovchilar" : "Faqat mijozlar");
        
        container.innerHTML += `
            <div class="promo-card">
                <h4>${p.title}</h4>
                <p>${p.text}</p>
                ${p.image ? `<img src="${p.image}" alt="Promo Banner">` : ''}
                <div class="promo-meta">
                    <span>Kimga: <strong>${targetText}</strong></span>
                    <span>Sana: ${p.date}</span>
                </div>
            </div>
        `;
    });
}

// 16. TARIFLAR (TARIFFS)
function renderTariffs() {
    const tbody = document.getElementById("tariffs-table-body");
    tbody.innerHTML = "";

    state.tariffs.forEach(t => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${t.name}</strong></td>
            <td>${t.desc}</td>
            <td><strong>${t.basePrice.toLocaleString()} so'm</strong></td>
            <td><strong>${t.kmPrice.toLocaleString()} so'm</strong></td>
            <td><strong>${t.minPrice.toLocaleString()} so'm</strong></td>
            <td>
                <label class="toggle-switch-sm">
                    <input type="checkbox" class="tariff-status-toggle" ${t.active ? 'checked' : ''}>
                    <span class="slider-sm"></span>
                </label>
            </td>
            <td>
                <div class="action-btns">
                    <button class="btn-action edit-tariff-btn" title="Tahrirlash"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="btn-action delete-tariff-btn" title="O'chirish"><i class="fa-solid fa-trash-can"></i></button>
                </div>
            </td>
        `;

        // Toggles
        tr.querySelector(".tariff-status-toggle").addEventListener("change", (e) => {
            t.active = e.target.checked;
            saveState();
        });

        tr.querySelector(".edit-tariff-btn").addEventListener("click", () => {
            openEditTariffModal(t.key);
        });

        tr.querySelector(".delete-tariff-btn").addEventListener("click", () => {
            openConfirmModal(`Haqiqatan ham "${t.name}" tarifini o'chirmoqchimisiz?`, () => {
                state.tariffs = state.tariffs.filter(trf => trf.key !== t.key);
                saveState();
                renderTariffs();
            });
        });

        tbody.appendChild(tr);
    });
}

function setupTariffOperations() {
    const addBtn = document.getElementById("btn-add-tariff");
    const closeBtn = document.getElementById("btn-close-tariff-modal");
    const cancelBtn = document.getElementById("btn-cancel-tariff-modal");
    const modal = document.getElementById("modal-tariff");
    const form = document.getElementById("tariff-form");

    addBtn.onclick = () => {
        document.getElementById("tariff-modal-title").innerText = "Yangi tarif qo'shish";
        form.reset();
        document.getElementById("tariff-form-key").value = "";
        modal.classList.add("active");
    };

    closeBtn.onclick = () => modal.classList.remove("active");
    cancelBtn.onclick = () => modal.classList.remove("active");

    form.onsubmit = (e) => {
        e.preventDefault();
        const key = document.getElementById("tariff-form-key").value;
        const name = document.getElementById("tariff-name").value;
        const desc = document.getElementById("tariff-desc").value;
        const basePrice = parseInt(document.getElementById("tariff-base-price").value);
        const kmPrice = parseInt(document.getElementById("tariff-km-price").value);
        const minPrice = parseInt(document.getElementById("tariff-min-price").value);

        if (key) {
            // Edit
            const tIdx = state.tariffs.findIndex(t => t.key === key);
            if (tIdx > -1) {
                state.tariffs[tIdx] = { ...state.tariffs[tIdx], name, desc, basePrice, kmPrice, minPrice };
            }
        } else {
            // Add
            const newKey = name.toUpperCase().replace(/\s+/g, '_');
            state.tariffs.push({ key: newKey, name, desc, basePrice, kmPrice, minPrice, active: true });
        }

        saveState();
        modal.classList.remove("active");
        renderTariffs();
    };
}

function openEditTariffModal(key) {
    const t = state.tariffs.find(tf => tf.key === key);
    if (!t) return;

    document.getElementById("tariff-modal-title").innerText = "Tarifni tahrirlash";
    document.getElementById("tariff-form-key").value = t.key;
    document.getElementById("tariff-name").value = t.name;
    document.getElementById("tariff-desc").value = t.desc;
    document.getElementById("tariff-base-price").value = t.basePrice;
    document.getElementById("tariff-km-price").value = t.kmPrice;
    document.getElementById("tariff-min-price").value = t.minPrice;

    document.getElementById("modal-tariff").classList.add("active");
}

// 17. TO'LOVLAR (PAYMENTS)
function renderPayments() {
    let totalRevenue = 0;
    let driversShare = 0;
    let commission = 0;
    
    state.payments.forEach(p => {
        totalRevenue += p.amount;
        commission += p.commission;
        driversShare += (p.amount - p.commission);
    });

    document.getElementById("fin-total-revenue").innerText = totalRevenue.toLocaleString() + " so'm";
    document.getElementById("fin-drivers-share").innerText = driversShare.toLocaleString() + " so'm";
    document.getElementById("fin-commission").innerText = commission.toLocaleString() + " so'm";
    document.getElementById("fin-today-payments").innerText = (totalRevenue / 2).toLocaleString() + " so'm"; // dummy Bugungi split

    // Payments table
    const typeFilter = document.getElementById("payment-type-filter").value;
    const dateFilter = document.getElementById("payment-date-filter").value;

    const filtered = state.payments.filter(p => {
        const matchesType = typeFilter === "all" || p.type === typeFilter;
        const matchesDate = !dateFilter || p.date === dateFilter;
        return matchesType && matchesDate;
    });

    const tbody = document.getElementById("payments-table-body");
    tbody.innerHTML = "";

    filtered.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td>#${p.id}</td>
                <td>${p.date}</td>
                <td>#${p.orderId}</td>
                <td><strong>${p.customerName}</strong></td>
                <td>${p.driverName}</td>
                <td><strong>${p.amount.toLocaleString()} so'm</strong></td>
                <td><span class="badge badge-warning">${p.type}</span></td>
                <td>${p.commission.toLocaleString()} so'm</td>
                <td><span class="badge badge-success">${p.status}</span></td>
            </tr>
        `;
    });

    const typeSelect = document.getElementById("payment-type-filter");
    if (typeSelect && !typeSelect.dataset.listening) {
        typeSelect.dataset.listening = true;
        typeSelect.addEventListener("change", renderPayments);
    }
    const dateInput = document.getElementById("payment-date-filter");
    if (dateInput && !dateInput.dataset.listening) {
        dateInput.dataset.listening = true;
        dateInput.addEventListener("change", renderPayments);
    }
}

// 18. STATISTIKA (STATISTICS)
let activeStatsPeriod = "bugun";

function renderStatistics() {
    // Period buttons trigger
    const buttons = document.querySelectorAll("#stats-period-buttons .btn-period");
    buttons.forEach(btn => {
        btn.onclick = () => {
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeStatsPeriod = btn.getAttribute("data-period");
            initStatisticsCharts();
        };
    });

    // Dummy dynamic changes for cards
    const mult = activeStatsPeriod === "bugun" ? 1 : (activeStatsPeriod === "hafta" ? 7 : (activeStatsPeriod === "oy" ? 30 : 365));
    document.getElementById("stats-new-cust").innerText = (12 * mult) + " ta";
    document.getElementById("stats-active-driv").innerText = state.drivers.filter(d => d.status === "Faol").length + " ta";
    document.getElementById("stats-completed-trips").innerText = (42 * mult) + " ta";
    document.getElementById("stats-cancelled-trips").innerText = (8 * mult) + " ta";

    setTimeout(() => {
        initStatisticsCharts();
    }, 100);
}

function initStatisticsCharts() {
    const oContainer = document.getElementById("stats-orders-chart");
    const rContainer = document.getElementById("stats-revenue-chart");
    if (!oContainer || !rContainer) return;

    oContainer.innerHTML = "";
    rContainer.innerHTML = "";

    // Orders per Hour / Day chart
    const ordersOptions = {
        series: [{
            name: 'Safarlar',
            data: activeStatsPeriod === "bugun" ? [5, 12, 18, 24, 30, 22, 10] : [240, 310, 280, 420, 390, 480, 520]
        }],
        chart: { type: 'bar', height: 320, toolbar: { show: false } },
        colors: ['#FFCC00'],
        xaxis: {
            categories: activeStatsPeriod === "bugun" ? ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00"] : ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"]
        }
    };

    if (statsOrdersChart) statsOrdersChart.destroy();
    statsOrdersChart = new ApexCharts(oContainer, ordersOptions);
    statsOrdersChart.render();

    // Revenue chart
    const revOptions = {
        series: [{
            name: 'Daromad',
            data: activeStatsPeriod === "bugun" ? [250000, 480000, 620000, 950000, 1100000, 850000] : [8200000, 9400000, 11500000, 12800000, 14200000, 13800000, 12400000]
        }],
        chart: { type: 'line', height: 320, toolbar: { show: false } },
        colors: ['#10B981'],
        stroke: { width: 3, curve: 'smooth' },
        xaxis: {
            categories: activeStatsPeriod === "bugun" ? ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00"] : ["Dush", "Sesh", "Chor", "Pay", "Jum", "Shan", "Yak"]
        }
    };

    if (statsRevenueChart) statsRevenueChart.destroy();
    statsRevenueChart = new ApexCharts(rContainer, revOptions);
    statsRevenueChart.render();
}

// 19. SOZLAMALAR (SETTINGS)
function setupSettings() {
    // Left Tab buttons
    const tabBtns = document.querySelectorAll(".settings-tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const sectId = btn.getAttribute("data-settings-section");
            document.querySelectorAll(".settings-pane").forEach(pane => pane.classList.remove("active"));
            document.getElementById(sectId).classList.add("active");
        });
    });

    // Reset Data action
    document.getElementById("btn-reset-demo-data").onclick = () => {
        openConfirmModal("Loyihadagi barcha tahrirlarni o'chirib yuborib, boshlang'ich mock ma'lumotlarni tiklamoqchimisiz?", () => {
            localStorage.removeItem('vijdon_admin_state');
            location.reload();
        });
    };

    // Save Dispatch logic Form
    const dispatchForm = document.getElementById("dispatch-settings-form");
    dispatchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.settings.acceptTime = parseInt(document.getElementById("set-accept-time").value);
        state.settings.searchRadius = parseInt(document.getElementById("set-search-radius").value);
        state.settings.autoDispatch = document.getElementById("set-auto-dispatch").checked;
        saveState();
        alert("Sozlamalar muvaffaqiyatli saqlandi!");
    });
}

function renderSettings() {
    document.getElementById("set-accept-time").value = state.settings.acceptTime;
    document.getElementById("set-search-radius").value = state.settings.searchRadius;
    document.getElementById("set-auto-dispatch").checked = state.settings.autoDispatch;
}

// 20. NOTIFICATION BAR BELL DROPDOWN
function setupNotifications() {
    const bellBtn = document.getElementById("notification-bell-btn");
    const dropdown = document.getElementById("notification-dropdown");
    const markReadBtn = document.getElementById("notif-mark-read");

    bellBtn.onclick = (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("active");
        renderNotificationsList();
    };

    document.addEventListener("click", () => {
        dropdown.classList.remove("active");
    });

    dropdown.onclick = (e) => e.stopPropagation();

    markReadBtn.onclick = () => {
        state.notifications.forEach(n => n.unread = false);
        saveState();
        renderNotificationsList();
        updateNotificationsBell();
    };

    updateNotificationsBell();
}

function updateNotificationsBell() {
    const count = state.notifications.filter(n => n.unread).length;
    const badge = document.getElementById("bell-badge-count");
    if (count > 0) {
        badge.innerText = count;
        badge.style.display = "flex";
    } else {
        badge.style.display = "none";
    }
}

function renderNotificationsList() {
    const container = document.getElementById("notif-list-container");
    container.innerHTML = "";

    if (state.notifications.length === 0) {
        container.innerHTML = `<div style="padding: 20px; text-align:center; color:var(--text-muted); font-size:12px;">Bildirishnomalar mavjud emas</div>`;
        return;
    }

    state.notifications.forEach(n => {
        const item = document.createElement("div");
        item.className = `notif-item ${n.unread ? 'unread' : ''}`;
        item.innerHTML = `
            <div class="notif-item-title">${n.title}</div>
            <div class="notif-item-desc">${n.text}</div>
            <div class="notif-item-time">${n.time}</div>
        `;
        
        item.onclick = () => {
            n.unread = false;
            saveState();
            updateNotificationsBell();
            renderNotificationsList();
        };

        container.appendChild(item);
    });
}

// 21. REAL-TIME SIMULATORS
function startLiveSimulation() {
    // 1. Move active drivers slowly around Tashkent coordinates
    setInterval(() => {
        state.drivers.forEach(d => {
            if (d.status === "Faol" || d.status === "Dam olishda") {
                // minor random walk coords
                d.lat += (Math.random() - 0.5) * 0.0003;
                d.lng += (Math.random() - 0.5) * 0.0003;
            }
        });
        saveState();
        
        // Update Yandex maps if they are active
        if (yMapInstance && document.getElementById("view-jonli_xarita").classList.contains("active")) {
            renderLiveMapEntities();
        }
    }, 4000);

    // 2. Simulate random customer chat messages
    setInterval(() => {
        if (!state.currentUser) return; // only run when logged in

        const randomTexts = [
            "Mashina qachon yetib keladi?",
            "Rahmat, safar juda yaxshi o'tdi!",
            "Tizimda to'lov qilishda karta muammosi bo'ldi.",
            "Yo'l chetiga chiqib kutib turibman.",
            "Haydovchi telefoniga javob bermayapti."
        ];

        // Pick random chat
        const chatIdx = Math.floor(Math.random() * state.chats.length);
        const chat = state.chats[chatIdx];
        
        const newMsg = {
            sender: chat.role.toLowerCase() === "mijoz" ? "customer" : "driver",
            text: randomTexts[Math.floor(Math.random() * randomTexts.length)],
            time: new Date().toLocaleTimeString().slice(0, 5)
        };

        chat.messages.push(newMsg);
        chat.unread += 1;
        chat.lastMsgTime = new Date().toLocaleTimeString().slice(0, 5);

        // Add Notification
        state.notifications.unshift({
            id: "N-" + Date.now(),
            title: `${chat.name}dan yangi xabar`,
            text: newMsg.text,
            unread: true,
            time: newMsg.time
        });

        saveState();
        updateNotificationsBell();
        
        // Re-render UI if on messages page
        if (document.getElementById("view-xabarlar").classList.contains("active")) {
            renderChatsPane();
            if (activeChatId === chat.id) {
                renderActiveChatWindow();
            }
        }
    }, 25000); // every 25 seconds
}

// 22. GENERIC CONFIRMATION DIALOG MODAL
let confirmCallback = null;

function openConfirmModal(msg, callback) {
    document.getElementById("confirm-msg").innerText = msg;
    confirmCallback = callback;

    const modal = document.getElementById("modal-confirm");
    modal.classList.add("active");

    const closeBtn = document.getElementById("btn-close-confirm-modal");
    const cancelBtn = document.getElementById("btn-cancel-confirm");
    const yesBtn = document.getElementById("btn-yes-confirm");

    const closeHandler = () => {
        modal.classList.remove("active");
        confirmCallback = null;
    };

    closeBtn.onclick = closeHandler;
    cancelBtn.onclick = closeHandler;
    
    yesBtn.onclick = () => {
        if (confirmCallback) confirmCallback();
        closeHandler();
    };
}

// Password eye button logic for tetapan forms
document.querySelectorAll('.eye-btn').forEach(function(btn) {
    btn.addEventListener('mousedown', function() {
        var input = this.previousElementSibling;
        if (input && input.type === 'password') input.type = 'text';
    });
    btn.addEventListener('mouseup', function() {
        var input = this.previousElementSibling;
        if (input && input.type === 'text') input.type = 'password';
    });
    btn.addEventListener('mouseleave', function() {
        var input = this.previousElementSibling;
        if (input && input.type === 'text') input.type = 'password';
    });
});

// Data pengguna - disimpan dalam localStorage untuk simulasi database
let users = loadUsersFromStorage();

// Current language
let currentLanguage = localStorage.getItem('pearlSystemLanguage') || 'ms';

// Language translations
const translations = {
    en: {
        // Login Page
        loginTitle: "Welcome To PEARL",
        usernameError: "Enter Email",
        passwordError: "Enter Password",
        loginError: "Invalid Email or Password. ",
        forgotPassword: "Forgot Password?",
        loginButton: "Login",
        noAccount: "Don't Have An Account?",
        registerHere: "Register Here",

        // Register Page
        registerTitle: "Register",
        emailError: "Please Enter A Valid Email",
        confirmPasswordError: "Passwords Do Not Match",
        registerButton: "Register",
        haveAccount: "Already Have An Account?",
        loginHere: "Login Here",

        // Forgot Password Page
        resetPasswordTitle: "Reset Password",
        resetPasswordButton: "Reset Password",
        rememberPassword: "Remember Your Password?",

        // Report Page
        filterButton: "Filter",
        dailyRecord: "Record",
        refreshButton: "Refresh",
        exportButton: "Export",
        idHeader: "ID",
        dateHeader: "Date",
        deptIdHeader: "ID Department",
        timeInHeader: "Time In",
        timeOutHeader: "Time Out",
        noRecords: "No records found",
        dataWillLoad: "Data will be loaded from database when available",
        loadingData: "Loading data from database...",

        // Settings Page
        backButton: "Back",
        adminSettings: "Admin Setting",
        languageSettings: "Language Settings",
        selectLanguage: "Select Language:",
        changeLanguage: "Change Language",
        changePassword: "Change Password",
        currentPassword: "Current Password:",
        newPassword: "New Password:",
        confirmPassword: "Confirm New Password:",
        changePasswordButton: "Change Password",
        addNewUser: "Add New User",
        newUsername: "New Username:",
        password: "Password:",
        role: "Role:",
        addUserButton: "Add User",
        userList: "User List",

        // Help Page
        helpSupport: "Help & Support",
        faq: "Frequently Asked Question (FAQ)",
        faq1q: "Q: How to login into system?",
        faq1a: "A: Enter active email and password",
        faq2q: "Q: How to filtering report data?",
        faq2a: "A: Click button 'Filter' at the right top of the report page.",
        faq3q: "Q: How to add new user?",
        faq3a: "A: Go to setting > Add new user.",
        contactUs: "Reach us to get more information",
        supportLine: "Support Line:",

        // Filter Panel
        filterTitle: "Filter",
        dateLabel: "Date",
        fromLabel: "Week:",
        toLabel: "Month:",
        timeLabel: "Time",
        resetButton: "Reset",
        applyButton: "Apply",

        // Sidebar
        report: "Report",
        setting: "Setting",
        help: "Help",
        logout: "LogOut"
    },
    ms: {
        // Login Page
        loginTitle: "Selamat Datang Ke PEARL",
        usernameError: "Masukkan Emel",
        passwordError: "Masukkan Kata Laluan",
        loginError: "Emel Atau Kata Laluan Tidak Sah. ",
        forgotPassword: "Lupa kata laluan?",
        loginButton: "Log Masuk",
        noAccount: "Tiada Akaun?",
        registerHere: "Daftar Di Sini",

        // Register Page
        registerTitle: "Pendaftaran",
        emailError: "Sila Masukkan Emel Yang Sah",
        confirmPasswordError: "Kata laluan Tidak Sepadan",
        registerButton: "Daftar",
        haveAccount: "Sudah Ada Akaun?",
        loginHere: "Log Masuk Di Sini",

        // Forgot Password Page
        resetPasswordTitle: "Set Semula Kata Laluan",
        resetPasswordButton: "Set Semula Kata Laluan",
        rememberPassword: "Ingat Kata Laluan?",

        // Report Page
        filterButton: "Penapis",
        dailyRecord: "Rekod",
        refreshButton: "Muat Semula",
        exportButton: "Eksport",
        idHeader: "ID",
        dateHeader: "Tarikh",
        deptIdHeader: "ID Jabatan",
        timeInHeader: "Masa Masuk",
        timeOutHeader: "Masa Keluar",
        noRecords: "Tiada Rekod Ditemui",
        dataWillLoad: "Data akan dimuatkan dari pangkalan data apabila tersedia",
        loadingData: "Memuatkan data dari pangkalan data...",

        // Settings Page
        backButton: "Kembali",
        adminSettings: "Tetapan Admin",
        languageSettings: "Tetapan Bahasa",
        selectLanguage: "Pilih Bahasa:",
        changeLanguage: "Tukar Bahasa",
        changePassword: "Tukar Kata Laluan",
        currentPassword: "Kata Laluan Semasa:",
        newPassword: "Kata Laluan Baru:",
        confirmPassword: "Sahkan Kata Laluan Baru:",
        changePasswordButton: "Tukar Kata Laluan",
        addNewUser: "Tambah Pengguna Baru",
        newUsername: "Nama Pengguna Baru:",
        password: "Kata Laluan:",
        role: "Peranan:",
        addUserButton: "Tambah Pengguna",
        userList: "Senarai Pengguna",

        // Help Page
        helpSupport: "Bantuan & Sokongan",
        faq: "Soalan Lazim (FAQ)",
        faq1q: "Q: Bagaimana untuk log masuk ke sistem?",
        faq1a: "A: Masukkan emel dan kata laluan yang aktif",
        faq2q: "Q: Bagaimana untuk menapis data laporan?",
        faq2a: "A: Klik butang 'Penapis' di bahagian kanan atas halaman laporan.",
        faq3q: "Q: Bagaimana untuk menambah pengguna baru?",
        faq3a: "A: Pergi ke tetapan > Tambah pengguna baru.",
        contactUs: "Hubungi kami untuk maklumat lanjut",
        supportLine: "Talian Sokongan:",

        // Filter Panel
        filterTitle: "Penapis",
        dateLabel: "Tarikh",
        fromLabel: "Minggu:",
        toLabel: "Bulan:",
        timeLabel: "Masa",
        resetButton: "Set Semula",
        applyButton: "Gunakan",

        // Sidebar
        report: "Laporan",
        setting: "Tetapan",
        help: "Bantuan",
        logout: "Log Keluar"
    },
    zh: {
        // Login Page
        loginTitle: "欢迎来到 PEARL",
        usernameError: "输入电子邮件",
        passwordError: "输入密码",
        loginError: "电子邮件或密码无效。",
        forgotPassword: "忘记密码？",
        loginButton: "登录",
        noAccount: "没有账户？",
        registerHere: "在这里注册",

        // Register Page
        registerTitle: "注册",
        emailError: "请输入有效的电子邮件",
        confirmPasswordError: "密码不匹配",
        registerButton: "注册",
        haveAccount: "已有账户？",
        loginHere: "在这里登录",

        // Forgot Password Page
        resetPasswordTitle: "重置密码",
        resetPasswordButton: "重置密码",
        rememberPassword: "记得密码？",

        // Report Page
        filterButton: "筛选",
        dailyRecord: "记录",
        refreshButton: "刷新",
        exportButton: "导出",
        idHeader: "ID",
        dateHeader: "日期",
        deptIdHeader: "部门ID",
        timeInHeader: "进入时间",
        timeOutHeader: "离开时间",
        noRecords: "未找到记录",
        dataWillLoad: "数据将在可用时从数据库加载",
        loadingData: "从数据库加载数据...",

        // Settings Page
        backButton: "返回",
        adminSettings: "管理员设置",
        languageSettings: "语言设置",
        selectLanguage: "选择语言：",
        changeLanguage: "更改语言",
        changePassword: "更改密码",
        currentPassword: "当前密码：",
        newPassword: "新密码：",
        confirmPassword: "确认新密码：",
        changePasswordButton: "更改密码",
        addNewUser: "添加新用户",
        newUsername: "新用户名：",
        password: "密码：",
        role: "角色：",
        addUserButton: "添加用户",
        userList: "用户列表",

        // Help Page
        helpSupport: "帮助与支持",
        faq: "常见问题 (FAQ)",
        faq1q: "问：如何登录系统？",
        faq1a: "答：输入有效的电子邮件和密码。",
        faq2q: "问：如何筛选报告数据？",
        faq2a: "答：点击报告页面右上角的'筛选'按钮。",
        faq3q: "问：如何添加新用户？",
        faq3a: "答：转到设置 > 添加新用户。",
        contactUs: "联系我们获取更多信息",
        supportLine: "支持热线：",

        // Filter Panel
        filterTitle: "筛选",
        dateLabel: "日期",
        fromLabel: "星期：",
        toLabel: "月亮：",
        timeLabel: "时间",
        resetButton: "重置",
        applyButton: "应用",

        // Sidebar
        report: "报告",
        setting: "设置",
        help: "帮助",
        logout: "退出"
    },
    ta: {
        // Login Page
        loginTitle: "PEARL-க்கு வருக",
        usernameError: "மின்னஞ்சலை உள்ளிடவும்",
        passwordError: "கடவுச்சொல்லை உள்ளிடவும்",
        loginError: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்.",
        forgotPassword: "கடவுச்சொல் மறந்துவிட்டதா?",
        loginButton: "உள்நுழைக",
        noAccount: "கணக்கு இல்லையா?",
        registerHere: "இங்கே பதிவு செய்க",

        // Register Page
        registerTitle: "பதிவு",
        emailError: "சரியான மின்னஞ்சலை உள்ளிடவும்",
        confirmPasswordError: "கடவுச்சொற்கள் பொருந்தவில்லை",
        registerButton: "பதிவு செய்க",
        haveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
        loginHere: "இங்கே உள்நுழைக",

        // Forgot Password Page
        resetPasswordTitle: "கடவுச்சொல்லை மீட்டமைக்க",
        resetPasswordButton: "கடவுச்சொல்லை மீட்டமைக்க",
        rememberPassword: "கடவுச்சொல் நினைவிருக்கிறதா?",

        // Report Page
        filterButton: "வடிகட்டி",
        dailyRecord: "பதிவு",
        refreshButton: "புதுப்பிக்க",
        exportButton: "ஏற்றுமதி",
        idHeader: "ஐடி",
        dateHeader: "தேதி",
        deptIdHeader: "துறை ஐடி",
        timeInHeader: "உள்நுழைந்த நேரம்",
        timeOutHeader: "வெளியேறிய நேரம்",
        noRecords: "பதிவுகள் எதுவும் கிடைக்கவில்லை",
        dataWillLoad: "தரவுத்தளத்தில் தரவு கிடைக்கும் போது ஏற்றப்படும்",
        loadingData: "தரவுத்தளத்திலிருந்து தரவு ஏற்றப்படுகிறது...",

        // Settings Page
        backButton: "பின்செல்",
        adminSettings: "நிர்வாக அமைப்புகள்",
        languageSettings: "மொழி அமைப்புகள்",
        selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்:",
        changeLanguage: "மொழியை மாற்றுக",
        changePassword: "கடவுச்சொல்லை மாற்றுக",
        currentPassword: "தற்போதைய கடவுச்சொல்:",
        newPassword: "புதிய கடவுச்சொல்:",
        confirmPassword: "புதிய கடவுச்சொல்லை உறுதிப்படுத்துக:",
        changePasswordButton: "கடவுச்சொல்லை மாற்றுக",
        addNewUser: "புதிய பயனரைச் சேர்க்க",
        newUsername: "புதிய பயனர்பெயர்:",
        password: "கடவுச்சொல்:",
        role: "பங்கு:",
        addUserButton: "பயனரைச் சேர்க்க",
        userList: "பயனர் பட்டியல்",

        // Help Page
        helpSupport: "உதவி & ஆதரவு",
        faq: "அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQ)",
        faq1q: "கே: கணினியில் எவ்வாறு உள்நுழைய வேண்டும்?",
        faq1a: "வ: செயல்படும் மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.",
        faq2q: "கே: அறிக்கைத் தரவை எவ்வாறு வடிகட்டுவது?",
        faq2a: "வ: அறிக்கைப் பக்கத்தின் வலது மேற்பகுதியில் உள்ள 'வடிகட்டு' பொத்தானைக் கிளிக் செய்யவும்.",
        faq3q: "கே: புதிய பயனரை எவ்வாறு சேர்க்க வேண்டும்?",
        faq3a: "வ: அமைப்புகள் > புதிய பயனரைச் சேர்க்கவும்.",
        contactUs: "மேலும் தகவலுக்கு எங்களைத் தொடர்பு கொள்ளவும்",
        supportLine: "ஆதரவு வரி:",

        // Filter Panel
        filterTitle: "வடிகட்டி",
        dateLabel: "தேதி",
        fromLabel: "வாரம்:",
        toLabel: "நிலா:",
        timeLabel: "நேரம்",
        resetButton: "மீட்டமை",
        applyButton: "பயன்படுத்து",

        // Sidebar
        report: "அறிக்கை",
        setting: "அமைப்புகள்",
        help: "உதவி",
        logout: "வெளியேறுக"
    }
};

// Function to change language
function changeLanguage(lang) {
    // Registration form labels and placeholders
    [
        ['reg-username', 'username'],
        ['reg-email', 'email'],
        ['reg-password', 'password'],
        ['reg-confirm-password', 'confirmPassword']
    ].forEach(([id, key]) => {
        var input = document.getElementById(id);
        if (input && translations[lang][key]) {
            input.placeholder = translations[lang][key];
        }
    });

    // Registration form label text
    var regLabels = [
        ['reg-username', 'Username'],
        ['reg-email', 'Email'],
        ['reg-password', 'Password'],
        ['reg-confirm-password', 'Confirm Password']
    ];
    regLabels.forEach(([id, defaultText]) => {
        var label = document.querySelector('label[for="' + id + '"]');
        if (label && translations[lang][id + 'Label']) {
            label.textContent = translations[lang][id + 'Label'];
        }
    });

    // Table headers
    var tableHeaderKeys = ['idHeader', 'dateHeader', 'deptIdHeader', 'timeInHeader', 'timeOutHeader'];
    tableHeaderKeys.forEach(key => {
        document.querySelectorAll('th[data-key="' + key + '"]').forEach(th => {
            if (translations[lang][key]) th.textContent = translations[lang][key];
        });
    });

    // Add user form labels and placeholders
    var addUserLabels = [
        ['new-username', 'newUsername'],
        ['new-user-password', 'password'],
        ['user-role', 'role']
    ];
    addUserLabels.forEach(([id, key]) => {
        var label = document.querySelector('label[for="' + id + '"]');
        if (label && translations[lang][key]) {
            label.textContent = translations[lang][key];
        }
        var input = document.getElementById(id);
        if (input && translations[lang][key]) {
            input.placeholder = translations[lang][key];
        }
    });

    // Role select options
    var roleSelect = document.getElementById('user-role');
    if (roleSelect) {
        roleSelect.querySelectorAll('option').forEach(opt => {
            if (opt.value === 'admin') {
                if (lang === 'en') opt.textContent = 'Admin';
                else if (lang === 'ms') opt.textContent = 'Admin';
                else if (lang === 'zh') opt.textContent = '管理员';
                else if (lang === 'ta') opt.textContent = 'நிர்வாகி';
            } else if (opt.value === 'user') {
                if (lang === 'en') opt.textContent = 'User';
                else if (lang === 'ms') opt.textContent = 'Pengguna';
                else if (lang === 'zh') opt.textContent = '用户';
                else if (lang === 'ta') opt.textContent = 'பயனர்';
            }
        });
    }

    // Update select options for filter panel
    document.querySelectorAll('#filter-from-week option').forEach(opt => {
        if (opt.value === '') {
            if (lang === 'en') opt.textContent = 'Select Week';
            else if (lang === 'ms') opt.textContent = 'Pilih Minggu';
            else if (lang === 'zh') opt.textContent = '选择周';
            else if (lang === 'ta') opt.textContent = 'வாரம்';
        }
    });

        // Update select options for filter panel
    document.querySelectorAll('#filter-to-week option').forEach(opt => {
        if (opt.value === '') {
            if (lang === 'en') opt.textContent = 'Select Month';
            else if (lang === 'ms') opt.textContent = 'Pilih Bulan';
            else if (lang === 'zh') opt.textContent = '选择月份';
            else if (lang === 'ta') opt.textContent = 'மாதத்தைத் தேர்ந்தெடுக்கவும்';
        }
    });

    // Update delete button text
    document.querySelectorAll('.delete-user.delete').forEach(btn => {
        if (lang === 'en') btn.textContent = 'Delete';
        else if (lang === 'ms') btn.textContent = 'Padam';
        else if (lang === 'zh') btn.textContent = '删除';
        else if (lang === 'ta') btn.textContent = 'நீக்கு';
    });

    // Update add user form input placeholder
    var newUsernameInput = document.getElementById('new-username');
    if (newUsernameInput) {
        if (lang === 'en') newUsernameInput.placeholder = 'Name';
        else if (lang === 'ms') newUsernameInput.placeholder = 'Nama';
        else if (lang === 'zh') newUsernameInput.placeholder = '姓名';
        else if (lang === 'ta') newUsernameInput.placeholder = 'பெயர்';
    }

    // Update subtitle
    document.querySelectorAll('.system-subtitle').forEach(sub => {
        if (lang === 'en') sub.textContent = 'Permission Examination Access & Record Login';
        else if (lang === 'ms') sub.textContent = 'Akses Pemeriksaan Kebenaran & Log Rekod';
        else if (lang === 'zh') sub.textContent = '权限考试访问与记录登录';
        else if (lang === 'ta') sub.textContent = 'அனுமதி பரிசோதனை அணுகல் & பதிவு உள்நுழைவு';
    });

    currentLanguage = lang;
    localStorage.setItem('pearlSystemLanguage', lang);

    // Update all elements with data-key attribute
    document.querySelectorAll('[data-key]').forEach(element => {
        const key = element.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else if (element.tagName === 'SELECT') {
                element.querySelectorAll('option[data-key]').forEach(opt => {
                    const optKey = opt.getAttribute('data-key');
                    if (translations[lang][optKey]) {
                        opt.textContent = translations[lang][optKey];
                    }
                });
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Update form placeholders
    updateFormPlaceholders(lang);
}

// Function to update form placeholders
function updateFormPlaceholders(lang) {
    const placeholders = {
        en: {
            username: "Name",
            password: "Password",
            email: "Email",
            confirmPassword: "Confirm Password",
            newPassword: "New Password"
        },
        ms: {
            username: "Nama",
            password: "Kata Laluan",
            email: "Emel",
            confirmPassword: "Sahkan Kata Laluan",
            newPassword: "Kata Laluan Baru"
        },
        zh: {
            username: "姓名",
            password: "密码",
            email: "电子邮件",
            confirmPassword: "确认密码",
            newPassword: "新密码"
        },
        ta: {
            username: "பெயர்",
            password: "கடவுச்சொல்",
            email: "மின்னஞ்சல்",
            confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்துக",
            newPassword: "புதிய கடவுச்சொல்"
        }
    };

    // Login page
    if (document.getElementById('username')) {
        document.getElementById('username').placeholder = placeholders[lang].email;
    }
    if (document.getElementById('password')) {
        document.getElementById('password').placeholder = placeholders[lang].password;
    }

    // Register page
    if (document.getElementById('reg-username')) {
        document.getElementById('reg-username').placeholder = placeholders[lang].username;
    }
    if (document.getElementById('reg-email')) {
        document.getElementById('reg-email').placeholder = placeholders[lang].email;
    }
    if (document.getElementById('reg-password')) {
        document.getElementById('reg-password').placeholder = placeholders[lang].password;
    }
    if (document.getElementById('reg-confirm-password')) {
        document.getElementById('reg-confirm-password').placeholder = placeholders[lang].confirmPassword;
    }

    // Forgot password page
    if (document.getElementById('reset-username')) {
        document.getElementById('reset-username').placeholder = placeholders[lang].username;
    }
    if (document.getElementById('reset-email')) {
        document.getElementById('reset-email').placeholder = placeholders[lang].email;
    }
    if (document.getElementById('new-password')) {
        document.getElementById('new-password').placeholder = placeholders[lang].newPassword;
    }
    if (document.getElementById('confirm-new-password')) {
        document.getElementById('confirm-new-password').placeholder = placeholders[lang].confirmPassword;
    }

    // Tetapan page (change password form)
    if (document.getElementById('current-password')) {
        document.getElementById('current-password').placeholder = placeholders[lang].password;
    }
    if (document.getElementById('new-password')) {
        document.getElementById('new-password').placeholder = placeholders[lang].newPassword;
    }
    if (document.getElementById('confirm-password')) {
        document.getElementById('confirm-password').placeholder = placeholders[lang].confirmPassword;
    }

    // Tetapan page (add user form)
    if (document.getElementById('new-username')) {
        document.getElementById('new-username').placeholder = placeholders[lang].username;
    }
    if (document.getElementById('new-user-password')) {
        document.getElementById('new-user-password').placeholder = placeholders[lang].password;
    }
}

// Storage functions
function saveUsersToStorage() {
    try {
        if (typeof(Storage) !== "undefined") {
            localStorage.setItem('pearlSystemUsers', JSON.stringify(users));
            return true;
        } else {
            console.error("LocalStorage not supported");
            return false;
        }
    } catch (e) {
        console.error("Error saving to localStorage:", e);
        return false;
    }
}

function loadUsersFromStorage() {
    try {
        if (typeof (Storage) !== "undefined") {
            const stored = localStorage.getItem('pearlSystemUsers');
            return stored ? JSON.parse(stored) : [
                { username: "admin", email: "admin@pearlsystem.com", password: "admin123", role: "admin", name: "System Administrator" }
            ];
        }
        return [
            { username: "admin", email: "admin@pearlsystem.com", password: "admin123", role: "admin", name: "System Administrator" }
        ];
    } catch (e) {
        console.error("Error loading from localStorage:", e);
        return [
            { username: "admin", email: "admin@pearlsystem.com", password: "admin123", role: "admin", name: "System Administrator" }
        ];
    }
}

// Email validation function
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Safe Event Listeners
function safeAddEventListener(selector, event, handler) {
    const element = document.querySelector(selector);
    if (element) {
        element.addEventListener(event, handler);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    // Initialize app
    users = loadUsersFromStorage();
    populateUserList();
    
    // Initialize language
    changeLanguage(currentLanguage);

    // Check if user is already logged in
    const currentUser = sessionStorage.getItem('currentUser');
    if (currentUser) {
        loginPage.style.display = 'none';
        laporanPage.style.display = 'block';
        loadReportData();
    }

    // Add all event listeners
    initializeEventListeners();
});

// Initialize all event listeners
function initializeEventListeners() {
    // Language form submission
    const languageForm = document.getElementById('language-form');
    if (languageForm) {
        languageForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const selectedLang = document.getElementById('language-select').value;
            changeLanguage(selectedLang);

            const successMessages = {
                en: 'Language Changed To English',
                ms: 'Bahasa Telah Ditukar Ke Bahasa Malaysia',
                zh: '语言已更改为中文',
                ta: 'மொழி தமிழாக மாற்றப்பட்டது'
            };

            alert(successMessages[selectedLang]);
        });
    }

    // Toggle between login and register forms
    safeAddEventListener('#show-register', 'click', function () {
        loginPage.style.display = 'none';
        registerPage.style.display = 'block';
    });

    safeAddEventListener('#show-login', 'click', function () {
        registerPage.style.display = 'none';
        loginPage.style.display = 'block';
    });

    // Forgot password functionality
    safeAddEventListener('#forgot-password-link', 'click', function (e) {
        e.preventDefault();
        loginPage.style.display = 'none';
        forgotPasswordPage.style.display = 'block';
    });

    safeAddEventListener('#show-login-from-forgot', 'click', function () {
        forgotPasswordPage.style.display = 'none';
        loginPage.style.display = 'block';
    });

    // Login form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Reset error messages
            usernameError.style.display = 'none';
            passwordError.style.display = 'none';
            loginError.style.display = 'none';

            const email = usernameInput.value.trim();
            const password = passwordInput.value.trim();

            let isValid = true;

            // Validation
            if (email === '') {
                usernameError.style.display = 'block';
                isValid = false;
            }

            if (password === '') {
                passwordError.style.display = 'block';
                isValid = false;
            }

            if (!isValid) return;

            // Check credentials from users array
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                // Login successful
                loginPage.style.display = 'none';
                laporanPage.style.display = 'block';

                // Save current user to session
                sessionStorage.setItem('currentUser', JSON.stringify(user));

                // Load data from database
                loadReportData();
                populateUserList();
            } else {
                loginError.style.display = 'block';
            }
        });
    }

    // Register form submission
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Reset error messages
            document.querySelectorAll('#register-form .error-message').forEach(el => {
                el.style.display = 'none';
            });

            const username = document.getElementById('reg-username').value.trim();
            const email = document.getElementById('reg-email').value.trim();
            const password = document.getElementById('reg-password').value.trim();
            const confirmPassword = document.getElementById('reg-confirm-password').value.trim();

            let isValid = true;

            // Validation
            if (username.length < 3) {
                document.getElementById('reg-username-error').style.display = 'block';
                isValid = false;
            }

            if (!isValidEmail(email)) {
                document.getElementById('reg-email-error').style.display = 'block';
                isValid = false;
            }

            if (password.length < 6) {
                document.getElementById('reg-password-error').style.display = 'block';
                isValid = false;
            }

            if (password !== confirmPassword) {
                document.getElementById('reg-confirm-password-error').style.display = 'block';
                isValid = false;
            }

            // Check if username already exists
            if (users.find(u => u.username === username)) {
                const errorMessages = {
                    en: 'Username already exists',
                    ms: 'Nama pengguna sudah wujud',
                    zh: '用户名已存在',
                    ta: 'பயனர்பெயர் ஏற்கனவே உள்ளது'
                };
                document.getElementById('reg-username-error').textContent = errorMessages[currentLanguage];
                document.getElementById('reg-username-error').style.display = 'block';
                isValid = false;
            }

            // Check if email already exists
            if (users.find(u => u.email === email)) {
                const errorMessages = {
                    en: 'Email already exists',
                    ms: 'Emel sudah wujud',
                    zh: '电子邮件已存在',
                    ta: 'மின்னஞ்சல் ஏற்கனவே உள்ளது'
                };
                document.getElementById('reg-email-error').textContent = errorMessages[currentLanguage];
                document.getElementById('reg-email-error').style.display = 'block';
                isValid = false;
            }

            if (!isValid) return;

            // Add new user
            const newUser = {
                username: username,
                password: password,
                email: email,
                role: 'user',
                name: username
            };

            users.push(newUser);
            saveUsersToStorage();

            // Show success message and redirect to login
            const successMessages = {
                en: 'Registration successful! Please login with your new account.',
                ms: 'Pendaftaran berjaya! Sila log masuk dengan akaun baru anda.',
                zh: '注册成功！请使用您的新账户登录。',
                ta: 'பதிவு வெற்றிகரமாக! உங்கள் புதிய கணக்கில் உள்நுழையவும்.'
            };

            alert(successMessages[currentLanguage]);
            registerPage.style.display = 'none';
            loginPage.style.display = 'block';
            registerForm.reset();
        });
    }

    // Menu functionality
    const menuToggle = document.getElementById('menu-toggle');
    const menuToggleTetapan = document.getElementById('menu-toggle-tetapan');
    const menuToggleBantuan = document.getElementById('menu-toggle-bantuan');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');

    if (menuToggle) menuToggle.addEventListener('click', function () {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    if (menuToggleTetapan) menuToggleTetapan.addEventListener('click', function () {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    if (menuToggleBantuan) menuToggleBantuan.addEventListener('click', function () {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    if (overlay) overlay.addEventListener('click', function () {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Navigation functionality
    const laporanLink = document.getElementById('laporan-link');
    const tetapanLink = document.getElementById('tetapan-link');
    const bantuanLink = document.getElementById('bantuan-link');

    if (laporanLink) laporanLink.addEventListener('click', function () {
        laporanPage.style.display = 'block';
        tetapanPage.style.display = 'none';
        bantuanPage.style.display = 'none';
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        loadReportData();
    });

    if (tetapanLink) tetapanLink.addEventListener('click', function () {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        if (currentUser && currentUser.role === 'admin') {
            adminContent.style.display = 'block';
            accessDenied.style.display = 'none';
            tetapanPage.style.display = 'block';
        } else {
            adminContent.style.display = 'none';
            accessDenied.style.display = 'block';
            tetapanPage.style.display = 'block';
        }
        laporanPage.style.display = 'none';
        bantuanPage.style.display = 'none';
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    if (bantuanLink) bantuanLink.addEventListener('click', function () {
        laporanPage.style.display = 'none';
        tetapanPage.style.display = 'none';
        bantuanPage.style.display = 'block';
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // Back to home functionality
    safeAddEventListener('#back-to-home-tetapan', 'click', function () {
        laporanPage.style.display = 'block';
        tetapanPage.style.display = 'none';
        bantuanPage.style.display = 'none';
    });

    safeAddEventListener('#back-to-home-bantuan', 'click', function () {
        laporanPage.style.display = 'block';
        tetapanPage.style.display = 'none';
        bantuanPage.style.display = 'none';
    });

    // Filter functionality
    const filterToggle = document.getElementById('filter-toggle');
    const filterPanel = document.getElementById('filter-panel');
    const closeFilter = document.getElementById('close-filter');
    const applyFilter = document.getElementById('apply-filter');
    const resetFilter = document.getElementById('reset-filter');

    if (filterToggle) filterToggle.addEventListener('click', function () {
        filterPanel.classList.toggle('active');
    });

    if (closeFilter) closeFilter.addEventListener('click', function () {
        filterPanel.classList.remove('active');
    });

    if (applyFilter) applyFilter.addEventListener('click', function () {
        const startDate = document.getElementById('start-date')?.value || '';
        const endDate = document.getElementById('end-date')?.value || '';
        const startTime = document.getElementById('start-time')?.value || '';
        const endTime = document.getElementById('end-time')?.value || '';

        // Validasi tarikh
        if (startDate && endDate && startDate > endDate) {
            const errorMessages = {
                en: 'Start Date Cannot Be After End Date',
                ms: 'Tarikh Mula Tidak Boleh Selepas Tarikh Akhir',
                zh: '开始日期不能在结束日期之后',
                ta: 'தொடக்க தேதி முடிவு தேதிக்குப் பிறகு இருக்க முடியாது'
            };
            alert(errorMessages[currentLanguage]);
            return;
        }

        // Validasi masa
        if (startTime && endTime && startTime > endTime) {
            const errorMessages = {
                en: 'Start Time Cannot Be After End Time',
                ms: 'Masa Mula Tidak Boleh Selepas Masa Akhir',
                zh: '开始时间不能在结束时间之后',
                ta: 'தொடக்க நேரம் முடிவு நேரத்திற்குப் பிறகு இருக்க முடியாது'
            };
            alert(errorMessages[currentLanguage]);
            return;
        }

        applyTableFilter(startDate, endDate, startTime, endTime);
        filterPanel.classList.remove('active');
    });

    if (resetFilter) resetFilter.addEventListener('click', function () {
        document.getElementById('filter-to-week').value = '';
        document.getElementById('filter-to-month').value = '';
        document.getElementById('start-time').value = '';
        document.getElementById('end-time').value = '';
        loadReportData();

        const successMessages = {
            en: 'Filter has been reset',
            ms: 'Penapis telah diset semula',
            zh: '筛选器已重置',
            ta: 'வடிகட்டி மீட்டமைக்கப்பட்டது'
        };
        alert(successMessages[currentLanguage]);
    });

    // Table functionality
    const refreshBtn = document.getElementById('refresh-btn');
    const exportBtn = document.getElementById('export-btn');

    if (refreshBtn) refreshBtn.addEventListener('click', function () {
        loadReportData();
    });

    if (exportBtn) exportBtn.addEventListener('click', function () {
        exportTableData();
    });

    // Logout functionality
    safeAddEventListener('#logout-link-sidebar', 'click', function () {
        const confirmMessages = {
            en: 'Are You Sure You Want To Log Out From This Page?',
            ms: 'Adakah Anda Pasti Ingin Log Keluar Dari Halaman Ini?',
            zh: '您确定要从此页面退出吗？',
            ta: 'இந்தப் பக்கத்திலிருந்து வெளியேற விரும்புகிறீர்களா?'
        };

        if (confirm(confirmMessages[currentLanguage])) {
            laporanPage.style.display = 'none';
            tetapanPage.style.display = 'none';
            bantuanPage.style.display = 'none';
            loginPage.style.display = 'block';
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            loginForm.reset();
            usernameError.style.display = 'none';
            passwordError.style.display = 'none';
            loginError.style.display = 'none';
            sessionStorage.removeItem('currentUser');
        }
    });

    // Tetapan functionality
    const changePasswordForm = document.getElementById('change-password-form');
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const currentPassword = document.getElementById('current-password').value;
            const newPassword = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
            if (!currentUser) {
                const errorMessages = {
                    en: 'Please login first.',
                    ms: 'Sila log masuk terlebih dahulu.',
                    zh: '请先登录。',
                    ta: 'முதலில் உள்நுழையவும்.'
                };
                alert(errorMessages[currentLanguage]);
                return;
            }

            const userIndex = users.findIndex(u => u.username === currentUser.username);
            if (userIndex === -1) {
                const errorMessages = {
                    en: 'User not found.',
                    ms: 'Pengguna tidak ditemui.',
                    zh: '用户未找到。',
                    ta: 'பயனர் கிடைக்கவில்லை.'
                };
                alert(errorMessages[currentLanguage]);
                return;
            }

            if (users[userIndex].password !== currentPassword) {
                const errorMessages = {
                    en: 'Current password is incorrect.',
                    ms: 'Kata laluan semasa tidak betul.',
                    zh: '当前密码不正确。',
                    ta: 'தற்போதைய கடவுச்சொல் தவறானது.'
                };
                alert(errorMessages[currentLanguage]);
                return;
            }

            if (newPassword !== confirmPassword) {
                const errorMessages = {
                    en: 'New passwords do not match.',
                    ms: 'Kata laluan baru tidak sepadan.',
                    zh: '新密码不匹配。',
                    ta: 'புதிய கடவுச்சொற்கள் பொருந்தவில்லை.'
                };
                alert(errorMessages[currentLanguage]);
                return;
            }

            users[userIndex].password = newPassword;
            saveUsersToStorage();
            currentUser.password = newPassword;
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));

            const successMessages = {
                en: 'Password successfully changed!',
                ms: 'Kata laluan berjaya ditukar!',
                zh: '密码已成功更改！',
                ta: 'கடவுச்சொல் வெற்றிகரமாக மாற்றப்பட்டது!'
            };
            alert(successMessages[currentLanguage]);
            this.reset();
        });
    }

    const addUserForm = document.getElementById('add-user-form');
    if (addUserForm) {
        addUserForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const newUsername = document.getElementById('new-username').value;
            const newPassword = document.getElementById('new-user-password').value;
            const userRole = document.getElementById('user-role').value;

            if (users.find(u => u.username === newUsername)) {
                const errorMessages = {
                    en: 'Username already exists.',
                    ms: 'Nama pengguna sudah wujud.',
                    zh: '用户名已存在。',
                    ta: 'பயனர்பெயர் ஏற்கனவே உள்ளது.'
                };
                alert(errorMessages[currentLanguage]);
                return;
            }

            users.push({
                username: newUsername,
                password: newPassword,
                role: userRole,
                name: newUsername,
                email: `${newUsername}@pearlsystem.com`
            });

            saveUsersToStorage();

            const successMessages = {
                en: `User ${newUsername} successfully added!`,
                ms: `Pengguna ${newUsername} berjaya ditambah!`,
                zh: `用户 ${newUsername} 已成功添加！`,
                ta: `பயனர் ${newUsername} வெற்றிகரமாக சேர்க்கப்பட்டது!`
            };

            alert(successMessages[currentLanguage]);
            populateUserList();
            this.reset();
        });
    }

    // Real-time validation for login form
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const usernameError = document.getElementById('username-error');
    const passwordError = document.getElementById('password-error');
    const loginError = document.getElementById('login-error');

    if (usernameInput) {
        usernameInput.addEventListener('input', function () {
            if (this.value.trim() !== '') {
                usernameError.style.display = 'none';
            }
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', function () {
            if (this.value.trim() !== '') {
                passwordError.style.display = 'none';
                loginError.style.display = 'none';
            }
        });
    }
}

// Global page elements
const loginPage = document.getElementById('login-page');
const registerPage = document.getElementById('register-page');
const forgotPasswordPage = document.getElementById('forgot-password-page');
const laporanPage = document.getElementById('laporan-page');
const tetapanPage = document.getElementById('tetapan-page');
const bantuanPage = document.getElementById('bantuan-page');
const adminContent = document.getElementById('admin-content');
const accessDenied = document.getElementById('access-denied');
const goBackBtn = document.getElementById('go-back-btn');

// Function untuk load data dari database
function loadReportData() {
    const tableBody = document.getElementById('table-body');
    const emptyState = document.getElementById('empty-state');
    const loadingState = document.getElementById('loading-state');

    if (!tableBody || !emptyState || !loadingState) return;

    // Show loading state
    tableBody.innerHTML = '';
    emptyState.style.display = 'none';
    loadingState.style.display = 'block';

    // Simulate API call to Node-RED + MySQL
    setTimeout(() => {
        loadingState.style.display = 'none';
        const reportData = []; // Empty array - data will come from database

        if (reportData.length === 0) {
            emptyState.style.display = 'block';
        } else {
            populateTableWithData(reportData);
        }
    }, 1000);
}

// Function untuk populate table dengan data
function populateTableWithData(data) {
    const tableBody = document.getElementById('table-body');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    data.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.id}</td>
            <td>${item.date}</td>
            <td>${item.id_department}</td>
            <td>${item.time_in}</td>
            <td>${item.time_out}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Function untuk apply filter ke jadual
function applyTableFilter(startDate, endDate, startTime, endTime) {
    const filterMessages = {
        en: `Filter Applied:\nDate: ${startDate || 'All'} - ${endDate || 'All'}\nTime: ${startTime || 'All'} - ${endTime || 'All'}`,
        ms: `Penapis Digunakan:\nTarikh: ${startDate || 'Semua'} - ${endDate || 'Semua'}\nMasa: ${startTime || 'Semua'} - ${endTime || 'Semua'}`,
        zh: `筛选已应用:\n日期: ${startDate || '全部'} - ${endDate || '全部'}\n时间: ${startTime || '全部'} - ${endTime || '全部'}`,
        ta: `வடிகட்டி பயன்படுத்தப்பட்டது:\nதேதி: ${startDate || 'அனைத்தும்'} - ${endDate || 'அனைத்தும்'}\nநேரம்: ${startTime || 'அனைத்தும்'} - ${endTime || 'அனைத்தும்'}`
    };

    alert(filterMessages[currentLanguage]);
    loadReportData();
}

// Function untuk export data jadual
function exportTableData() {
    const messages = {
        en: 'Export functionality will be implemented when database is connected!',
        ms: 'Fungsi eksport akan dilaksanakan apabila pangkalan data disambungkan!',
        zh: '数据库连接后将实现导出功能！',
        ta: 'தரவுத்தளம் இணைக்கப்படும் போது ஏற்றுமதி செயல்பாடு செயல்படுத்தப்படும்!'
    };
    alert(messages[currentLanguage]);
}

// Function untuk mengisi senarai pengguna
function populateUserList() {
    const userList = document.getElementById('user-list');
    if (!userList) return;

    userList.innerHTML = '';
    users.forEach(user => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        userItem.innerHTML = `
            <div>
                <strong>${user.username}</strong> (${user.role}) - ${user.email}
            </div>
            <div class="user-actions">
                <button class="edit-user" data-username="${user.username}">${currentLanguage === 'en' ? 'Edit' : (currentLanguage === 'ms' ? 'Edit' : (currentLanguage === 'zh' ? '编辑' : 'திருத்து'))}</button>
                ${user.username !== 'admin' ? `<button class="delete-user delete" data-username="${user.username}">${currentLanguage === 'en' ? 'Delete' : (currentLanguage === 'ms' ? 'Padam' : (currentLanguage === 'zh' ? '删除' : 'நீக்கு'))}</button>` : ''}
            </div>
        `;
        userList.appendChild(userItem);
    });

    // Add event listeners for delete buttons
    document.querySelectorAll('.delete-user').forEach(button => {
        button.addEventListener('click', function () {
            const username = this.getAttribute('data-username');
            deleteUser(username);
        });
    });

    // Add event listeners for edit buttons
    document.querySelectorAll('.edit-user').forEach(button => {
        button.addEventListener('click', function () {
            const username = this.getAttribute('data-username');
            editUser(username);
        });
    });
}

// Function untuk delete user
function deleteUser(username) {
    const confirmMessages = {
        en: `Are you sure you want to delete user ${username}?`,
        ms: `Adakah anda pasti ingin memadam pengguna ${username}?`,
        zh: `您确定要删除用户 ${username} 吗？`,
        ta: `பயனர் ${username}ஐ நிச்சயமாக நீக்க விரும்புகிறீர்களா?`
    };

    const successMessages = {
        en: `User ${username} has been deleted.`,
        ms: `Pengguna ${username} telah dipadam.`,
        zh: `用户 ${username} 已被删除。`,
        ta: `பயனர் ${username} நீக்கப்பட்டது.`
    };

    if (confirm(confirmMessages[currentLanguage])) {
        users = users.filter(user => user.username !== username);
        saveUsersToStorage();
        populateUserList();
        alert(successMessages[currentLanguage]);
    }
}

// Function untuk edit user
function editUser(username) {
    const user = users.find(u => u.username === username);
    if (user) {
        const promptMessages = {
            en: `Change role for ${username}:`,
            ms: `Tukar peranan untuk ${username}:`,
            zh: `更改 ${username} 的角色：`,
            ta: `${username}க்கான பங்கை மாற்றுக:`
        };

        const newRole = prompt(promptMessages[currentLanguage], user.role);
        if (newRole && (newRole === 'admin' || newRole === 'user')) {
            user.role = newRole;
            saveUsersToStorage();
            populateUserList();

            const successMessages = {
                en: `User ${username} role changed to ${newRole}.`,
                ms: `Peranan pengguna ${username} telah ditukar kepada ${newRole}.`,
                zh: `用户 ${username} 的角色已更改为 ${newRole}。`,
                ta: `பயனர் ${username} பங்கு ${newRole} ஆக மாற்றப்பட்டது.`
            };
            alert(successMessages[currentLanguage]);
        }
    }
}

// Go back button for access denied page
if (goBackBtn) {
    goBackBtn.addEventListener('click', function () {
        tetapanPage.style.display = 'none';
        laporanPage.style.display = 'block';
    });
}
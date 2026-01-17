// EMAIL TERDAFTAR (versi live nanti pakai Google Sheet API)
let registeredEmails = {
    dasar: ["dasar1@gmail.com", "dasar2@gmail.com"],
    menengah: ["menengah1@gmail.com", "menengah2@gmail.com"],
    intensif: ["intensif1@gmail.com"],
    elite: ["elite1@gmail.com"]
};

// LINK GOOGLE FORM
let googleFormLink = {
    dasar: "https://forms.gle/FormDasar123",
    menengah: "https://forms.gle/FormMenengah123",
    intensif: "https://forms.gle/FormIntensif123",
    elite: "https://forms.gle/FormElite123"
};

// TRACK UNLOCK & LANGGANAN
let unlockedClasses = JSON.parse(localStorage.getItem("unlockedClasses")) || {};
let subscriptions = JSON.parse(localStorage.getItem("subscriptions")) || {};
let currentClassForRegister = null;

// TOGGLE DROPDOWN
function toggleDropdown() {
    const menu = document.getElementById("dropdownMenu");
    menu.style.display = (menu.style.display === "block") ? "none" : "block";
}

// LOGOUT
function logout() {
    localStorage.removeItem("unlockedClasses");
    localStorage.removeItem("subscriptions");
    alert("Logout berhasil! Anda akan diarahkan ke beranda.");
    window.location.href = "index.html";
}

// SHOW / FILTER KELAS
function showAll() { document.querySelectorAll(".menu-card").forEach(c => c.style.display = "block"); }
function showClass(cls) { document.querySelectorAll(".menu-card").forEach(c => c.classList.contains(cls) ? c.style.display = "block" : c.style.display = "none"); }

// CEK LANGGANAN
function checkSubscription(className) {
    let expireTime = subscriptions[className];
    let btn = document.getElementById(`btn-${className}`);
    if (!expireTime || Date.now() > expireTime) {
        btn.classList.add("disabled");
        return false;
    }
    btn.classList.remove("disabled");
    return true;
}

// TAMPILKAN SISA LANGGANAN
function updateSubscriptionUI() {
    Object.keys(subscriptions).forEach(cls => {
        let elem = document.getElementById(`subscription-${cls}`);
        let expireTime = subscriptions[cls];
        if (!expireTime) { elem.innerText = "Belum berlangganan"; return; }
        let remaining = Math.floor((expireTime - Date.now()) / (1000 * 60 * 60 * 24));
        elem.innerText = remaining >= 0 ? `⏳ Sisa ${remaining} hari langganan` : "Langganan berakhir";
        checkSubscription(cls);
    });
}

// AKSES MATERI
function accessMaterial(className, url) {
    let btn = document.getElementById(`btn-${className}`);
    if (btn.classList.contains("disabled")) return;

    if (!checkSubscription(className)) return;

    if (unlockedClasses[className]) {
        window.open(url, "_blank"); return;
    }

    let email = prompt("Masukkan email yang Anda daftarkan:");
    if (!email) return;
    email = email.toLowerCase();

    if (registeredEmails[className].includes(email)) {
        unlockedClasses[className] = true;
        localStorage.setItem("unlockedClasses", JSON.stringify(unlockedClasses));

        let expireDate = new Date();
        expireDate.setDate(expireDate.getDate() + 30);
        subscriptions[className] = expireDate.getTime();
        localStorage.setItem("subscriptions", JSON.stringify(subscriptions));

        updateSubscriptionUI();
        window.open(url, "_blank");
    } else {
        currentClassForRegister = className;
        openModal();
    }
}

// MODAL
function openModal() { document.getElementById("registerModal").style.display = "flex"; }
function closeModal() { document.getElementById("registerModal").style.display = "none"; }
function goToForm() {
    if (currentClassForRegister) window.open(googleFormLink[currentClassForRegister], "_blank");
    closeModal();
}

// UPDATE UI & PROGRESS
function updateProgress() {
    let unlocked = JSON.parse(localStorage.getItem("unlockedClasses")) || {};
    let total = Object.keys(registeredEmails).length;
    let done = Object.keys(unlocked).length;
    let percent = (done / total) * 100;
    document.getElementById("progressFill").style.width = percent + "%";
}

window.onload = function () {
    updateProgress();
    updateSubscriptionUI();
}

// FLOATING WA
function openWhatsApp() { window.open("https://wa.me/6281234567890", "_blank"); }

// REGISTER SERVICE WORKER PWA
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(() => console.log('Service Worker terdaftar'))
        .catch(err => console.log('Gagal daftar SW', err));
}

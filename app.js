// All 34 Provinces of Afghanistan
const AFGHANISTAN_PROVINCES = [
  "کابل", "ننګرهار", "کندهار", "هرات", "بلخ", "کندز", "هلمند", "تخار",
  "بدخشان", "غزني", "بغلان", "خوست", "پکتیا", "پکتیکا", "فاریاب", "جوزجان",
  "سرپل", "سمنګان", "بامیان", "دایکندي", "غور", "بادغیس", "فراه", "نیمروز",
  "ارزګان", "زابل", "لوګر", "میدان وردګ", "پروان", "کاپیسا", "پنجشیر",
  "لغمان", "کونړ", "نورستان"
];

// Default Initial Data
const DEFAULT_USERS = [
  { id: 1, name: "مدیر عمومي", email: "admin@tahirinsaf.com", password: "admin123", role: "admin", active: true }
];

let users = JSON.parse(localStorage.getItem("ti_users")) || DEFAULT_USERS;
let hawalas = JSON.parse(localStorage.getItem("ti_hawalas")) || [];
let nextSeq = parseInt(localStorage.getItem("ti_next_seq")) || 1;
let currentUser = JSON.parse(sessionStorage.getItem("ti_current_user")) || null;
let currentCurrencyFilter = "ALL";

// Initialize Application
window.onload = function() {
  populateProvinces();
  document.getElementById("date-input").valueAsDate = new Date();
  if (currentUser) {
    showDashboard();
  }
};

function saveData() {
  localStorage.setItem("ti_users", JSON.stringify(users));
  localStorage.setItem("ti_hawalas", JSON.stringify(hawalas));
  localStorage.setItem("ti_next_seq", nextSeq.toString());
}

function populateProvinces() {
  const select = document.getElementById("province-select");
  select.innerHTML = '<option value="">ولایت وټاکئ...</option>';
  AFGHANISTAN_PROVINCES.forEach(prov => {
    const opt = document.createElement("option");
    opt.value = prov;
    opt.textContent = prov;
    select.appendChild(opt);
  });
}

// Auth Functions
function switchAuthTab(tab) {
  const loginForm = document.getElementById("login-form");
  const regForm = document.getElementById("register-form");
  const btns = document.querySelectorAll(".tab-btn");
  document.getElementById("auth-message").classList.add("hidden");

  if (tab === "login") {
    loginForm.classList.remove("hidden");
    regForm.classList.add("hidden");
    btns[0].classList.add("active");
    btns[1].classList.remove("active");
  } else {
    loginForm.classList.add("hidden");
    regForm.classList.remove("hidden");
    btns[0].classList.remove("active");
    btns[1].classList.add("active");
  }
}

function showAuthMessage(msg, isError = true) {
  const box = document.getElementById("auth-message");
  box.textContent = msg;
  box.className = isError ? "alert alert-error" : "alert alert-success";
  box.classList.remove("hidden");
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("reg-name").value.trim();
  const email = document.getElementById("reg-email").value.trim().toLowerCase();
  const password = document.getElementById("reg-password").value;

  if (!email.endsWith("@gmail.com")) {
    showAuthMessage("مهرباني وکړئ یوازې معتبر Gmail ادرس وکاروئ.");
    return;
  }

  if (users.some(u => u.email === email)) {
    showAuthMessage("دا Gmail مخکې ثبت شوی دی.");
    return;
  }

  users.push({
    id: Date.now(),
    name,
    email,
    password,
    role: "staff",
    active: false
  });
  saveData();
  document.getElementById("register-form").reset();
  showAuthMessage("ستاسو حساب ثبت شو! د مدیر له تایید او فعالولو وروسته ننوتلای شئ.", false);
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    showAuthMessage("Gmail یا پاسورډ ناسم دی.");
    return;
  }

  if (!user.active) {
    showAuthMessage("ستاسو حساب تر اوسه د مدیر له لوري نه دی فعال شوی.");
    return;
  }

  currentUser = user;
  sessionStorage.setItem("ti_current_user", JSON.stringify(user));
  showDashboard();
}

function logout() {
  currentUser = null;
  sessionStorage.removeItem("ti_current_user");
  document.getElementById("dashboard-container").classList.add("hidden");
  document.getElementById("auth-container").classList.remove("hidden");
}

function showDashboard() {
  document.getElementById("auth-container").classList.add("hidden");
  document.getElementById("dashboard-container").classList.remove("hidden");

  const roleText = currentUser.role === "admin" ? "مدیر (Admin)" : "کارکوونکی";
  document.getElementById("current-user-info").textContent = `${currentUser.name} (${roleText})`;

  if (currentUser.role === "admin") {
    document.getElementById("admin-panel").classList.remove("hidden");
    document.getElementById("next-seq-input").value = nextSeq;
    renderUsersTable();
  } else {
    document.getElementById("admin-panel").classList.add("hidden");
  }

  resetHawalaForm();
  renderHawalaTable();
  updateSummaries();
}

// Admin Controls
function updateSequenceNumber() {
  if (currentUser.role !== "admin") return;
  const val = parseInt(document.getElementById("next-seq-input").value);
  if (isNaN(val) || val < 1) {
    alert("مهرباني وکړئ سم نمبر ولیکئ.");
    return;
  }
  nextSeq = val;
  saveData();
  resetHawalaForm();
  alert(`د راتلونکې حوالې نمبر ${nextSeq} ته تنظیم شو.`);
}

function renderUsersTable() {
  const tbody = document.getElementById("users-table-body");
  tbody.innerHTML = "";
  users.forEach(user => {
    if (user.role === "admin") return;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.active ? '<span style="color:green;font-weight:bold;">فعال</span>' : '<span style="color:red;">غیرفعال</span>'}</td>
      <td>
        <button class="btn btn-sm ${user.active ? 'btn-warning' : 'btn-success'}" onclick="toggleUserStatus(${user.id})">
          ${user.active ? 'غیرفعالول' : 'تایید او فعالول'}
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function toggleUserStatus(userId) {
  const user = users.find(u => u.id === userId);
  if (user) {
    user.active = !user.active;
    saveData();
    renderUsersTable();
  }
}

// Hawala CRUD Operations
function resetHawalaForm() {
  document.getElementById("hawala-form").reset();
  document.getElementById("edit-id").value = "";
  document.getElementById("hawala-number").value = nextSeq;
  document.getElementById("display-seq-num").textContent = nextSeq;
  document.getElementById("form-title").innerHTML = `نوې حواله ثبتول (نمبر: <span id="display-seq-num">${nextSeq}</span>)`;
  document.getElementById("save-btn").textContent = "حواله ثبتول";
  document.getElementById("cancel-edit-btn").classList.add("hidden");
  document.getElementById("date-input").valueAsDate = new Date();
}

function saveHawala(e) {
  e.preventDefault();
  const editId = document.getElementById("edit-id").value;
  const number = parseInt(document.getElementById("hawala-number").value);
  const sender = document.getElementById("sender-name").value.trim();
  const receiver = document.getElementById("receiver-name").value.trim();
  const province = document.getElementById("province-select").value;
  const amount = parseFloat(document.getElementById("amount-input").value);
  const currency = document.getElementById("currency-select").value;
  const date = document.getElementById("date-input").value;
  const notes = document.getElementById("notes-input").value.trim();

  if (editId) {
    const index = hawalas.findIndex(h => h.id === parseInt(editId));
    if (index !== -1) {
      hawalas[index] = { ...hawalas[index], sender, receiver, province, amount, currency, date, notes };
    }
  } else {
    hawalas.unshift({
      id: Date.now(),
      number,
      sender,
      receiver,
      province,
      amount,
      currency,
      date,
      notes,
      createdBy: currentUser.name
    });
    nextSeq = number + 1;
    if (currentUser.role === "admin") {
      document.getElementById("next-seq-input").value = nextSeq;
    }
  }

  saveData();
  resetHawalaForm();
  renderHawalaTable();
  updateSummaries();
}

function editHawala(id) {
  const h = hawalas.find(item => item.id === id);
  if (!h) return;

  document.getElementById("edit-id").value = h.id;
  document.getElementById("hawala-number").value = h.number;
  document.getElementById("sender-name").value = h.sender;
  document.getElementById("receiver-name").value = h.receiver;
  document.getElementById("province-select").value = h.province;
  document.getElementById("amount-input").value = h.amount;
  document.getElementById("currency-select").value = h.currency;
  document.getElementById("date-input").value = h.date;
  document.getElementById("notes-input").value = h.notes;

  document.getElementById("form-title").textContent = `د حوالې سمون (نمبر: ${h.number})`;
  document.getElementById("save-btn").textContent = "بدلون خوندي کول";
  document.getElementById("cancel-edit-btn").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteHawala(id) {
  if (confirm("ایا ډاډه یاست چې دا حواله حذف کړئ؟")) {
    hawalas = hawalas.filter(h => h.id !== id);
    saveData();
    renderHawalaTable();
    updateSummaries();
  }
}

// Search & Filtering
function filterCurrency(currency, btn) {
  currentCurrencyFilter = currency;
  document.querySelectorAll(".c-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderHawalaTable();
}

function renderHawalaTable() {
  const query = document.getElementById("search-input").value.trim().toLowerCase();
  const tbody = document.getElementById("hawala-table-body");
  tbody.innerHTML = "";

  const filtered = hawalas.filter(h => {
    const matchesCurrency = currentCurrencyFilter === "ALL" || h.currency === currentCurrencyFilter;
    const matchesSearch =
      h.number.toString().includes(query) ||
      h.sender.toLowerCase().includes(query) ||
      h.receiver.toLowerCase().includes(query) ||
      h.province.toLowerCase().includes(query) ||
      (h.notes && h.notes.toLowerCase().includes(query));
    return matchesCurrency && matchesSearch;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '<tr><td colspan="9" style="text-align:center;color:#64748b;">هیڅ حواله ونه موندل شوه.</td></tr>';
    return;
  }

  filtered.forEach(h => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>#${h.number}</strong></td>
      <td>${h.sender}</td>
      <td>${h.receiver}</td>
      <td>${h.province}</td>
      <td><strong>${h.amount.toLocaleString()}</strong></td>
      <td>${h.currency}</td>
      <td>${h.date}</td>
      <td>${h.notes || "-"}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editHawala(${h.id})">سمون</button>
        <button class="btn btn-danger btn-sm" onclick="deleteHawala(${h.id})">حذف</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function updateSummaries() {
  const totals = { AFN: 0, USD: 0, EUR: 0 };
  const counts = { AFN: 0, USD: 0, EUR: 0 };

  hawalas.forEach(h => {
    if (totals[h.currency] !== undefined) {
      totals[h.currency] += h.amount;
      counts[h.currency] += 1;
    }
  });

  document.getElementById("total-afn").textContent = `${totals.AFN.toLocaleString()} AFN`;
  document.getElementById("count-afn").textContent = `${counts.AFN} حوالې`;

  document.getElementById("total-usd").textContent = `${totals.USD.toLocaleString()} USD`;
  document.getElementById("count-usd").textContent = `${counts.USD} حوالې`;

  document.getElementById("total-eur").textContent = `${totals.EUR.toLocaleString()} EUR`;
  document.getElementById("count-eur").textContent = `${counts.EUR} حوالې`;
}

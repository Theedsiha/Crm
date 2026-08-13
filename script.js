const STORAGE_KEY = 'brightpath-institute-crm';
const THEME_STORAGE_KEY = 'brightpath-theme-preference';
const SUPABASE_URL = 'https://cmjhtuatnemjjteulipi.supabase.co';
const SUPABASE_ANON_KEY = window.__SUPABASE_ANON_KEY__ || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNtamh0dWF0bmVtamp0ZXVsaXBpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM1NjY1MzEsImV4cCI6MjA5OTE0MjUzMX0.loq0u__KhGz5m5nc19YT7UM7s0Ez1Jrg5kw3PJuTpkY';
const demoCredentials = { email: 'admin@institute.com', password: 'demo123' };

const loginView = document.getElementById('loginView');
const appShell = document.getElementById('appShell');
const loginForm = document.getElementById('loginForm');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const themeToggle = document.getElementById('themeToggle');

let appData = loadData();
let supabaseClient = null;
let state = {
  currentPage: 'dashboard',
  editingStudentId: null,
  editingCourseId: null,
  editingTrainerId: null,
  editingBatchId: null,
  activeReport: 'student',
  attendanceBatchId: null,
  attendanceDate: null,
  studentSort: { key: 'name', direction: 'asc' },
  courseSort: { key: 'name', direction: 'asc' },
};

const pageMap = {
  dashboard: document.getElementById('dashboardPage'),
  students: document.getElementById('studentsPage'),
  courses: document.getElementById('coursesPage'),
  trainers: document.getElementById('trainersPage'),
  batches: document.getElementById('batchesPage'),
  fees: document.getElementById('feesPage'),
  attendance: document.getElementById('attendancePage'),
  reports: document.getElementById('reportsPage'),
  contact: document.getElementById('contactPage'),
  profile: document.getElementById('profilePage'),
  settings: document.getElementById('settingsPage')
};

function loadData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const parsed = JSON.parse(stored);
    return {
      auth: parsed.auth || { isLoggedIn: false },
      students: parsed.students || [],
      courses: parsed.courses || [],
      trainers: parsed.trainers || [],
      batches: parsed.batches || [],
      payments: parsed.payments || [],
      attendance: parsed.attendance || [],
    };
  }
  const initialData = createDefaultData();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
  return initialData;
}

function createDefaultData() {
  return {
    auth: { isLoggedIn: false },
    students: [
      { id: 'std1', name: 'Aarav Mehta', email: 'aarav@example.com', phone: '9876543210', course: 'Web Development', batch: 'Batch A', admissionDate: '2025-01-15' },
      { id: 'std2', name: 'Sneha Rao', email: 'sneha@example.com', phone: '9123456780', course: 'Data Science', batch: 'Batch B', admissionDate: '2025-01-18' },
      { id: 'std3', name: 'Rohan Sharma', email: 'rohan@example.com', phone: '9988776655', course: 'Digital Marketing', batch: 'Batch A', admissionDate: '2025-02-10' },
      { id: 'std4', name: 'Naina Verma', email: 'naina@example.com', phone: '9900112233', course: 'Python Programming', batch: 'Batch B', admissionDate: '2025-02-12' },
      { id: 'std5', name: 'Karthik Pillai', email: 'karthik@example.com', phone: '9765432100', course: 'Web Development', batch: 'Batch A', admissionDate: '2025-03-01' },
    ],
    courses: [
      { id: 'crs1', name: 'Web Development', duration: '12 Weeks', fee: 4999, description: 'Front-end to full-stack web development', status: 'Active' },
      { id: 'crs2', name: 'Data Science', duration: '10 Weeks', fee: 6999, description: 'Python, ML, and analytics', status: 'Active' },
      { id: 'crs3', name: 'Digital Marketing', duration: '8 Weeks', fee: 3499, description: 'SEO, paid marketing, and social media', status: 'Active' },
      { id: 'crs4', name: 'Python Programming', duration: '8 Weeks', fee: 3999, description: 'Core Python and scripting', status: 'Active' },
    ],
    trainers: [
      { id: 'trn1', name: 'Nisha Rao', email: 'nisha@example.com', phone: '9000000001', specialization: 'Frontend', assignedCourses: ['Web Development', 'Digital Marketing'], avatar: 'NR' },
      { id: 'trn2', name: 'Deepak Menon', email: 'deepak@example.com', phone: '9000000002', specialization: 'Data Science', assignedCourses: ['Data Science', 'Python Programming'], avatar: 'DM' },
      { id: 'trn3', name: 'Priya S', email: 'priya@example.com', phone: '9000000003', specialization: 'Marketing', assignedCourses: ['Digital Marketing'], avatar: 'PS' },
    ],
    batches: [
      { id: 'bat1', name: 'Batch A', course: 'Web Development', trainer: 'Nisha Rao', startDate: '2025-06-01', endDate: '2025-08-20', schedule: 'Mon/Wed/Fri 6:00 PM', maxCapacity: 25, studentIds: ['std1', 'std3', 'std5'] },
      { id: 'bat2', name: 'Batch B', course: 'Data Science', trainer: 'Deepak Menon', startDate: '2025-06-15', endDate: '2025-08-30', schedule: 'Tue/Thu/Sat 7:00 PM', maxCapacity: 20, studentIds: ['std2', 'std4'] },
    ],
    payments: [
      { id: 'pay1', studentId: 'std1', amountPaid: 4000, totalFee: 4999, paymentDate: '2025-01-20', paymentMethod: 'Card', receiptNumber: 'RCP1001' },
      { id: 'pay2', studentId: 'std2', amountPaid: 6999, totalFee: 6999, paymentDate: '2025-01-25', paymentMethod: 'UPI', receiptNumber: 'RCP1002' },
      { id: 'pay3', studentId: 'std3', amountPaid: 1500, totalFee: 3499, paymentDate: '2025-02-12', paymentMethod: 'Cash', receiptNumber: 'RCP1003' },
      { id: 'pay4', studentId: 'std4', amountPaid: 0, totalFee: 3999, paymentDate: '', paymentMethod: 'Pending', receiptNumber: 'RCP1004' },
    ],
    attendance: [
      { id: 'att1', batchId: 'bat1', studentId: 'std1', date: '2026-06-26', status: 'Present' },
      { id: 'att2', batchId: 'bat1', studentId: 'std3', date: '2026-06-26', status: 'Absent' },
      { id: 'att3', batchId: 'bat1', studentId: 'std5', date: '2026-06-26', status: 'Present' },
      { id: 'att4', batchId: 'bat1', studentId: 'std1', date: '2026-06-27', status: 'Present' },
      { id: 'att5', batchId: 'bat1', studentId: 'std3', date: '2026-06-27', status: 'Present' },
      { id: 'att6', batchId: 'bat1', studentId: 'std5', date: '2026-06-27', status: 'Absent' },
      { id: 'att7', batchId: 'bat1', studentId: 'std1', date: '2026-06-28', status: 'Present' },
      { id: 'att8', batchId: 'bat1', studentId: 'std3', date: '2026-06-28', status: 'Present' },
      { id: 'att9', batchId: 'bat1', studentId: 'std5', date: '2026-06-28', status: 'Present' },
      { id: 'att10', batchId:'bat1', studentId: 'std1', date: '2026-06-29', status: 'Absent' },
      { id: 'att11', batchId:'bat1', studentId: 'std3', date: '2026-06-29', status: 'Present' },
      { id: 'att12', batchId:'bat1', studentId: 'std5', date: '2026-06-29', status: 'Present' },
    ],
  };
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  void syncToSupabase();
}

async function initializeSupabase() {
  if (!SUPABASE_URL || SUPABASE_ANON_KEY.includes('PASTE_YOUR') || typeof window.supabase === 'undefined') {
    return;
  }

  try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { data, error } = await supabaseClient.from('crm_data').select('key,value');
    if (error) throw error;

    const remoteData = {};
    data.forEach((row) => {
      remoteData[row.key] = row.value;
    });

    if (Object.keys(remoteData).length) {
      appData = {
        ...createDefaultData(),
        auth: appData.auth,
        students: remoteData.students || [],
        courses: remoteData.courses || [],
        trainers: remoteData.trainers || [],
        batches: remoteData.batches || [],
        payments: remoteData.payments || [],
        attendance: remoteData.attendance || [],
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    }
  } catch (error) {
    console.warn('Supabase unavailable, using local storage.', error);
    supabaseClient = null;
  }
}

async function syncToSupabase() {
  if (!supabaseClient) return;

  try {
    const rows = [
      { key: 'students', value: appData.students },
      { key: 'courses', value: appData.courses },
      { key: 'trainers', value: appData.trainers },
      { key: 'batches', value: appData.batches },
      { key: 'payments', value: appData.payments },
      { key: 'attendance', value: appData.attendance },
      { key: 'auth', value: appData.auth },
    ];

    const { error } = await supabaseClient.from('crm_data').upsert(rows, { onConflict: 'key' });
    if (error) throw error;
  } catch (error) {
    console.warn('Unable to sync to Supabase.', error);
  }
}

function showToast(message) {
  const toastEl = document.getElementById('toast') || createToastElement();
  toastEl.textContent = message;
  toastEl.classList.add('show');
  
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toastEl.classList.remove('show');
  }, 2200);
}

function createToastElement() {
  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.className = 'toast';
  document.body.appendChild(toast);
  return toast;
}

function toggleSidebar(forceClose = false) {
  if (window.innerWidth <= 768) {
    const shouldOpen = forceClose ? false : !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', shouldOpen);
    sidebarOverlay.classList.toggle('open', shouldOpen);
  }
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
  setTheme(savedTheme);
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(THEME_STORAGE_KEY, theme);
  updateThemeIcon(theme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
  showToast(`${newTheme === 'dark' ? '🌙 Dark' : '☀️ Light'} mode enabled`);
}

function updateThemeIcon(theme) {
  if (!themeToggle) return;
  const icon = themeToggle.querySelector('i');
  if (icon) {
    icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
}

function showPage(page) {
  state.currentPage = page;
  
  Object.entries(pageMap).forEach(([key, section]) => {
    section.classList.toggle('active', key === page);
  });
  
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.classList.toggle('active', link.dataset.page === page);
  });
  
  toggleSidebar(true);
  
  setTimeout(() => {
    if (page === 'dashboard') renderDashboard();
    if (page === 'students') renderStudents();
    if (page === 'courses') renderCourses();
    if (page === 'trainers') renderTrainers();
    if (page === 'batches') renderBatches();
    if (page === 'fees') renderFees();
    if (page === 'attendance') renderAttendance();
    if (page === 'reports') renderReports();
    if (page === 'contact') renderContact();
  }, 50);
}

async function init() {
  initializeTheme();
  bindEvents();
  await initializeSupabase();
  populateSelects();
  if (appData.auth.isLoggedIn) {
    showAppShell();
    showPage('dashboard');
  } else {
    showLogin();
  }
}

function bindEvents() {
  document.getElementById("myProfileBtn").addEventListener("click", function(e){
      e.preventDefault();
      showPage("profile");
  });

  document.getElementById("settingsBtn").addEventListener("click", function(e){
      e.preventDefault();
      showPage("settings");
  });

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // Unified global search
  const globalSearch = document.getElementById("globalSearch");
  if (globalSearch) {
    globalSearch.addEventListener("keyup", function () {
      const value = this.value.trim().toLowerCase();
      const pageMap = {
        "dashboard": "dashboard",
        "student": "students",
        "students": "students",
        "course": "courses",
        "courses": "courses",
        "trainer": "trainers",
        "trainers": "trainers",
        "batch": "batches",
        "batches": "batches",
        "fee": "fees",
        "fees": "fees",
        "attendance": "attendance",
        "report": "reports",
        "reports": "reports",
        "contact": "contact",
        "profile": "profile",
        "settings": "settings"
      };
      if (pageMap[value]) {
        showPage(pageMap[value]);
      }
    });
  }

  loginForm.addEventListener('submit', handleLoginSubmit);

  document.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('blur', () => validateFormByContext(field));
  });

  mobileMenuBtn.addEventListener('click', () => toggleSidebar());
  sidebarOverlay.addEventListener('click', () => toggleSidebar(true));

  // Profile Button Event Listener
  const profileBtn = document.getElementById('profileButton');
  const profileDD = document.getElementById('profileDropdown');
  if (profileBtn && profileDD) {
    profileBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      profileDD.classList.toggle('show');
    });
  }

  // Notification Bell Event Listener
  const bell = document.getElementById("notificationBell");
  const notificationDD = document.getElementById("notificationDropdown");
  if (bell && notificationDD) {
    bell.addEventListener("click", function(e) {
      e.stopPropagation();
      notificationDD.classList.toggle("show");
    });
  }
  
  // Close dropdowns when clicking outside
  document.addEventListener('click', (event) => {
    if (profileDD && !event.target.closest('.profile-menu')) {
      profileDD.classList.remove('show');
    }
    if (notificationDD && !event.target.closest('#notificationBell') && !event.target.closest('#notificationDropdown')) {
      notificationDD.classList.remove('show');
    }
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showPage(link.dataset.page);
    });
  });

  document.querySelector('[data-action="logout"]').addEventListener('click', (event) => {
    event.preventDefault();
    appData.auth.isLoggedIn = false;
    saveData();
    showLogin();
  });

  document.getElementById('refreshBtn').addEventListener('click', renderDashboard);

  document.getElementById('openStudentModal').addEventListener('click', () => openModal('studentModal'));
  document.getElementById('studentForm').addEventListener('submit', handleStudentSubmit);
  document.getElementById('studentSearch').addEventListener('input', renderStudents);
  document.querySelectorAll('#studentsPage th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => sortStudents(th.dataset.sort));
  });

  document.getElementById('openCourseModal').addEventListener('click', () => openModal('courseModal'));
  document.getElementById('courseForm').addEventListener('submit', handleCourseSubmit);
  document.getElementById('courseSearch').addEventListener('input', renderCourses);
  document.querySelectorAll('#coursesPage th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => sortCourses(th.dataset.sort));
  });

  document.getElementById('openTrainerModal').addEventListener('click', () => openModal('trainerModal'));
  document.getElementById('trainerForm').addEventListener('submit', handleTrainerSubmit);

  document.getElementById('openBatchModal').addEventListener('click', () => openModal('batchModal'));
  document.getElementById('batchForm').addEventListener('submit', handleBatchSubmit);
  document.getElementById('allocationForm').addEventListener('submit', handleAllocationSubmit);

  document.getElementById('openFeeModal').addEventListener('click', () => openModal('feeModal'));
  document.getElementById('feeForm').addEventListener('submit', handleFeeSubmit);

  document.getElementById('attendanceBatch').addEventListener('change', renderAttendanceRoster);
  document.getElementById('attendanceDate').addEventListener('change', renderAttendanceRoster);
  document.getElementById('reportStudentFilter').addEventListener('change', renderAttendanceReport);
  document.getElementById('reportBatchFilter').addEventListener('change', renderAttendanceReport);

  document.querySelectorAll('.report-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.activeReport = tab.dataset.report;
      document.querySelectorAll('.report-tab').forEach((t) => t.classList.toggle('active', t === tab));
      renderReports();
    });
  });

  document.getElementById('printReportBtn').addEventListener('click', () => window.print());
  document.getElementById('contactForm').addEventListener('submit', handleContactSubmit);

  document.querySelectorAll('.close-modal').forEach((button) => {
    button.addEventListener('click', () => closeModal(button.dataset.modal));
  });
  document.querySelectorAll('.modal').forEach((modal) => {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal(modal.id);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach((modal) => closeModal(modal.id));
    }
  });

  document.addEventListener('click', (event) => {
    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;
    const { action, id } = actionButton.dataset;
    if (action === 'edit-student') openStudentModal(id);
    if (action === 'delete-student') deleteStudent(id);
    if (action === 'edit-course') openCourseModal(id);
    if (action === 'delete-course') deleteCourse(id);
    if (action === 'edit-trainer') openTrainerModal(id);
    if (action === 'delete-trainer') deleteTrainer(id);
    if (action === 'edit-batch') openBatchModal(id);
    if (action === 'delete-batch') deleteBatch(id);
  });
}

function showLogin() {
  loginView.classList.remove('hidden');
  appShell.classList.add('hidden');
  document.body.classList.remove('logged-in');
  if (loginForm) {
    loginForm.reset();
  }
}

function showAppShell() {
  loginView.classList.add('hidden');
  appShell.classList.remove('hidden');
  document.body.classList.add('logged-in');
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  const content = modal.querySelector('.modal-content');
  if (content) {
    content.style.animation = 'none';
    setTimeout(() => {
      content.style.animation = '';
    }, 10);
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto';
  }
  clearFormStatus(modalId.replace('Modal', 'FormStatus'));
}

function clearFormStatus(statusId) {
  const statusEl = document.getElementById(statusId);
  if (statusEl) {
    statusEl.textContent = '';
    statusEl.className = 'form-status';
  }
}

function validateFormByContext(field) {
  const form = field.closest('form');
  if (!form) return true;
  if (form.id === 'loginForm') return validateLoginForm();
  if (form.id === 'studentForm') return validateStudentForm();
  if (form.id === 'courseForm') return validateCourseForm();
  if (form.id === 'trainerForm') return validateTrainerForm();
  if (form.id === 'batchForm') return validateBatchForm();
  if (form.id === 'feeForm') return validateFeeForm();
  if (form.id === 'contactForm') return validateContactForm();
  return true;
}

function validateLoginForm() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  let valid = true;
  emailError.textContent = '';
  passwordError.textContent = '';

  if (!email) {
    emailError.textContent = 'Email is required';
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailError.textContent = 'Enter a valid email';
    valid = false;
  }

  if (!password) {
    passwordError.textContent = 'Password is required';
    valid = false;
  }
  return valid;
}

function handleLoginSubmit(event) {
  if (event) event.preventDefault();
  if (!validateLoginForm()) return;
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value.trim();
  if (email === demoCredentials.email && password === demoCredentials.password) {
    appData.auth.isLoggedIn = true;
    saveData();
    showAppShell();
    showPage('dashboard');
    if (loginForm) {
      loginForm.reset();
    }
  } else {
    const passwordError = document.getElementById('passwordError');
    if (passwordError) {
      passwordError.textContent = 'Invalid credentials';
    }
  }
}

function populateSelects() {
  setOptions('studentCourse', appData.courses.map((course) => course.name));
  setOptions('batchCourse', appData.courses.map((course) => course.name));
  setOptions('batchTrainer', appData.trainers.map((trainer) => trainer.name));
  setOptions('feeStudent', appData.students.map((student) => student.name));
  setOptions('allocationStudent', appData.students.map((student) => student.name));
  setOptions('allocationBatch', appData.batches.map((batch) => batch.name));
  setOptions('attendanceBatch', appData.batches.map((batch) => batch.name));
  setOptions('reportBatchFilter', ['All', ...appData.batches.map((batch) => batch.name)]);
  setOptions('reportStudentFilter', ['All', ...appData.students.map((student) => student.name)]);
  setSelectValue('attendanceBatch', appData.batches[0]?.name || '');
  setSelectValue('reportBatchFilter', 'All');
  setSelectValue('reportStudentFilter', 'All');
  document.getElementById('attendanceDate').value = getToday();
}

function setOptions(selectId, values) {
  const select = document.getElementById(selectId);
  if (!select) return;
  select.innerHTML = '';
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function setSelectValue(selectId, value) {
  const select = document.getElementById(selectId);
  if (!select) return;
  select.value = value;
}

function getToday() {
  return new Date().toISOString().split('T')[0];
}

function renderDashboard() {
  renderStats();
  renderActivityFeed();
  drawRevenueChart();
  drawEnrollmentChart();
}

function renderStats() {
  const statsGrid = document.getElementById('statsGrid');
  const totalStudents = appData.students.length;
  const totalCourses = appData.courses.length;
  const totalTrainers = appData.trainers.length;
  const totalRevenue = appData.payments.reduce((sum, payment) => sum + payment.amountPaid, 0);
  statsGrid.innerHTML = `
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-users"></i></div>
      <h3>${totalStudents}</h3>
      <p>Total Students</p>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-book-open"></i></div>
      <h3>${totalCourses}</h3>
      <p>Total Courses</p>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-chalkboard-user"></i></div>
      <h3>${totalTrainers}</h3>
      <p>Total Trainers</p>
    </div>
    <div class="stat-card">
      <div class="stat-icon"><i class="fa-solid fa-wallet"></i></div>
      <h3>₹${totalRevenue.toLocaleString()}</h3>
      <p>Total Revenue</p>
    </div>
  `;
}

function renderActivityFeed() {
  const list = document.getElementById('activityList');
  const activities = [
    'New student enrolled in Web Development',
    'Payment recorded for Rohan Sharma',
    'Batch A attendance updated',
    'Course fee updated for Data Science',
  ];
  list.innerHTML = activities.map((item) => `<li>${item}</li>`).join('');
}

function drawRevenueChart() {
  const canvas = document.getElementById('revenueChart');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const revenue = [120000, 158000, 142000, 190000, 210000, 228000];
  const maxValue = Math.max(...revenue);
  const chartHeight = 180;
  const chartWidth = 440;
  const leftPadding = 40;
  const topPadding = 20;
  const barWidth = 48;
  const gap = 28;
  ctx.strokeStyle = '#dfe7f1';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i += 1) {
    const y = topPadding + (chartHeight / 4) * i;
    ctx.beginPath();
    ctx.moveTo(leftPadding, y);
    ctx.lineTo(leftPadding + chartWidth, y);
    ctx.stroke();
  }
  revenue.forEach((value, index) => {
    const barHeight = (value / maxValue) * chartHeight;
    const x = leftPadding + index * (barWidth + gap);
    const y = topPadding + chartHeight - barHeight;
    ctx.fillStyle = index % 2 ? '#4ba3ff' : '#1a73e8';
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.fillStyle = '#183153';
    ctx.font = '12px Inter';
    ctx.fillText(months[index], x, topPadding + chartHeight + 18);
  });
}

function drawEnrollmentChart() {
  const canvas = document.getElementById('enrollmentChart');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const data = [
    { label: 'Web Development', value: 36 },
    { label: 'Data Science', value: 24 },
    { label: 'Digital Marketing', value: 20 },
    { label: 'Python', value: 20 },
  ];
  const total = data.reduce((sum, entry) => sum + entry.value, 0);
  let startAngle = -0.5 * Math.PI;
  const colors = [
    '#1E3A5F',
    '#2F5D8A',
    '#4F46E5',
    '#93C5FD'
  ];
  const centerX = 160;
  const centerY = 120;
  const radius = 80;
  data.forEach((entry, index) => {
    const slice = (entry.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + slice);
    ctx.closePath();
    ctx.fillStyle = colors[index];
    ctx.fill();
    startAngle += slice;
  });
  ctx.beginPath();
  ctx.arc(centerX, centerY, 40, 0, Math.PI * 2);
  ctx.fillStyle = 'white';
  ctx.fill();
  ctx.fillStyle = '#183153';
  ctx.font = '14px Inter';
  ctx.textAlign = 'center';
  ctx.fillText('Enrollments', centerX, centerY);
}

function renderStudents() {
  const body = document.getElementById('studentsTableBody');
  const query = document.getElementById('studentSearch').value.trim().toLowerCase();
  const filtered = appData.students.filter((student) => {
    return [student.name, student.email, student.course, student.batch].some((value) => value.toLowerCase().includes(query));
  });
  const sorted = sortCollection(filtered, state.studentSort.key, state.studentSort.direction);
  body.innerHTML = sorted.length ? sorted.map((student) => `
    <tr>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.course}</td>
      <td>${student.batch}</td>
      <td>${student.admissionDate}</td>
      <td>
        <div class="action-buttons">
          <button class="action-btn edit" data-action="edit-student" data-id="${student.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="action-btn delete" data-action="delete-student" data-id="${student.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="6">No students found.</td></tr>';
}

function sortStudents(key) {
  if (state.studentSort.key === key) {
    state.studentSort.direction = state.studentSort.direction === 'asc' ? 'desc' : 'asc';
  } else {
    state.studentSort.key = key;
    state.studentSort.direction = 'asc';
  }
  renderStudents();
}

function validateStudentForm() {
  const errors = {};
  const name = document.getElementById('studentName').value.trim();
  const email = document.getElementById('studentEmail').value.trim();
  const phone = document.getElementById('studentPhone').value.trim();
  const course = document.getElementById('studentCourse').value;
  const batch = document.getElementById('studentBatch').value.trim();
  const admissionDate = document.getElementById('studentAdmissionDate').value;
  if (!name) errors.studentName = 'Name is required';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.studentEmail = 'Enter a valid email';
  if (!phone || phone.length < 10) errors.studentPhone = 'Phone must be at least 10 digits';
  if (!course) errors.studentCourse = 'Select a course';
  if (!batch) errors.studentBatch = 'Batch is required';
  if (!admissionDate) errors.studentAdmissionDate = 'Admission date is required';
  showFieldErrors(errors);
  return Object.keys(errors).length === 0;
}

function showFieldErrors(errors) {
  Object.entries(errors).forEach(([field, message]) => {
    const errorElement = document.getElementById(`${field}Error`);
    if (errorElement) errorElement.textContent = message;
  });
  document.querySelectorAll('.field-group .field-error').forEach((errorElement) => {
    const field = errorElement.id.replace('Error', '');
    if (!errors[field]) errorElement.textContent = '';
  });
}

function handleStudentSubmit(event) {
  event.preventDefault();
  if (!validateStudentForm()) return;
  const student = {
    id: state.editingStudentId || `std${Date.now()}`,
    name: document.getElementById('studentName').value.trim(),
    email: document.getElementById('studentEmail').value.trim(),
    phone: document.getElementById('studentPhone').value.trim(),
    course: document.getElementById('studentCourse').value,
    batch: document.getElementById('studentBatch').value.trim(),
    admissionDate: document.getElementById('studentAdmissionDate').value,
  };
  if (state.editingStudentId) {
    appData.students = appData.students.map((item) => (item.id === state.editingStudentId ? student : item));
  } else {
    appData.students.push(student);
  }
  saveData();
  closeModal('studentModal');
  document.getElementById('studentForm').reset();
  state.editingStudentId = null;
  renderStudents();
  populateSelects();
  showToast('Student saved successfully');
}

function openStudentModal(studentId) {
  state.editingStudentId = studentId || null;
  const form = document.getElementById('studentForm');
  form.reset();
  if (studentId) {
    const student = appData.students.find((item) => item.id === studentId);
    if (student) {
      document.getElementById('studentName').value = student.name;
      document.getElementById('studentEmail').value = student.email;
      document.getElementById('studentPhone').value = student.phone;
      document.getElementById('studentCourse').value = student.course;
      document.getElementById('studentBatch').value = student.batch;
      document.getElementById('studentAdmissionDate').value = student.admissionDate;
      document.getElementById('studentModalTitle').textContent = 'Edit Student';
    }
  } else {
    document.getElementById('studentModalTitle').textContent = 'Add Student';
  }
  openModal('studentModal');
}

function deleteStudent(studentId) {
  if (!window.confirm('Delete this student?')) return;
  appData.students = appData.students.filter((student) => student.id !== studentId);
  appData.payments = appData.payments.filter((payment) => payment.studentId !== studentId);
  appData.attendance = appData.attendance.filter((record) => record.studentId !== studentId);
  saveData();
  renderStudents();
  populateSelects();
  showToast('Student deleted');
}

function renderCourses() {
  const body = document.getElementById('coursesTableBody');
  const query = document.getElementById('courseSearch').value.trim().toLowerCase();
  const filtered = appData.courses.filter((course) => [course.name, course.duration, course.description].some((value) => value.toLowerCase().includes(query)));
  const sorted = sortCollection(filtered, state.courseSort.key, state.courseSort.direction);
  body.innerHTML = sorted.length ? sorted.map((course) => `
    <tr>
      <td>${course.name}</td>
      <td>${course.duration}</td>
      <td>₹${course.fee.toLocaleString()}</td>
      <td><span class="badge ${course.status === 'Active' ? 'active' : ''}">${course.status}</span></td>
      <td>
        <div class="action-buttons">
          <button class="action-btn edit" data-action="edit-course" data-id="${course.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="action-btn delete" data-action="delete-course" data-id="${course.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('') : '<tr><td colspan="5">No courses found.</td></tr>';
}

function sortCourses(key) {
  if (state.courseSort.key === key) {
    state.courseSort.direction = state.courseSort.direction === 'asc' ? 'desc' : 'asc';
  } else {
    state.courseSort.key = key;
    state.courseSort.direction = 'asc';
  }
  renderCourses();
}

function validateCourseForm() {
  const errors = {};
  const name = document.getElementById('courseName').value.trim();
  const duration = document.getElementById('courseDuration').value.trim();
  const fee = document.getElementById('courseFee').value.trim();
  const description = document.getElementById('courseDescription').value.trim();
  if (!name) errors.courseName = 'Course name is required';
  if (!duration) errors.courseDuration = 'Duration is required';
  if (!fee || Number(fee) <= 0) errors.courseFee = 'Fee must be greater than 0';
  if (!description) errors.courseDescription = 'Description is required';
  showFieldErrors(errors);
  return Object.keys(errors).length === 0;
}

function handleCourseSubmit(event) {
  event.preventDefault();
  if (!validateCourseForm()) return;
  const course = {
    id: state.editingCourseId || `crs${Date.now()}`,
    name: document.getElementById('courseName').value.trim(),
    duration: document.getElementById('courseDuration').value.trim(),
    fee: Number(document.getElementById('courseFee').value),
    description: document.getElementById('courseDescription').value.trim(),
    status: document.getElementById('courseStatus').value,
  };
  if (state.editingCourseId) {
    appData.courses = appData.courses.map((item) => (item.id === state.editingCourseId ? course : item));
  } else {
    appData.courses.push(course);
  }
  saveData();
  closeModal('courseModal');
  document.getElementById('courseForm').reset();
  state.editingCourseId = null;
  renderCourses();
  populateSelects();
  showToast('Course saved successfully');
}

function openCourseModal(courseId) {
  state.editingCourseId = courseId || null;
  const form = document.getElementById('courseForm');
  form.reset();
  if (courseId) {
    const course = appData.courses.find((item) => item.id === courseId);
    if (course) {
      document.getElementById('courseName').value = course.name;
      document.getElementById('courseDuration').value = course.duration;
      document.getElementById('courseFee').value = course.fee;
      document.getElementById('courseDescription').value = course.description;
      document.getElementById('courseStatus').value = course.status;
      document.getElementById('courseModalTitle').textContent = 'Edit Course';
    }
  } else {
    document.getElementById('courseModalTitle').textContent = 'Add Course';
  }
  openModal('courseModal');
}

function deleteCourse(courseId) {
  if (!window.confirm('Delete this course?')) return;
  appData.courses = appData.courses.filter((course) => course.id !== courseId);
  saveData();
  renderCourses();
  populateSelects();
  showToast('Course deleted');
}

function renderTrainers() {
  const grid = document.getElementById('trainersGrid');
  grid.innerHTML = appData.trainers.map((trainer) => `
    <div class="trainer-card">
      <div class="trainer-head">
        <div class="trainer-avatar">${trainer.avatar}</div>
        <div class="action-buttons">
          <button class="action-btn edit" data-action="edit-trainer" data-id="${trainer.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="action-btn delete" data-action="delete-trainer" data-id="${trainer.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
      <h3>${trainer.name}</h3>
      <p>${trainer.specialization}</p>
      <p><i class="fa-solid fa-envelope"></i> ${trainer.email}</p>
      <p><i class="fa-solid fa-phone"></i> ${trainer.phone}</p>
      <span class="badge active">Available</span>
      <div class="course-tags">
        ${trainer.assignedCourses.map((course) => `<span class="tag">${course}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function validateTrainerForm() {
  const errors = {};
  const name = document.getElementById('trainerName').value.trim();
  const email = document.getElementById('trainerEmail').value.trim();
  const phone = document.getElementById('trainerPhone').value.trim();
  const specialization = document.getElementById('trainerSpecialization').value.trim();
  const assignedCourses = document.getElementById('trainerCourses').value.trim();
  if (!name) errors.trainerName = 'Name is required';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.trainerEmail = 'Enter a valid email';
  if (!phone || phone.length < 10) errors.trainerPhone = 'Phone must be at least 10 digits';
  if (!specialization) errors.trainerSpecialization = 'Specialization is required';
  if (!assignedCourses) errors.trainerCourses = 'Assigned courses are required';
  showFieldErrors(errors);
  return Object.keys(errors).length === 0;
}

function handleTrainerSubmit(event) {
  event.preventDefault();
  if (!validateTrainerForm()) return;
  const trainer = {
    id: state.editingTrainerId || `trn${Date.now()}`,
    name: document.getElementById('trainerName').value.trim(),
    email: document.getElementById('trainerEmail').value.trim(),
    phone: document.getElementById('trainerPhone').value.trim(),
    specialization: document.getElementById('trainerSpecialization').value.trim(),
    assignedCourses: document.getElementById('trainerCourses').value.split(',').map((course) => course.trim()).filter(Boolean),
    avatar: getInitials(document.getElementById('trainerName').value.trim()),
  };
  if (state.editingTrainerId) {
    appData.trainers = appData.trainers.map((item) => (item.id === state.editingTrainerId ? trainer : item));
  } else {
    appData.trainers.push(trainer);
  }
  saveData();
  closeModal('trainerModal');
  document.getElementById('trainerForm').reset();
  state.editingTrainerId = null;
  renderTrainers();
  populateSelects();
  showToast('Trainer saved successfully');
}

function openTrainerModal(trainerId) {
  state.editingTrainerId = trainerId || null;
  const form = document.getElementById('trainerForm');
  form.reset();
  if (trainerId) {
    const trainer = appData.trainers.find((item) => item.id === trainerId);
    if (trainer) {
      document.getElementById('trainerName').value = trainer.name;
      document.getElementById('trainerEmail').value = trainer.email;
      document.getElementById('trainerPhone').value = trainer.phone;
      document.getElementById('trainerSpecialization').value = trainer.specialization;
      document.getElementById('trainerCourses').value = trainer.assignedCourses.join(', ');
      document.getElementById('trainerModalTitle').textContent = 'Edit Trainer';
    }
  } else {
    document.getElementById('trainerModalTitle').textContent = 'Add Trainer';
  }
  openModal('trainerModal');
}

function deleteTrainer(trainerId) {
  if (!window.confirm('Delete this trainer?')) return;
  appData.trainers = appData.trainers.filter((trainer) => trainer.id !== trainerId);
  saveData();
  renderTrainers();
  populateSelects();
  showToast('Trainer deleted');
}

function renderBatches() {
  const body = document.getElementById('batchesTableBody');
  body.innerHTML = appData.batches.map((batch) => `
    <tr>
      <td>${batch.name}</td>
      <td>${batch.course}</td>
      <td>${batch.trainer}</td>
      <td>${batch.schedule}</td>
      <td>${batch.studentIds.length}/${batch.maxCapacity}</td>
      <td>
        <div class="action-buttons">
          <button class="action-btn edit" data-action="edit-batch" data-id="${batch.id}"><i class="fa-solid fa-pen"></i></button>
          <button class="action-btn delete" data-action="delete-batch" data-id="${batch.id}"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function validateBatchForm() {
  const errors = {};
  const name = document.getElementById('batchName').value.trim();
  const course = document.getElementById('batchCourse').value;
  const trainer = document.getElementById('batchTrainer').value;
  const startDate = document.getElementById('batchStartDate').value;
  const endDate = document.getElementById('batchEndDate').value;
  const schedule = document.getElementById('batchSchedule').value.trim();
  const capacity = document.getElementById('batchCapacity').value;
  if (!name) errors.batchName = 'Batch name is required';
  if (!course) errors.batchCourse = 'Select a course';
  if (!trainer) errors.batchTrainer = 'Select a trainer';
  if (!startDate) errors.batchStartDate = 'Start date is required';
  if (!endDate) errors.batchEndDate = 'End date is required';
  if (startDate && endDate && startDate > endDate) errors.batchEndDate = 'End date must be later';
  if (!schedule) errors.batchSchedule = 'Schedule is required';
  if (!capacity || Number(capacity) <= 0) errors.batchCapacity = 'Capacity must be greater than 0';
  showFieldErrors(errors);
  return Object.keys(errors).length === 0;
}

function handleBatchSubmit(event) {
  event.preventDefault();
  if (!validateBatchForm()) return;
  const batch = {
    id: state.editingBatchId || `bat${Date.now()}`,
    name: document.getElementById('batchName').value.trim(),
    course: document.getElementById('batchCourse').value,
    trainer: document.getElementById('batchTrainer').value,
    startDate: document.getElementById('batchStartDate').value,
    endDate: document.getElementById('batchEndDate').value,
    schedule: document.getElementById('batchSchedule').value.trim(),
    maxCapacity: Number(document.getElementById('batchCapacity').value),
    studentIds: state.editingBatchId ? appData.batches.find((item) => item.id === state.editingBatchId)?.studentIds || [] : [],
  };
  if (state.editingBatchId) {
    appData.batches = appData.batches.map((item) => (item.id === state.editingBatchId ? batch : item));
  } else {
    appData.batches.push(batch);
  }
  saveData();
  closeModal('batchModal');
  document.getElementById('batchForm').reset();
  state.editingBatchId = null;
  renderBatches();
  populateSelects();
  showToast('Batch saved successfully');
}

function openBatchModal(batchId) {
  state.editingBatchId = batchId || null;
  const form = document.getElementById('batchForm');
  form.reset();
  if (batchId) {
    const batch = appData.batches.find((item) => item.id === batchId);
    if (batch) {
      document.getElementById('batchName').value = batch.name;
      document.getElementById('batchCourse').value = batch.course;
      document.getElementById('batchTrainer').value = batch.trainer;
      document.getElementById('batchStartDate').value = batch.startDate;
      document.getElementById('batchEndDate').value = batch.endDate;
      document.getElementById('batchSchedule').value = batch.schedule;
      document.getElementById('batchCapacity').value = batch.maxCapacity;
      document.getElementById('batchModalTitle').textContent = 'Edit Batch';
    }
  } else {
    document.getElementById('batchModalTitle').textContent = 'Create Batch';
  }
  openModal('batchModal');
}

function deleteBatch(batchId) {
  if (!window.confirm('Delete this batch?')) return;
  appData.batches = appData.batches.filter((batch) => batch.id !== batchId);
  saveData();
  renderBatches();
  populateSelects();
  showToast('Batch deleted');
}

function handleAllocationSubmit(event) {
  event.preventDefault();
  const studentName = document.getElementById('allocationStudent').value;
  const batchName = document.getElementById('allocationBatch').value;
  const student = appData.students.find((item) => item.name === studentName);
  const batch = appData.batches.find((item) => item.name === batchName);
  if (!student || !batch) return;
  if (!batch.studentIds.includes(student.id)) {
    batch.studentIds.push(student.id);
    saveData();
    renderBatches();
    renderAttendance();
    showToast('Student allocated');
  }
}

function renderFees() {
  const paymentsBody = document.getElementById('paymentsTableBody');
  const pendingList = document.getElementById('pendingFeesList');
  paymentsBody.innerHTML = appData.payments.map((payment) => {
    const student = appData.students.find((item) => item.id === payment.studentId);
    const status = getPaymentStatus(payment);
    return `
      <tr>
        <td>${student ? student.name : 'Unknown'}</td>
        <td>₹${payment.amountPaid.toLocaleString()}</td>
        <td>${payment.paymentDate || '-'}</td>
        <td>${payment.paymentMethod}</td>
        <td><span class="badge ${status === 'Paid' ? 'active' : ''}">${status}</span></td>
      </tr>
    `;
  }).join('');

  pendingList.innerHTML = appData.students.map((student) => {
    const payment = appData.payments.find((item) => item.studentId === student.id);
    const currentAmount = payment?.amountPaid || 0;
    const totalFee = payment?.totalFee || 0;
    const balance = Math.max(totalFee - currentAmount, 0);
    if (balance <= 0) return '';
    return `
      <div class="pending-item">
        <div>
          <strong>${student.name}</strong>
          <div>${student.course}</div>
        </div>
        <div>₹${balance.toLocaleString()}</div>
      </div>
    `;
  }).join('');
}

function validateFeeForm() {
  const errors = {};
  const student = document.getElementById('feeStudent').value;
  const amount = document.getElementById('feeAmount').value.trim();
  const date = document.getElementById('feeDate').value;
  const receipt = document.getElementById('feeReceipt').value.trim();
  if (!student) errors.feeStudent = 'Select a student';
  if (!amount || Number(amount) <= 0) errors.feeAmount = 'Enter a valid amount';
  if (!date) errors.feeDate = 'Date is required';
  if (!receipt) errors.feeReceipt = 'Receipt number is required';
  showFieldErrors(errors);
  return Object.keys(errors).length === 0;
}

function handleFeeSubmit(event) {
  event.preventDefault();
  if (!validateFeeForm()) return;
  const selectedStudent = appData.students.find((student) => student.name === document.getElementById('feeStudent').value);
  const payment = {
    id: `pay${Date.now()}`,
    studentId: selectedStudent?.id || '',
    amountPaid: Number(document.getElementById('feeAmount').value),
    totalFee: selectedStudent ? getCourseFee(selectedStudent.course) : 0,
    paymentDate: document.getElementById('feeDate').value,
    paymentMethod: document.getElementById('feeMethod').value,
    receiptNumber: document.getElementById('feeReceipt').value.trim(),
  };
  appData.payments.push(payment);
  saveData();
  closeModal('feeModal');
  document.getElementById('feeForm').reset();
  renderFees();
  showToast('Payment recorded');
}

function getCourseFee(courseName) {
  const course = appData.courses.find((item) => item.name === courseName);
  return course?.fee || 0;
}

function getPaymentStatus(payment) {
  if (!payment) return 'Pending';
  if (payment.amountPaid >= payment.totalFee) return 'Paid';
  if (payment.amountPaid > 0) return 'Partial';
  return 'Pending';
}

function getBatchStudents(batch) {
  if (!batch) return [];

  const studentIds = Array.isArray(batch.studentIds) ? batch.studentIds : [];
  const mappedStudents = studentIds
    .map((studentId) => appData.students.find((student) => String(student.id) === String(studentId)))
    .filter(Boolean);

  if (mappedStudents.length) {
    return mappedStudents;
  }

  return appData.students.filter((student) => {
    return String(student.batch) === String(batch.name) || String(student.batchId) === String(batch.id);
  });
}

function getAttendanceRecord(batchId, studentId, date) {
  return appData.attendance.find((item) => {
    return String(item.batchId) === String(batchId) && String(item.studentId) === String(studentId) && item.date === date;
  });
}

function renderAttendance() {
  populateAttendanceSelectors();
  renderAttendanceRoster();
  renderAttendanceReport();
}

function populateAttendanceSelectors() {
  const batchSelect = document.getElementById('attendanceBatch');
  const reportBatchSelect = document.getElementById('reportBatchFilter');
  if (!batchSelect || !reportBatchSelect) return;
  batchSelect.innerHTML = appData.batches.map((batch) => `<option value="${batch.id}">${batch.name}</option>`).join('');
  reportBatchSelect.innerHTML = '<option value="All">All</option>' + appData.batches.map((batch) => `<option value="${batch.id}">${batch.name}</option>`).join('');
  const selectedBatch = state.attendanceBatchId || appData.batches[0]?.id || '';
  batchSelect.value = selectedBatch;
  reportBatchSelect.value = 'All';
  state.attendanceBatchId = selectedBatch;
  state.attendanceDate = state.attendanceDate || getToday();
  document.getElementById('attendanceDate').value = state.attendanceDate;
}

function renderAttendanceRoster() {
  const batchIdSelect = document.getElementById('attendanceBatch');
  const dateSelect = document.getElementById('attendanceDate');
  const roster = document.getElementById('attendanceRoster');

  if (!batchIdSelect || !dateSelect || !roster) return;

  const batchId = batchIdSelect.value;
  const date = dateSelect.value || getToday();
  state.attendanceBatchId = batchId;
  state.attendanceDate = date;

  const batch = appData.batches.find((item) => String(item.id) === String(batchId));
  if (!batch) {
    roster.innerHTML = '<p>No batch selected.</p>';
    return;
  }

  const students = getBatchStudents(batch);
  roster.innerHTML = `
    <div class="card" style="padding: 12px; margin-top: 12px;">
      <div class="attendance-row"><strong>${batch.name}</strong><span>${date}</span></div>
      ${students.length ? students.map((student) => {
        const record = getAttendanceRecord(batchId, student.id, date);
        const currentStatus = record?.status || 'Absent';
        return `
          <div class="attendance-row">
            <span>${student.name}</span>
            <div class="toggle-group">
              <button class="toggle-btn ${currentStatus === 'Present' ? 'active present' : ''}" data-status="Present" data-student="${student.id}" data-batch="${batchId}" data-date="${date}"><i class="fa-solid fa-check"></i> Present</button>
              <button class="toggle-btn ${currentStatus === 'Absent' ? 'active absent' : ''}" data-status="Absent" data-student="${student.id}" data-batch="${batchId}" data-date="${date}"><i class="fa-solid fa-xmark"></i> Absent</button>
            </div>
          </div>
        `;
      }).join('') : '<p>No students assigned to this batch.</p>'}
    </div>
  `;

  roster.querySelectorAll('.toggle-btn').forEach((button) => {
    button.addEventListener('click', () => toggleAttendance(button.dataset));
  });
}

function toggleAttendance({ status, student, batch, date }) {
  const existing = getAttendanceRecord(batch, student, date);
  if (existing) {
    existing.status = status;
  } else {
    appData.attendance.push({ id: `att${Date.now()}`, batchId: batch, studentId: student, date, status });
  }

  saveData();
  renderAttendanceRoster();
  renderAttendanceReport();
  showToast('Attendance updated');
}

function renderAttendanceReport() {
  const body = document.getElementById('attendanceReportBody');
  const studentFilter = document.getElementById('reportStudentFilter')?.value || 'All';
  const batchFilter = document.getElementById('reportBatchFilter')?.value || 'All';

  if (!body) return;

  const rows = [];
  appData.batches.forEach((batch) => {
    if (batchFilter !== 'All' && String(batch.id) !== String(batchFilter)) return;

    const students = getBatchStudents(batch);
    students.forEach((student) => {
      if (studentFilter !== 'All' && String(student.name) !== String(studentFilter)) return;

      const records = appData.attendance.filter((item) => {
        return String(item.batchId) === String(batch.id) && String(item.studentId) === String(student.id);
      });
      const present = records.filter((item) => item.status === 'Present').length;
      const absent = records.filter((item) => item.status === 'Absent').length;
      const total = present + absent || 1;
      const percentage = Math.round((present / total) * 100);
      rows.push({ student, batch, present, absent, percentage });
    });
  });

  body.innerHTML = rows.length ? rows.map((row) => `
    <tr>
      <td>${row.student.name}</td>
      <td>${row.batch.name}</td>
      <td>${row.present}</td>
      <td>${row.absent}</td>
      <td>${row.percentage}%</td>
    </tr>
  `).join('') : '<tr><td colspan="5">No attendance data.</td></tr>';
}

function renderReports() {
  const content = document.getElementById('reportContent');
  if (state.activeReport === 'student') {
    content.innerHTML = `
      <table class="data-table">
        <thead>
          <tr><th>Student</th><th>Course</th><th>Batch</th><th>Admission</th></tr>
        </thead>
        <tbody>
          ${appData.students.map((student) => `<tr><td>${student.name}</td><td>${student.course}</td><td>${student.batch}</td><td>${student.admissionDate}</td></tr>`).join('')}
        </tbody>
      </table>
    `;
  } else if (state.activeReport === 'course') {
    content.innerHTML = `
      <table class="data-table">
        <thead>
          <tr><th>Course</th><th>Duration</th><th>Fee</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${appData.courses.map((course) => `<tr><td>${course.name}</td><td>${course.duration}</td><td>₹${course.fee.toLocaleString()}</td><td>${course.status}</td></tr>`).join('')}
        </tbody>
      </table>
    `;
  } else {
    const revenueByMonth = [
      { month: 'Jan', revenue: 120000 },
      { month: 'Feb', revenue: 158000 },
      { month: 'Mar', revenue: 142000 },
      { month: 'Apr', revenue: 190000 },
      { month: 'May', revenue: 210000 },
      { month: 'Jun', revenue: 228000 },
    ];
    content.innerHTML = `
      <table class="data-table">
        <thead>
          <tr><th>Month</th><th>Revenue</th></tr>
        </thead>
        <tbody>
          ${revenueByMonth.map((entry) => `<tr><td>${entry.month}</td><td>₹${entry.revenue.toLocaleString()}</td></tr>`).join('')}
        </tbody>
      </table>
    `;
  }
}

function renderContact() {
  document.getElementById('contactForm').reset();
}

function validateContactForm() {
  const errors = {};
  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();
  if (!name) errors.contactName = 'Name is required';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.contactEmail = 'Enter a valid email';
  if (!subject) errors.contactSubject = 'Subject is required';
  if (!message) errors.contactMessage = 'Message is required';
  showFieldErrors(errors);
  return Object.keys(errors).length === 0;
}

function handleContactSubmit(event) {
  event.preventDefault();
  if (!validateContactForm()) return;
  document.getElementById('contactForm').reset();
  showToast('Message sent successfully');
}

function sortCollection(items, key, direction) {
  return [...items].sort((a, b) => {
    const valueA = String(a[key] || '').toLowerCase();
    const valueB = String(b[key] || '').toLowerCase();
    if (valueA < valueB) return direction === 'asc' ? -1 : 1;
    if (valueA > valueB) return direction === 'asc' ? 1 : -1;
    return 0;
  });
}

function getInitials(name) {
  return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase();
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('open');
  }
});

document.addEventListener('DOMContentLoaded', init);

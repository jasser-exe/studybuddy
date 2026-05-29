// ===== GLOBAL USER =====
let user = JSON.parse(localStorage.getItem("user"));
let connected = localStorage.getItem("connected");

// ===== INIT STRUCTURE =====
if (user) {
  if (!user.classes) user.classes = [];
  if (!user.studyTime) user.studyTime = {};
  if (!user.events) user.events = [];
  localStorage.setItem("user", JSON.stringify(user));
}

// ===== AUTH PROTECTION =====
if (!connected && !location.href.includes("login") && !location.href.includes("register")) {
  location.href = "login.html";
}

// ===== REGISTER =====
function register() {
  const name = regName.value;
  const email = regEmail.value;
  const pass = regPass.value;
  if (!name || !email || pass.length < 6) return alert("Invalid data");

  user = {
    name,
    email,
    pass,
    classes: [],
    studyTime: {},
    events: []
  };

  localStorage.setItem("user", JSON.stringify(user));
  location.href = "login.html";
}

// ===== LOGIN =====
function login() {
  const email = logEmail.value;
  const pass = logPass.value;
  if (!user || email !== user.email || pass !== user.pass)
    return alert("Wrong credentials");

  localStorage.setItem("connected", "true");
  location.href = "index.html";
}

// ===== LOGOUT =====
function logout() {
  localStorage.removeItem("connected");
  location.href = "login.html";
}

// ===== RESET =====
function resetApp() {
  if (confirm("Erase all data?")) {
    localStorage.clear();
    location.href = "login.html";
  }
}

// ===== CLASSES =====
function addClass() {
  const name = className.value;
  if (!name) return;

  user.classes.push({ id: Date.now(), name, files: [] });
  localStorage.setItem("user", JSON.stringify(user));
  className.value = "";
  renderClasses();
}

function renderClasses() {
  if (!classList) return;
  classList.innerHTML = "";

  user.classes.forEach(c => {
    classList.innerHTML += `
      <div class="card p-3 mb-2">
        <a href="class.html?id=${c.id}" class="fw-bold">${c.name}</a>
      </div>`;
  });
}

// ===== CLASS PAGE =====
let currentClass = null;

if (location.href.includes("class.html")) {
  const id = new URLSearchParams(location.search).get("id");
  currentClass = user.classes.find(c => c.id == id);
  if (currentClass) {
    classTitle.innerText = currentClass.name;
    renderFiles();
  }
}

function uploadFiles() {
  for (let f of fileInput.files) {
    const reader = new FileReader();
    reader.onload = e => {
      currentClass.files.push({ name: f.name, data: e.target.result });
      localStorage.setItem("user", JSON.stringify(user));
      renderFiles();
    };
    reader.readAsDataURL(f);
  }
}

function renderFiles() {
  fileList.innerHTML = "";
  currentClass.files.forEach(f => {
    fileList.innerHTML += `
      <li class="list-group-item file-item" onclick="openFile('${f.data}')">
        ${f.name}
      </li>`;
  });
}

function openFile(data) {
  const w = window.open();
  w.document.write(`<iframe src="${data}" style="width:100%;height:100vh;"></iframe>`);
}

// ===== STUDY ROOM =====
function loadStudyRoom() {
  if (!classSelect) return;

  classSelect.innerHTML = `<option value="">Select class</option>`;
  user.classes.forEach(c => {
    classSelect.innerHTML += `<option value="${c.id}">${c.name}</option>`;
  });
}

function showClassFiles() {
  const id = classSelect.value;
  const c = user.classes.find(x => x.id == id);
  studyFiles.innerHTML = "";
  if (!c) return;

  c.files.forEach(f => {
    studyFiles.innerHTML += `
      <li class="list-group-item file-item" onclick="openFile('${f.data}')">
        ${f.name}
      </li>`;
  });
}

// ===== STUDY ROOM TIMER =====
let time = 1500;
let timer = null;

function startTimer() {
  if (timer) return;

  timer = setInterval(() => {
    time--;
    timerDisplay.innerText = formatTime(time);
    progressBar.style.width = `${(1 - time / 1500) * 100}%`;

    if (time <= 0) stopTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
  timer = null;
}

function formatTime(t) {
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
}

// ===== CALENDAR =====
function addEvent() {
  const date = eventDate.value;
  const note = eventNote.value;
  if (!date || !note) return alert("Fill all fields");

  user.events.push({ date, note });
  localStorage.setItem("user", JSON.stringify(user));
  eventNote.value = "";
  renderCalendar();
}

function renderCalendar() {
  if (!calendarList) return;

  calendarList.innerHTML = "";
  user.events.forEach(e => {
    calendarList.innerHTML += `
      <li class="list-group-item">
        <strong>${e.date}</strong> — ${e.note}
      </li>`;
  });
}

// ===== ANALYTICS =====
function renderAnalytics() {
  analyticsList.innerHTML = "";

  user.classes.forEach(c => {
    analyticsList.innerHTML += `
      <div class="card p-3 mb-3">
        <h5>${c.name}</h5>
        <div class="progress">
          <div class="progress-bar" style="width:${Math.min(c.files.length * 20, 100)}%"></div>
        </div>
      </div>`;
  });
}

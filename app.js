const STORAGE_KEY = "daily-spark-data";

function todayKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { habits: [], days: {} };
    const parsed = JSON.parse(raw);
    return { habits: parsed.habits || [], days: parsed.days || {} };
  } catch {
    return { habits: [], days: {} };
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let data = loadData();

function getDayRecord(key) {
  if (!data.days[key]) {
    data.days[key] = { mood: null, completed: [] };
  }
  return data.days[key];
}

function renderMood() {
  const key = todayKey();
  const record = getDayRecord(key);
  document.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.classList.toggle("selected", Number(btn.dataset.mood) === record.mood);
  });
}

function renderHabits() {
  const key = todayKey();
  const record = getDayRecord(key);
  const list = document.getElementById("habitList");
  list.innerHTML = "";

  if (data.habits.length === 0) {
    const hint = document.createElement("li");
    hint.className = "empty-hint";
    hint.textContent = "No habits yet — add one above to get started!";
    list.appendChild(hint);
    return;
  }

  data.habits.forEach((habit) => {
    const done = record.completed.includes(habit.id);
    const li = document.createElement("li");
    li.className = "habit-item" + (done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = done;
    checkbox.addEventListener("change", () => toggleHabit(habit.id));

    const name = document.createElement("span");
    name.className = "habit-name";
    name.textContent = habit.name;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "✕";
    deleteBtn.addEventListener("click", () => deleteHabit(habit.id));

    li.appendChild(checkbox);
    li.appendChild(name);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

function toggleHabit(id) {
  const key = todayKey();
  const record = getDayRecord(key);
  const idx = record.completed.indexOf(id);
  if (idx >= 0) {
    record.completed.splice(idx, 1);
  } else {
    record.completed.push(id);
  }
  saveData(data);
  renderAll();
}

function deleteHabit(id) {
  data.habits = data.habits.filter((h) => h.id !== id);
  Object.values(data.days).forEach((day) => {
    day.completed = day.completed.filter((c) => c !== id);
  });
  saveData(data);
  renderAll();
}

function addHabit(name) {
  const habit = { id: crypto.randomUUID(), name };
  data.habits.push(habit);
  saveData(data);
  renderAll();
}

function computeTodayPct() {
  const key = todayKey();
  const record = getDayRecord(key);
  if (data.habits.length === 0) return 0;
  return Math.round((record.completed.length / data.habits.length) * 100);
}

function dayCompletionRatio(key) {
  const record = data.days[key];
  if (!record || data.habits.length === 0) return 0;
  return record.completed.length / data.habits.length;
}

function computeStreak() {
  let streak = 0;
  const d = new Date();
  while (true) {
    const key = todayKey(d);
    const ratio = dayCompletionRatio(key);
    if (ratio >= 1 && data.habits.length > 0) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

function renderStats() {
  document.getElementById("streakValue").textContent = computeStreak();
  document.getElementById("todayPct").textContent = computeTodayPct() + "%";

  const history = document.getElementById("history");
  history.innerHTML = "";
  const d = new Date();
  d.setDate(d.getDate() - 6);
  for (let i = 0; i < 7; i++) {
    const key = todayKey(d);
    const ratio = dayCompletionRatio(key);
    const dot = document.createElement("div");
    dot.className = "day-dot";
    if (ratio >= 1) dot.classList.add("complete");
    else if (ratio > 0) dot.classList.add("partial");
    const label = document.createElement("span");
    label.textContent = ["S", "M", "T", "W", "T", "F", "S"][d.getDay()];
    dot.appendChild(label);
    history.appendChild(dot);
    d.setDate(d.getDate() + 1);
  }
}

function renderAll() {
  renderMood();
  renderHabits();
  renderStats();
}

document.getElementById("moodPicker").addEventListener("click", (e) => {
  const btn = e.target.closest(".mood-btn");
  if (!btn) return;
  const key = todayKey();
  const record = getDayRecord(key);
  record.mood = Number(btn.dataset.mood);
  saveData(data);
  renderMood();
});

document.getElementById("habitForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("habitInput");
  const value = input.value.trim();
  if (!value) return;
  addHabit(value);
  input.value = "";
});

document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("Reset all habits, moods, and history? This cannot be undone.")) {
    data = { habits: [], days: {} };
    saveData(data);
    renderAll();
  }
});

renderAll();

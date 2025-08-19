const todayKey = new Date().toISOString().slice(0,10);

function saveToday() {
  const entry = {
    behavior: document.getElementById("behavior").value,
    time: document.getElementById("time").value,
    location: document.getElementById("location").value,
    small: document.getElementById("small-version").value,
    morning: document.getElementById("morning").checked,
    evening: document.getElementById("evening").checked,
    offers: +document.getElementById("offers").value || 0,
    people: +document.getElementById("people").value || 0,
    hours: +document.getElementById("hours").value || 0,
    earnings: +document.getElementById("earnings").value || 0,
    notes: document.getElementById("notes").value
  };
  localStorage.setItem(todayKey, JSON.stringify(entry));
  updateProgress();
}

function saveSettings() {
  const settings = {
    identity: document.getElementById("identity").value,
    defBehavior: document.getElementById("def-behavior").value,
    defTime: document.getElementById("def-time").value,
    defLocation: document.getElementById("def-location").value,
    target: +document.getElementById("def-target").value || 1000
  };
  localStorage.setItem("settings", JSON.stringify(settings));
  document.getElementById("target").textContent = settings.target;
}

function updateProgress() {
  let total = 0, streak = 0;
  const today = new Date().toISOString().slice(0,10);
  for (let key in localStorage) {
    if (/\d{4}-\d{2}-\d{2}/.test(key)) {
      const data = JSON.parse(localStorage[key]);
      total += data.earnings || 0;
      if (data.morning && data.evening) streak++;
    }
  }
  const target = JSON.parse(localStorage.getItem("settings")||"{}").target || 1000;
  document.getElementById("monthly-earnings").textContent = total;
  document.getElementById("target").textContent = target;
  const percent = Math.min(100, (total/target)*100);
  document.getElementById("progress-fill").style.width = percent + "%";
  document.getElementById("streak").textContent = streak;
}

function exportData() {
  const blob = new Blob([JSON.stringify(localStorage)], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "habit-journal.json";
  a.click();
}

function importData(event) {
  const file = event.target.files[0];
  const reader = new FileReader();
  reader.onload = e => {
    const data = JSON.parse(e.target.result);
    for (let k in data) localStorage.setItem(k, data[k]);
    updateProgress();
  };
  reader.readAsText(file);
}

document.querySelectorAll("nav button").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll(".tab").forEach(tab=>tab.classList.remove("active"));
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

window.onload = ()=>{
  const settings = JSON.parse(localStorage.getItem("settings")||"{}");
  if (settings.defBehavior) document.getElementById("behavior").value = settings.defBehavior;
  if (settings.defTime) document.getElementById("time").value = settings.defTime;
  if (settings.defLocation) document.getElementById("location").value = settings.defLocation;
  updateProgress();
};

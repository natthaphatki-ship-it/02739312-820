let equipments = [];
const grid = document.querySelector("#card-grid");

function showMessage(text, isError = false) {
  const message = document.createElement("p");
  message.className = isError ? "message error" : "message";
  message.textContent = text;
  grid.replaceChildren(message);
}

async function loadEquipments() {
  showMessage("กํา ลังโหลด...");
  try {
    const response = await fetch("data/equipment.json");
    if (!response.ok) {
      throw new Error(`โหลดข้อมูลไม่สํา เร็จ (HTTP ${response.status})`);
    }
    equipments = await response.json();
    return true;
  } catch (error) {
    showMessage(error.message, true);
    return false;
  }
}

function render(list) {
  const cards = list.map(createCard);
  grid.replaceChildren(...cards);
}
const searchInput = document.querySelector("#search");

function applyFilters() {
  const keyword = searchInput.value.trim().toLowerCase();
  const selected = categorySelect.value;
  const result = equipments.filter((item) => {
    const matchName = item.name.toLowerCase().includes(keyword);
    const matchCategory = selected === "" || item.category === selected;
    return matchName && matchCategory;
  });
  render(result);
  updateSummary(result);
}
const categorySelect = document.querySelector("#category");
const summary = document.querySelector("#summary");

function fillCategories() {
  const categories = [...new Set(equipments.map((item) => item.category))];
  categories.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    categorySelect.append(option);
  });
}

function updateSummary(list) {
  const available = list.reduce(
    (count, item) => (item.status === "available" ? count + 1 : count),
    0,
  );
  summary.textContent = `ว่าง ${available} / ทั้งหมด ${list.length}`;
}

categorySelect.addEventListener("change", applyFilters);

searchInput.addEventListener("input", applyFilters);

const STORAGE_KEY = "equipment-status";

function toggleStatus(id) {
  const item = equipments.find((e) => e.id === id);
  item.status = item.status === "available" ? "borrowed" : "available";
  saveStatus();
  applyFilters();
}

function saveStatus() {
  const data = {};
  equipments.forEach((item) => {
    data[item.id] = item.status;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function loadStatus() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return;
  const data = JSON.parse(saved);
  equipments.forEach((item) => {
    if (data[item.id]) item.status = data[item.id];
  });
}
async function start() {
  const ok = await loadEquipments();
  if (!ok) return;
  loadStatus();
  fillCategories();
  applyFilters();
}

start();

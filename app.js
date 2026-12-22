const STORAGE_KEY = "vitta-nova-vida-em-ordem-v1";
const defaultData = { tasks: [], finances: [], goals: [] };
let data = loadData();

function loadData() {
  try { return { ...defaultData, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; }
  catch { return structuredClone(defaultData); }
}
function saveData() { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); render(); }
function money(value) { return Number(value || 0).toLocaleString("pt-BR", { style:"currency", currency:"BRL" }); }
function today() { return new Date().toLocaleDateString("pt-BR", { weekday:"long", day:"numeric", month:"long" }); }
function showToast(message) {
  const toast = document.getElementById("toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}
function go(view) {
  document.querySelectorAll(".view").forEach(el => el.classList.toggle("active", el.id === `view-${view}`));
  document.querySelectorAll(".nav-link").forEach(el => el.classList.toggle("active", el.dataset.view === view));
  const titles = { inicio:"Bom dia! ✨", tarefas:"Minhas tarefas", financas:"Meu dinheiro", metas:"Minhas metas" };
  document.getElementById("page-title").textContent = titles[view] || "Vida em Ordem";
}
document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", () => go(btn.dataset.view)));
document.querySelectorAll("[data-go]").forEach(btn => btn.addEventListener("click", () => go(btn.dataset.go)));
document.getElementById("today-date").textContent = today();

document.getElementById("task-form").addEventListener("submit", e => {
  e.preventDefault(); const input = document.getElementById("task-input"); const title = input.value.trim();
  if (!title) return; data.tasks.unshift({ id: crypto.randomUUID(), title, done:false }); input.value = ""; saveData(); showToast("Tarefa adicionada!");
});
document.getElementById("finance-form").addEventListener("submit", e => {
  e.preventDefault(); const desc = document.getElementById("finance-description"); const amount = document.getElementById("finance-amount");
  const value = Number(amount.value); if (!desc.value.trim() || !Number.isFinite(value) || value <= 0) return;
  data.finances.unshift({ id:crypto.randomUUID(), description:desc.value.trim(), amount:value, type:document.getElementById("finance-type").value, date:new Date().toISOString() });
  desc.value = ""; amount.value = ""; saveData(); showToast("Movimentação registrada!");
});
document.getElementById("goal-form").addEventListener("submit", e => {
  e.preventDefault(); const input = document.getElementById("goal-input"); const title = input.value.trim();
  if (!title) return; data.goals.unshift({ id:crypto.randomUUID(), title, progress:0 }); input.value = ""; saveData(); showToast("Meta criada!");
});

function render() {
  const pending = data.tasks.filter(t => !t.done).length;
  const balance = data.finances.reduce((sum, f) => sum + (f.type === "entrada" ? f.amount : -f.amount), 0);
  document.getElementById("pending-count").textContent = pending;
  document.getElementById("goal-count").textContent = data.goals.length;
  document.getElementById("balance").textContent = money(balance);
  document.getElementById("finance-balance").textContent = money(balance);

  const taskList = document.getElementById("task-list"); taskList.innerHTML = "";
  data.tasks.forEach(task => {
    const li = document.createElement("li"); li.className = `item-row ${task.done ? "done" : ""}`;
    const check = document.createElement("button"); check.className = "check-btn"; check.textContent = task.done ? "✓" : ""; check.setAttribute("aria-label", task.done ? "Desmarcar tarefa" : "Concluir tarefa");
    check.addEventListener("click", () => { task.done = !task.done; saveData(); });
    const text = document.createElement("span"); text.className = "item-text"; text.textContent = task.title;
    const del = document.createElement("button"); del.className = "delete-btn"; del.textContent = "×"; del.setAttribute("aria-label","Excluir tarefa");
    del.addEventListener("click", () => { data.tasks = data.tasks.filter(t => t.id !== task.id); saveData(); });
    li.append(check,text,del); taskList.append(li);
  });
  document.getElementById("task-empty").hidden = data.tasks.length > 0;
  document.getElementById("task-total").textContent = `${data.tasks.length} ${data.tasks.length === 1 ? "tarefa" : "tarefas"}`;

  const financeList = document.getElementById("finance-list"); financeList.innerHTML = "";
  data.finances.forEach(item => {
    const li = document.createElement("li"); li.className = "item-row";
    const text = document.createElement("span"); text.className = "item-text"; text.textContent = item.description;
    const amount = document.createElement("b"); amount.className = item.type === "entrada" ? "finance-in" : "finance-out";
    amount.textContent = `${item.type === "entrada" ? "+" : "−"} ${money(item.amount)}`;
    const del = document.createElement("button"); del.className = "delete-btn"; del.textContent = "×"; del.setAttribute("aria-label","Excluir movimentação");
    del.addEventListener("click", () => { data.finances = data.finances.filter(f => f.id !== item.id); saveData(); });
    li.append(text,amount,del); financeList.append(li);
  });
  document.getElementById("finance-empty").hidden = data.finances.length > 0;
  document.getElementById("finance-total").textContent = `${data.finances.length} registros`;

  const goalList = document.getElementById("goal-list"); goalList.innerHTML = "";
  data.goals.forEach(goal => {
    const card = document.createElement("article"); card.className = "goal-card";
    const title = document.createElement("h3"); title.textContent = goal.title;
    const progress = document.createElement("div"); progress.className = "goal-progress";
    const fill = document.createElement("span"); fill.style.width = `${goal.progress}%`; progress.append(fill);
    const actions = document.createElement("div"); actions.className = "goal-actions";
    const label = document.createElement("small"); label.textContent = `${goal.progress}% concluído`;
    const controls = document.createElement("div");
    const add = document.createElement("button"); add.textContent = "+10%"; add.addEventListener("click", () => { goal.progress = Math.min(100, goal.progress + 10); saveData(); });
    const del = document.createElement("button"); del.textContent = "Excluir"; del.style.marginLeft = "5px"; del.addEventListener("click", () => { data.goals = data.goals.filter(g => g.id !== goal.id); saveData(); });
    controls.append(add,del); actions.append(label,controls); card.append(title,progress,actions); goalList.append(card);
  });
  document.getElementById("goal-empty").hidden = data.goals.length > 0;
}
render();

if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(err => console.log("SW:", err)));
}

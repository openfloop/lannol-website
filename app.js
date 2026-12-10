// Lannol chat — simple front-end.
// The trained model needs a backend to run inference. Point API_URL at an
// inference server (e.g. src/server.py, coming in Phase 3). Until then the
// bot replies with placeholders so the UI flow is testable.
const API_URL = localStorage.getItem("lannol_api") || "";

const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("input");

function add(text, who) {
  const div = document.createElement("div");
  div.className = `msg ${who}`;
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

const PLACEHOLDERS = [
  "hehe belom gua latihan nih bre, tungguin ya 🍳",
  "wkwk gua masih dipanggang di Kaggle, bentar lagi",
  "bre sabar, otak gua lagi di-download dari checkpoint",
];

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  add(text, "user");
  const pending = add("ngetik...", "bot pending");
  try {
    if (API_URL) {
      const r = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
      });
      const data = await r.json();
      pending.textContent = data.reply || "(respon kosong bre)";
    } else {
      await new Promise((r) => setTimeout(r, 600));
      pending.textContent = PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];
    }
  } catch (err) {
    pending.textContent = "duh, koneksi ke otak gua putus bre (" + err.message + ")";
  }
  pending.classList.remove("pending");
});

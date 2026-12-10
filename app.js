// Lannol chat front-end. Backend: inference server via Cloudflare Tunnel.
const API_URL = "https://drain-proper-memphis-latter.trycloudflare.com/chat";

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
  "Sabar ya, gua masih dalam pelatihan. Beberapa hari lagi gua bisa ngobrol beneran.",
  "Otak gua lagi di-train di Kaggle. Mampir lagi nanti ya.",
  "Belum bisa jawab beneran — checkpoint gua masih dipanggang. 🙂",
];

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  add(text, "user");
  const pending = add("Sedang mengetik...", "bot pending");
  try {
    if (API_URL) {
      const r = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", content: text }] }),
      });
      const data = await r.json();
      pending.textContent = data.reply || "(respon kosong)";
    } else {
      await new Promise((r) => setTimeout(r, 700));
      pending.textContent = PLACEHOLDERS[Math.floor(Math.random() * PLACEHOLDERS.length)];
    }
  } catch (err) {
    pending.textContent = "Gagal terhubung ke server (" + err.message + ")";
  }
  pending.classList.remove("pending");
});

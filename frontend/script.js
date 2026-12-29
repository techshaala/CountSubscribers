const button = document.getElementById("subscribe");
const message = document.getElementById("message");
const total = document.getElementById("total");
const KEY = "techshaala-number";

// Remember this browser's number so it can't subscribe twice by refreshing
function readNumber() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function saveNumber(n) {
  try { localStorage.setItem(KEY, n); } catch {}
}

function showSubscribed(n) {
  message.textContent = `You are subscriber number ${n}!`;
  button.textContent = "Subscribed";
  button.disabled = true;
}

async function loadCount() {
  try {
    const res = await fetch(`${API_URL}/api/count`);
    if (!res.ok) throw new Error();
    const data = await res.json();
    total.textContent = `Total subscribers: ${data.count}`;
  } catch {
    total.textContent = "Could not reach the server.";
  }
}

button.addEventListener("click", async () => {
  button.disabled = true;
  message.textContent = "Please wait...";
  try {
    const res = await fetch(`${API_URL}/api/subscribe`, { method: "POST" });
    if (!res.ok) throw new Error();
    const data = await res.json();
    saveNumber(data.number);
    showSubscribed(data.number);
    loadCount();
  } catch {
    message.textContent = "Something went wrong. Please try again.";
    button.disabled = false;
  }
});

const saved = readNumber();
if (saved) showSubscribed(saved);
loadCount();

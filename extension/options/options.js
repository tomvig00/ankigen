async function restore() {
  const defaults = { welcomeMessage: "Hello from Ankigen Template!", highlightColor: "#ffeb3b" };
  const stored = await browser.storage.local.get(Object.keys(defaults));
  const state = { ...defaults, ...stored };
  document.getElementById("welcomeMessage").value = state.welcomeMessage;
  document.getElementById("highlightColor").value = state.highlightColor;
}

async function save() {
  const welcomeMessage = document.getElementById("welcomeMessage").value.trim();
  const highlightColor = document.getElementById("highlightColor").value;
  await browser.storage.local.set({ welcomeMessage, highlightColor });
  const status = document.getElementById("status");
  status.textContent = "Saved.";
  setTimeout(() => (status.textContent = ""), 1200);
}

document.addEventListener("DOMContentLoaded", restore);
document.getElementById("saveBtn").addEventListener("click", save);


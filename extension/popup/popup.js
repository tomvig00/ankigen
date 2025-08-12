async function getActiveTab() {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  return tabs[0];
}

async function init() {
  const settings = await browser.runtime.sendMessage({ type: "get-settings" });
  const welcomeEl = document.getElementById("welcome");
  welcomeEl.textContent = settings?.welcomeMessage || "Ready.";

  document.getElementById("highlightBtn").addEventListener("click", async () => {
    const tab = await getActiveTab();
    if (!tab?.id) return;
    await browser.tabs.sendMessage(tab.id, { type: "highlight-selection" });
    window.close();
  });

  document.getElementById("openOptionsBtn").addEventListener("click", () => {
    browser.runtime.openOptionsPage();
  });
}

init();


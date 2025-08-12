// Background service worker (MV3)

browser.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === "install") {
    await browser.storage.local.set({
      welcomeMessage: "Hello from Ankigen Template!",
      highlightColor: "#ffeb3b"
    });

    // Create context menu on install
    browser.contextMenus.create({
      id: "ankigen-generate-card",
      title: "Generate card",
      contexts: ["selection"]
    });
  }
});

browser.runtime.onMessage.addListener(async (message, sender) => {
  if (message?.type === "get-settings") {
    const settings = await browser.storage.local.get(["welcomeMessage", "highlightColor"]);
    return settings;
  }
});

// Ensure menu exists after updates/reloads
browser.runtime.onStartup.addListener(() => {
  try {
    browser.contextMenus.create({
      id: "ankigen-generate-card",
      title: "Generate card",
      contexts: ["selection"]
    });
  } catch (e) {
    // Ignore errors if it already exists
  }
});

browser.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === "ankigen-generate-card" && info.selectionText) {
    const encoded = encodeURIComponent(info.selectionText);
    const url = browser.runtime.getURL(`card/card.html?text=${encoded}`);
    await browser.windows.create({
      url,
      type: "popup",
      width: 420,
      height: 260
    });
  }
});

async function openCardWindowWithText(rawText) {
  const encoded = encodeURIComponent(rawText || "");
  const url = browser.runtime.getURL(`card/card.html?text=${encoded}`);
  await browser.windows.create({ url, type: "popup", width: 420, height: 260 });
}

browser.commands.onCommand.addListener(async (command) => {
  if (command !== "generate-card") return;
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  try {
    const [{ result }] = await browser.tabs.executeScript(tab.id, {
      code: "(function(){return window.getSelection?window.getSelection().toString():'';})()"
    }).then((res) => [{ result: res?.[0] }]);
    const text = result || "";
    if (text) {
      await openCardWindowWithText(text);
      return;
    }
  } catch (e) {
    // Fallback to messaging the content script (if needed)
  }

  try {
    const response = await browser.tabs.sendMessage(tab.id, { type: "get-selection-text" });
    const text = response?.text || "";
    if (text) {
      await openCardWindowWithText(text);
    } else {
      // No selection; optionally provide feedback or ignore
    }
  } catch (e) {
    // Content script may not be injected yet; try to inject and re-try
    try {
      await browser.tabs.executeScript(tab.id, { file: "content/content.js" });
      const response = await browser.tabs.sendMessage(tab.id, { type: "get-selection-text" });
      const text = response?.text || "";
      if (text) {
        await openCardWindowWithText(text);
      }
    } catch (err) {
      // give up silently
    }
  }
});


function wrapSelectionWithMark(color) {
  const selection = window.getSelection();
  if (!selection || selection.rangeCount === 0) return false;

  const range = selection.getRangeAt(0);
  if (range.collapsed) return false;

  const mark = document.createElement("mark");
  mark.style.backgroundColor = color || "#ffeb3b";
  mark.style.padding = "0 2px";
  mark.style.borderRadius = "3px";

  range.surroundContents(mark);
  return true;
}

browser.runtime.onMessage.addListener(async (message) => {
  if (message?.type === "highlight-selection") {
    try {
      const { highlightColor } = await browser.storage.local.get("highlightColor");
      const success = wrapSelectionWithMark(highlightColor);
      if (!success) {
        alert("Select some text first, then click 'Highlight selection'.");
      }
    } catch (error) {
      console.error("Content script error:", error);
    }
  }
  if (message?.type === "get-selection-text") {
    try {
      const selection = window.getSelection();
      const text = selection ? selection.toString() : "";
      return { text };
    } catch (error) {
      return { text: "" };
    }
  }
});


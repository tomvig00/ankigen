function getQueryParam(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name) || "";
}

function init() {
  const text = getQueryParam("text");
  const pre = document.getElementById("text");
  pre.textContent = text;
}

document.addEventListener("DOMContentLoaded", init);


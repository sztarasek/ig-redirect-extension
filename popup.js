const toggle = document.getElementById("toggle");
const status = document.createElement("div");
status.style.marginTop = "10px";
status.style.fontSize = "12px";
document.querySelector("body").appendChild(status);

function setStatus(text, color = "#333") {
  status.textContent = text;
  status.style.color = color;
}

chrome.storage.local.get({ enabled: true }, ({ enabled }) => {
  toggle.checked = enabled;
  setStatus(
    enabled ? "Redirect enabled" : "Redirect disabled",
    enabled ? "#0a8" : "#c00",
  );
});

toggle.addEventListener("change", async () => {
  const enabled = toggle.checked;
  chrome.storage.local.set({ enabled }, () => {
    setStatus(
      enabled ? "Redirect enabled" : "Redirect disabled",
      enabled ? "#0a8" : "#c00",
    );
  });
});

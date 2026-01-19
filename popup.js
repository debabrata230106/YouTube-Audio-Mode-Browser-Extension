const btn = document.querySelector('#toggle');

chrome.storage.local.get("audioMode", (res) => {
  updateUI(res.audioMode || false);
});

btn.addEventListener("click", () => {
  chrome.storage.local.get("audioMode", (res) => {
    const newState = !res.audioMode;
    chrome.storage.local.set({ audioMode: newState });
    updateUI(newState);
  });
});

function updateUI(state) {
  btn.textContent = state ? "Audio Mode: ON" : "Audio Mode: OFF";
}

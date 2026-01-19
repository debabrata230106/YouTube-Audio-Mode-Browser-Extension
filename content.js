console.log("YouTube Audio Mode: content script loaded");

let audioModeEnabled = false;
let videoTrack = null;

// Load initial state
chrome.storage.local.get("audioMode", (res) => {
  audioModeEnabled = res.audioMode || false;
  if (audioModeEnabled) applyAudioMode();
});

// Listen for changes
chrome.storage.onChanged.addListener((changes) => {
  if (changes.audioMode) {
    audioModeEnabled = changes.audioMode.newValue;
    if (audioModeEnabled) {
      applyAudioMode();
    } else {
      disableAudioMode();
    }
  }
});

function applyAudioMode() {
  const video = document.querySelector("video");
  if (!video) return;

  console.log("Audio mode applied");

  // Grab the video track
  const stream = video.srcObject || video.captureStream();
  videoTrack = stream.getVideoTracks()[0];

  if (videoTrack) {
    videoTrack.enabled = false; // stop video decoding, keep audio
  }
}

function disableAudioMode() {
  const video = document.querySelector("video");
  if (!video) return;

  if (videoTrack) {
    videoTrack.enabled = true; // re‑enable video instantly
    console.log("Audio mode disabled");
  }
}

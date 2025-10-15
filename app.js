document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.getElementById("play");
  const audio = document.getElementById("audio");
  const progressBar = document.getElementById("progress-bar");
  const currTime = document.getElementById("curr-time");
  const duration = document.getElementById("duration");

//   Play/Pause
  playBtn.addEventListener("click", () => {
    if (audio.paused) {
      audio.play()
        .then(() => console.log("Song playing..."))
        .catch(err => console.error("Audio play error:", err));
    } else {
      audio.pause();
      console.log("Song paused.");
    }
  });

//   Update time and slider while playing
  audio.addEventListener("timeupdate", () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;

    // Format current time
    let currMin = Math.floor(audio.currentTime / 60);
    let currSec = Math.floor(audio.currentTime % 60);
    if (currSec < 10) currSec = "0" + currSec;
    currTime.textContent = `${currMin}:${currSec}`;
  });

//   Show total duration once load
  audio.addEventListener("loadedmetadata", () => {
    let durMin = Math.floor(audio.duration / 60);
    let durSec = Math.floor(audio.duration % 60);
    if (durSec < 10) durSec = "0" + durSec;
    duration.textContent = `${durMin}:${durSec}`;
  });

// Seek using progress bar
  progressBar.addEventListener("input", () => {
    const seekTime = (progressBar.value / 100) * audio.duration;
    audio.currentTime = seekTime;
  });
});

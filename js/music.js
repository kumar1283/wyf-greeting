const backgroundMusic = new Audio("assets/images/logo/1231.mp4");
backgroundMusic.loop = true;
backgroundMusic.preload = "auto";
backgroundMusic.volume = 0.5;

let musicOn = false;

function removeAutoplayFallback() {
  document.removeEventListener("pointerdown", startOnInteraction);
  document.removeEventListener("keydown", startOnInteraction);
}

function music(play) {
  musicOn = play;

  if (!play) {
    backgroundMusic.pause();
    return;
  }

  const playAttempt = backgroundMusic.play();
  if (playAttempt !== undefined) {
    playAttempt.catch((error) => {
      if (backgroundMusic.paused) musicOn = false;
      if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
        console.error("Could not play background music:", error);
      }
    });
  }
}

function startOnInteraction(event) {
  if (event.target instanceof Node && $("music").contains(event.target)) return;
  music(true);
}

backgroundMusic.addEventListener("play", removeAutoplayFallback, { once: true });
document.addEventListener("pointerdown", startOnInteraction);
document.addEventListener("keydown", startOnInteraction);
music(true);

$("music").onclick = () => music(!musicOn);

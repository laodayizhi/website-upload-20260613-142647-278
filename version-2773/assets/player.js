import { H as Hls } from "./hls-dru42stk.js";

export function setupPlayer(playlistUrl) {
  const video = document.querySelector("[data-video]");
  const layer = document.querySelector("[data-player-layer]");
  const shell = document.querySelector("[data-player-shell]");
  const button = document.querySelector("[data-player-button]");
  let prepared = false;
  let hls = null;

  if (!video || !playlistUrl) {
    return;
  }

  const prepare = function() {
    if (prepared) {
      return;
    }

    prepared = true;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = playlistUrl;
      return;
    }

    if (Hls && Hls.isSupported()) {
      hls = new Hls({
        lowLatencyMode: true,
        backBufferLength: 90
      });
      hls.loadSource(playlistUrl);
      hls.attachMedia(video);
      return;
    }

    video.src = playlistUrl;
  };

  const start = function(event) {
    if (event) {
      event.preventDefault();
    }

    prepare();

    if (layer) {
      layer.classList.add("is-hidden");
    }

    video.controls = true;
    const attempt = video.play();

    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(function() {});
    }
  };

  if (button) {
    button.addEventListener("click", start);
  }

  if (layer) {
    layer.addEventListener("click", start);
  }

  if (shell) {
    shell.addEventListener("click", function() {
      if (!prepared) {
        start();
      }
    });
  }

  video.addEventListener("play", function() {
    if (layer) {
      layer.classList.add("is-hidden");
    }
  });

  window.addEventListener("pagehide", function() {
    if (hls) {
      hls.destroy();
    }
  });
}

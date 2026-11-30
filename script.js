"use strict";

const intro = document.querySelector("#intro");
const cardView = document.querySelector("#cardView");
const openButton = document.querySelector("#openButton");
const envelopeButton = document.querySelector("#envelopeButton");
const repeatButton = document.querySelector("#repeatButton");
const shareButton = document.querySelector("#shareButton");
const shareStatus = document.querySelector("#shareStatus");
const cardTitle = document.querySelector("#cardTitle");
const audio = document.querySelector("#musica");
const musicPanel = document.querySelector(".music-panel");
const musicStatus = document.querySelector("#musicStatus");
const musicToggle = document.querySelector("#musicToggle");
const playIcon = document.querySelector("#playIcon");
const muteButton = document.querySelector("#muteButton");
const muteIcon = document.querySelector("#muteIcon");
const confettiLayer = document.querySelector("#confettiLayer");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let confettiTimer;

function announceMusic(message) {
  musicStatus.textContent = message;
}

function syncMusicControls() {
  const playing = !audio.paused && !audio.ended;
  musicPanel.classList.toggle("is-playing", playing);
  musicToggle.setAttribute("aria-label", playing ? "Pausar música" : "Reproducir música");
  musicToggle.title = playing ? "Pausar música" : "Reproducir música";
  playIcon.textContent = playing ? "Ⅱ" : "▶";
  muteButton.setAttribute("aria-pressed", String(audio.muted));
  muteButton.setAttribute("aria-label", audio.muted ? "Activar sonido" : "Silenciar música");
  muteButton.title = audio.muted ? "Activar sonido" : "Silenciar música";
  muteIcon.textContent = audio.muted ? "×" : "◖))";
}

function startConfetti() {
  if (prefersReducedMotion.matches) return;

  window.clearTimeout(confettiTimer);
  confettiLayer.replaceChildren();
  const colors = ["#d4b15f", "#f3dfab", "#a94b45", "#52775b", "#fff7e5"];
  const pieces = 72;

  for (let index = 0; index < pieces; index += 1) {
    const piece = document.createElement("span");
    const size = 4 + Math.random() * 6;
    piece.className = "confetti";
    piece.style.setProperty("--x", (Math.random() * 100) + "%");
    piece.style.setProperty("--size", size + "px");
    piece.style.setProperty("--rotate", (Math.random() * 180) + "deg");
    piece.style.setProperty("--drift", (Math.random() * 180 - 90) + "px");
    piece.style.setProperty("--duration", (3.7 + Math.random() * 2.4) + "s");
    piece.style.setProperty("--delay", (Math.random() * 1.7) + "s");
    piece.style.setProperty("--color", colors[index % colors.length]);
    confettiLayer.append(piece);
  }

  confettiTimer = window.setTimeout(() => confettiLayer.replaceChildren(), 8500);
}

function openCard() {
  openButton.disabled = true;
  envelopeButton.disabled = true;
  intro.classList.add("is-opening");

  const playback = audio.play();
  if (playback && typeof playback.then === "function") {
    playback
      .then(() => announceMusic("Música en reproducción"))
      .catch(() => announceMusic(
        audio.error
          ? "El navegador no pudo reproducir el archivo de audio."
          : "La música está lista; inicia con el botón reproducir."
      ));
  } else {
    announceMusic("La música está lista; inicia con el botón reproducir.");
  }

  window.setTimeout(() => {
    intro.hidden = true;
    cardView.hidden = false;
    window.requestAnimationFrame(() => {
      cardView.classList.add("is-visible");
      startConfetti();
      cardTitle.focus({ preventScroll: true });
      cardView.scrollIntoView({
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        block: "start"
      });
    });
    openButton.disabled = false;
    envelopeButton.disabled = false;
  }, 520);
}

function repeatSurprise() {
  window.clearTimeout(confettiTimer);
  confettiLayer.replaceChildren();
  cardView.classList.remove("is-visible");
  cardView.hidden = true;
  intro.hidden = false;
  intro.classList.remove("is-opening");
  audio.pause();

  try {
    audio.currentTime = 0;
  } catch {
    // El medio puede no haberse cargado aún; se mantiene en pausa.
  }

  announceMusic("Lista para reproducir");
  shareStatus.textContent = "";
  syncMusicControls();
  openButton.focus();
}

function isPublicAddress() {
  const host = window.location.hostname;
  const isLocalHost = host === "localhost" || host === "127.0.0.1" || host === "::1";
  return (window.location.protocol === "https:" || window.location.protocol === "http:") && !isLocalHost;
}

async function shareCard() {
  shareStatus.textContent = "";

  if (!isPublicAddress()) {
    shareStatus.textContent = "Publica primero la tarjeta para compartir un enlace.";
    return;
  }

  const shareData = {
    title: "Feliz Navidad y Próspero Año Nuevo",
    text: "Una tarjeta especial para Mariet y Fabian.",
    url: window.location.href
  };

  if (typeof navigator.share === "function") {
    try {
      await navigator.share(shareData);
      shareStatus.textContent = "Tarjeta compartida.";
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
      shareStatus.textContent = "No se pudo abrir la opción de compartir. Puedes copiar la dirección de la página.";
      return;
    }
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    shareStatus.textContent = "Enlace público copiado.";
  } catch {
    shareStatus.textContent = "Copia esta dirección para compartirla: " + window.location.href;
  }
}

openButton.addEventListener("click", openCard);
envelopeButton.addEventListener("click", openCard);
repeatButton.addEventListener("click", repeatSurprise);
shareButton.addEventListener("click", shareCard);
musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
    } catch {
      announceMusic("No se pudo reproducir; revisa el formato del archivo de audio.");
    }
  } else {
    audio.pause();
  }
});
muteButton.addEventListener("click", () => {
  audio.muted = !audio.muted;
  syncMusicControls();
});

audio.addEventListener("play", () => {
  announceMusic("Música en reproducción");
  syncMusicControls();
});
audio.addEventListener("pause", syncMusicControls);
audio.addEventListener("ended", syncMusicControls);
audio.addEventListener("volumechange", syncMusicControls);
audio.addEventListener("error", () => {
  announceMusic("El navegador no pudo reproducir el archivo de audio.");
  syncMusicControls();
});

syncMusicControls();

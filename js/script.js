// 🎬 Video
const video = document.getElementById("video-player");

function playVideo() { video.play(); }
function pauseVideo() { video.pause(); }
function forwardVideo() { video.currentTime = Math.min(video.duration, video.currentTime + 10); }
function backwardVideo() { video.currentTime = Math.max(0, video.currentTime - 10); }

// 🎵 Audio
const audio = document.getElementById("audio-player");

function playAudio() { audio.play(); }
function pauseAudio() { audio.pause(); }
function forwardAudio() { audio.currentTime = Math.min(audio.duration, audio.currentTime + 10); }
function backwardAudio() { audio.currentTime = Math.max(0, audio.currentTime - 10); }

// 🖼️ Imágenes
const imagenes = ["img/img1.jpg", "img/img2.jpg", "img/img3.jpg"];
let indice = 0;
const imagen = document.getElementById("imagen");

function mostrarImagen() {
  imagen.src = imagenes[indice];
}

function nextImage() {
  indice = (indice + 1) % imagenes.length;
  mostrarImagen();
}

function prevImage() {
  indice = (indice - 1 + imagenes.length) % imagenes.length;
  mostrarImagen();
}

// 🚀 Accesibilidad extra: permitir control con teclado
document.addEventListener("keydown", (event) => {
  switch (event.key) {
    case "ArrowRight": nextImage(); break;
    case "ArrowLeft": prevImage(); break;
    case " ": // barra espaciadora para pausar/reproducir video
      if (video.paused) { playVideo(); } else { pauseVideo(); }
      break;
  }
});

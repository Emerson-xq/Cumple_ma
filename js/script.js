const musica = document.getElementById("musica");
const btnMusica = document.getElementById("btnMusica");
let reproduciendo = true;

btnMusica.addEventListener("click", () => {
  if (reproduciendo) {
    musica.pause();
    btnMusica.textContent = "▶️ Reproducir Música";
  } else {
    musica.play();
    btnMusica.textContent = "⏸️ Pausar Música";
  }
  reproduciendo = !reproduciendo;
});

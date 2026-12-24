// Animações de entrada conforme a pessoa desliza a página.
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Botão da primeira tela: leva a pessoa para a próxima parte.
document.getElementById("startButton").addEventListener("click", () => {
  document.querySelector(".intro").scrollIntoView({ behavior: "smooth" });
});

// Botão para voltar ao começo.
document.getElementById("againButton").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Neve leve em toda a página.
const snowContainer = document.getElementById("snow");
const snowSymbols = ["❄", "·", "✧"];
for (let i = 0; i < 32; i++) {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = snowSymbols[Math.floor(Math.random() * snowSymbols.length)];
  flake.style.left = `${Math.random() * 100}%`;
  flake.style.fontSize = `${7 + Math.random() * 10}px`;
  flake.style.animationDuration = `${9 + Math.random() * 13}s`;
  flake.style.animationDelay = `${-Math.random() * 20}s`;
  flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
  snowContainer.appendChild(flake);
}

// Música: navegadores de celular exigem um toque da pessoa para iniciar o áudio.
// Coloque seu próprio arquivo MP3 em audio/musica.mp3.
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

musicButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pausar música";
      musicButton.setAttribute("aria-label", "Pausar música");
    } catch (error) {
      musicLabel.textContent = "Adicione audio/musica.mp3";
    }
  } else {
    music.pause();
    musicLabel.textContent = "Tocar nossa música";
    musicButton.setAttribute("aria-label", "Ativar música");
  }
});

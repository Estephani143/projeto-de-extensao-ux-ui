document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
      menuButton.textContent = isOpen ? "✕" : "☰";
    });
  }
  const accessButton = document.querySelector(".access-toggle");
  if (accessButton) {
    accessButton.addEventListener("click", () => {
      const enabled = document.body.classList.toggle("text-large");
      accessButton.setAttribute("aria-pressed", String(enabled));
      accessButton.textContent = enabled ? "A" : "A+";
      accessButton.title = enabled ? "Voltar ao tamanho padrão do texto" : "Aumentar o tamanho do texto";
    });
  }
});
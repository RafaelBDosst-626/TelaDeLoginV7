document.addEventListener("DOMContentLoaded", () => {
  // ===== Botão "Começar Agora" rola para os cards =====
  const startButton = document.querySelector("#inicio button");
  const cardsSection = document.querySelector(".cards");

  if (startButton && cardsSection) {
    startButton.addEventListener("click", () => {
      cardsSection.scrollIntoView({ behavior: "smooth" });
    });
  }

  // ===== Animação de entrada nos cards =====
  const cards = document.querySelectorAll(".card");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, { threshold: 0.3 });

  cards.forEach(card => observer.observe(card));

  // ===== Sidebar e Overlay =====
  const userIcon = document.querySelector(".user-icon");
  const hamburger = document.querySelector(".hamburger");
  const sidebar = document.getElementById("userSidebar");
  const overlay = document.getElementById("overlay");
  const closeBtn = sidebar.querySelector(".close-btn");

  function openSidebar() {
    sidebar.classList.add("active");
    overlay.classList.add("active");
  }

  function closeSidebar() {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  }

  if (userIcon) userIcon.addEventListener("click", openSidebar);
  if (hamburger) hamburger.addEventListener("click", openSidebar);
  if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
  if (overlay) overlay.addEventListener("click", closeSidebar);
});

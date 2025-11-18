document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(".nav-link");
  const currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

 const hamburger = document.querySelector(".hamburger");
  const userIcon = document.querySelector(".user-icon");
  const sidebar = document.getElementById("userSidebar");
  const closeBtn = document.querySelector("#userSidebar .close-btn");
  const overlay = document.getElementById("overlay");

  function toggleSidebar() {
    sidebar.classList.toggle("active");
    hamburger.classList.toggle("active");
    overlay.classList.toggle("active");
  }

  if (hamburger && sidebar) {
    hamburger.addEventListener("click", toggleSidebar);
  }

  if (userIcon && sidebar) {
    userIcon.addEventListener("click", toggleSidebar);
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      sidebar.classList.remove("active");
      hamburger.classList.remove("active");
      overlay.classList.remove("active");
    });
  }

  if (overlay) {
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("active");
      hamburger.classList.remove("active");
      overlay.classList.remove("active");
    });
  }
});
  // ===== Animação do nome da empresa (opcional) =====
  const companyName = document.querySelector(".company-name");
  if (companyName) {
    companyName.style.animationPlayState = "running";
    companyName.classList.remove("animated");
    void companyName.offsetWidth;
    companyName.classList.add("animated");
  };
const navLinks = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");
const exportBtn = document.getElementById("exportBtn");
const toast = document.getElementById("toast");
const themeBtn = document.getElementById("themeBtn");

const titles = {
  dashboard: ["Admin Dashboard", "Panel moderno de control y análisis"],
  analytics: ["Analytics", "Métricas visuales de rendimiento"],
  users: ["Users", "Gestión de usuarios registrados"],
  projects: ["Projects", "Control de proyectos recientes"],
  settings: ["Settings", "Configuración general del dashboard"]
};

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    const page = link.dataset.page;

    navLinks.forEach(item => item.classList.remove("active"));
    link.classList.add("active");

    pages.forEach(section => section.classList.remove("active-page"));
    document.getElementById(page).classList.add("active-page");

    pageTitle.textContent = titles[page][0];
    pageSubtitle.textContent = titles[page][1];
  });
});

exportBtn.addEventListener("click", () => {
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
});

if(themeBtn){
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
  });
}
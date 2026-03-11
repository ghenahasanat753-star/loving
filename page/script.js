/* ===== LOVING HOMES JS - DOG RESORT EDITION ===== */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("nav ul");
  const navLinks = document.querySelectorAll("nav ul li a");
  const header = document.querySelector("header");

  // 1. تبديل القائمة (Toggle Menu)
  if (menuToggle) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      navMenu.classList.toggle("active");
      
      // تغيير الأيقونة من ☰ إلى ✕ عند الفتح
      if (navMenu.classList.contains("active")) {
        menuToggle.innerHTML = "✕";
        menuToggle.style.color = "var(--primary)";
      } else {
        menuToggle.innerHTML = "☰";
        menuToggle.style.color = "white";
      }
    });
  }

  // 2. إغلاق القائمة عند النقر على أي رابط
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      menuToggle.innerHTML = "☰";
      menuToggle.style.color = "white";
    });
  });

  // 3. إغلاق القائمة عند النقر خارجها
  document.addEventListener("click", (e) => {
    if (navMenu.classList.contains("active")) {
      if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove("active");
        menuToggle.innerHTML = "☰";
        menuToggle.style.color = "white";
      }
    }
  });

  // 4. تأثير عند التمرير
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.3)";
    } else {
      header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)";
    }
  });
});
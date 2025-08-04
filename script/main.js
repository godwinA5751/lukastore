const menu = document.querySelector(".nav__menu");
const menuBtn = document.querySelector("#open-menu-btn");
const closeBtn = document.querySelector("#close-menu-btn");
const overlay = document.querySelector(".menu-overlay");

// Open navigation menu
const openNav = () => {
  menu.classList.add("active");
  overlay.classList.add("active");
  closeBtn.style.display = "inline-block";
  menuBtn.style.display = "none";
  menuBtn.setAttribute("aria-expanded", "true");
}

// Close navigation menu
const closeNav = () => {
  menu.classList.remove("active");
  overlay.classList.remove("active");
  closeBtn.style.display = "none";
  menuBtn.style.display = "inline-block";
  menuBtn.setAttribute("aria-expanded", "false");
}

// Event Listeners
menuBtn.addEventListener('click', openNav);
closeBtn.addEventListener('click', closeNav);
overlay.addEventListener('click', closeNav);

// Close menu when clicking on a link
document.querySelectorAll('.nav__menu a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      closeNav();
    }
  });
});

// Close menu when pressing Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeNav();
  }
});

// Handle screen resize - UPDATED
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    // Reset menu state on larger screens
    menu.classList.remove("active");
    overlay.classList.remove("active");
    
    // Ensure buttons are hidden on desktop
    menuBtn.style.display = "none";
    closeBtn.style.display = "none";
    
    // Reset ARIA attribute
    menuBtn.setAttribute("aria-expanded", "false");
  } else {
    // On mobile, ensure open button is visible if menu is closed
    if (!menu.classList.contains("active")) {
      menuBtn.style.display = "inline-block";
      closeBtn.style.display = "none";
    }
  }
});

// Initialize on load
window.addEventListener('load', () => {
  if (window.innerWidth > 768) {
    menuBtn.style.display = "none";
    closeBtn.style.display = "none";
  }
});
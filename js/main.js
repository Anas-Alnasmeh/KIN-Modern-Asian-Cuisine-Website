const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// ============================================
// Theme Toggle (Light/Dark Mode)
// ============================================

const themeToggle = document.getElementById("themeToggle");
const htmlElement = document.documentElement;

// Load saved theme preference
const loadTheme = () => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    htmlElement.setAttribute("data-theme", savedTheme);
  } else {
    htmlElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
  }
};

// Toggle theme
const toggleTheme = () => {
  const currentTheme = htmlElement.getAttribute("data-theme") || "dark";
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  htmlElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
};

themeToggle.addEventListener("click", toggleTheme);

// Load theme on page load
loadTheme();

// ============================================
// Mobile Navigation
// ============================================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navLinksItems = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
  document.body.style.overflow = navLinks.classList.contains("active")
    ? "hidden"
    : "";
});

// Close mobile menu on link click
navLinksItems.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
    document.body.style.overflow = "";
  });
});

// ============================================
// Navbar Scroll Effect
// ============================================

const navbar = document.getElementById("navbar");
let lastScroll = 0;

window.addEventListener(
  "scroll",
  debounce(() => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    lastScroll = currentScroll;
  }, 10),
);

// ============================================
// Smooth Scroll for Navigation Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    if (href === "#") return;

    const target = document.querySelector(href);

    if (target) {
      e.preventDefault();

      const navbarHeight = navbar.offsetHeight;
      const targetPosition = target.offsetTop - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ============================================
// Scroll Animations (Intersection Observer)
// ============================================

const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

const fadeOnScroll = () => {
  const elements = document.querySelectorAll(".fade-on-scroll");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  elements.forEach((el) => observer.observe(el));
};

fadeOnScroll();

// ============================================
// Menu Tabs
// ============================================

const menuTabs = document.querySelectorAll(".menu-tab");
const menuCategories = document.querySelectorAll(".menu-category");

menuTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    // Remove active from all tabs and categories
    menuTabs.forEach((t) => t.classList.remove("active"));
    menuCategories.forEach((c) => c.classList.remove("active"));

    // Add active to clicked tab
    tab.classList.add("active");

    // Show corresponding category
    const targetCategory = document.getElementById(tab.dataset.tab);
    if (targetCategory) {
      targetCategory.classList.add("active");
    }
  });
});

// ============================================
// Reservation Form
// ============================================

const reservationForm = document.getElementById("reservationForm");
const dateInput = document.getElementById("date");

// Set minimum date to today
if (dateInput) {
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
}

// Phone number formatting
const phoneInput = document.getElementById("phone");
if (phoneInput) {
  phoneInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/[^\d|\s|\(|\)|\+|\-]/g, "");
    e.target.value = value;
  });
}

// Form submission
if (reservationForm) {
  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Basic validation
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = document.getElementById("guests").value;

    if (!name || !phone || !date || !time || !guests) {
      showNotification("Please fill in all required fields.", "error");
      return;
    }

    // Phone validation
    const phoneClean = phone.replace(/\D/g, "");
    if (phoneClean.length < 10) {
      showNotification(
        "Please enter a valid phone number larger than 9 digits.",
        "error",
      );
      return;
    }

    // Show success modal
    showModal();

    // Reset form
    reservationForm.reset();
  });
}

// ============================================
// Contact Form
// ============================================

const messageForm = document.getElementById("messageForm");

if (messageForm) {
  messageForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(messageForm);
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();

    if (!name || !email || !message) {
      showNotification("Please fill in all fields.", "error");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showNotification("Please enter a valid email address.", "error");
      return;
    }

    showNotification(
      "Message sent successfully! We'll get back to you soon.",
      "success",
    );
    messageForm.reset();
  });
}

// ============================================
// Modal
// ============================================

const modal = document.getElementById("successModal");
const modalClose = document.getElementById("modalClose");
const modalBtn = document.getElementById("modalBtn");

function showModal() {
  if (modal) {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function closeModal() {
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modalBtn) modalBtn.addEventListener("click", closeModal);

// Close modal on outside click
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
    closeLightbox();
  }
});

// ============================================
// Gallery Lightbox
// ============================================

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryItems.forEach((item) => {
  item.addEventListener("click", () => {
    const img = item.querySelector("img");
    const src = img.getAttribute("src");

    // Get higher resolution image for lightbox
    const highResSrc = src.replace(/w=\d+&h=\d+/, "w=1200&h=800");

    lightboxImg.setAttribute("src", highResSrc);
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  });
});

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

if (lightboxClose) {
  lightboxClose.addEventListener("click", closeLightbox);
}

// Close lightbox on outside click
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    closeLightbox();
  }
});

// ============================================
// Notification Toast
// ============================================

function showNotification(message, type = "success") {
  // Create notification element
  const notification = document.createElement("section");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        padding: 1rem 1.5rem;
        background-color: ${type === "success" ? "var(--color-accent-gold)" : "#e74c3c"};
        color: ${type === "success" ? "var(--color-primary-dark)" : "#fff"};
        border-radius: var(--radius-sm);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideIn 0.3s ease;
        max-width: 300px;
    `;

  document.body.appendChild(notification);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease forwards";
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

// Add notification animations to page
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// Animated Counter for Stats
// ============================================

const animateCounter = (element, target) => {
  const duration = 2000;
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const updateCounter = () => {
    current += increment;
    if (current < target) {
      element.textContent = Math.ceil(current);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = target;
    }
  };

  updateCounter();
};

// Observe stats section
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat-number");
        statNumbers.forEach((stat) => {
          const target = parseInt(stat.dataset.target);
          if (!isNaN(target)) {
            animateCounter(stat, target);
          }
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

const statsSection = document.querySelector(".stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

// ============================================
// Active Navigation Link on Scroll
// ============================================

const sections = document.querySelectorAll("section[id]");

const scrollSpy = debounce(() => {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - navbar.offsetHeight - 100;
    const sectionId = section.getAttribute("id");
    const correspondingLink = document.querySelector(
      `.nav-link[href="#${sectionId}"]`,
    );

    if (correspondingLink) {
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinksItems.forEach((link) => link.classList.remove("active-link"));
        correspondingLink.classList.add("active-link");
      }
    }
  });
}, 50);

window.addEventListener("scroll", scrollSpy);

// Add active link styles
const activeLinkStyle = document.createElement("style");
activeLinkStyle.textContent = `
    .nav-link.active-link {
        color: var(--color-accent-gold) !important;
    }
    .nav-link.active-link::after {
        width: 100% !important;
    }
`;
document.head.appendChild(activeLinkStyle);

// ============================================
// Parallax Effect for Hero
// ============================================

const hero = document.querySelector(".hero");

if (hero) {
  window.addEventListener(
    "scroll",
    debounce(() => {
      const scrollY = window.pageYOffset;
      const parallaxSpeed = 0.5;

      if (scrollY < window.innerHeight) {
        hero.style.transform = `translateY(${scrollY * parallaxSpeed}px)`;
      }
    }, 10),
  );
}

// ============================================
// Initialize
// ============================================

document.addEventListener("DOMContentLoaded", () => {
  // Initial check for scroll position
  if (window.pageYOffset > 50) {
    navbar.classList.add("scrolled");
  }
});

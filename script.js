/* ==========================
   NAVIGATION MENU
========================== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const overlay = document.querySelector(".nav-overlay");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("show");
  overlay.classList.toggle("show");
});

overlay.addEventListener("click", () => {
  navLinks.classList.remove("show");
  hamburger.classList.remove("active");
  overlay.classList.remove("show");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    hamburger.classList.remove("active");
    overlay.classList.remove("show");
  });
});

/* Smooth scrolling for internal links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

/* ========== Mobile Accordion Toggle ========== */
const submenuToggle = document.querySelector('.submenu-toggle');
const submenu = document.querySelector('.submenu');

if (submenuToggle && submenu) {
  submenuToggle.addEventListener('click', () => {
    const isOpen = submenu.classList.toggle('open');
    submenuToggle.setAttribute('aria-expanded', isOpen);
  });
}

/* ==========================
   PORTFOLIO FILTER + SEARCH
========================== */
const filterButtons = document.querySelectorAll(".filter-btn");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    portfolioItems.forEach(item => {
      const category = item.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
});

/* Search function */
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();
    portfolioItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      if (text.includes(term)) {
        item.classList.remove("hide");
      } else {
        item.classList.add("hide");
      }
    });
  });
}

/* ==========================
   LIGHTBOX (Image Viewer)
========================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.querySelector(".close-lightbox");

if (lightbox && closeLightbox) {
  portfolioItems.forEach(item => {
    const img = item.querySelector("img");
    if (img) {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightbox.style.display = "flex";
      });
    }
  });

  closeLightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.style.display = "none";
  });
}

const backToTop = document.getElementById("backToTop");

  window.onscroll = function () {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  };

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  async function loadAverage() {
  try {
    const res = await fetch("https://ishow-feedback-backend-1.onrender.com/api/average-rating");//B4 production, change tohttps://ishow-feedback-backend.vercel.app/...
    const data = await res.json();

    if (!data.ok || !data.average) {
      console.error("Average rating missing:", data);
      return;
    }

    // Convert "2.8" (string) → 2.8 (number)
    const avg = parseFloat(data.average);

    // Display it
    document.getElementById("avgRating").textContent = avg.toFixed(1);
  } catch (err) {
    console.error("Error fetching average rating:", err);
  }
  }

  function orderOnWhatsApp(productName) {
  const phone = "234XXXXXXXXXX"; // replace with your number
  const message = `Hello, I want to order ${productName}`;
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
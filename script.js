/* === SCRIPT.JS === */

/* ========== HAMBURGER MENU TOGGLE ========== */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("show");
    });

    // Tutup menu saat salah satu link diklik (khusus mobile)
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("show");
      });
    });
  }
});

/* ========== FADE-IN ANIMATION ON SCROLL ========== */
const fadeElements = document.querySelectorAll(".fade-in");

const appearOnScroll = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.2,
  }
);

fadeElements.forEach((el) => {
  appearOnScroll.observe(el);
});

/* === HERO BACKGROUND SLIDER === */
document.addEventListener("DOMContentLoaded", () => {
  const hero = document.querySelector(".hero-slider");
  
  // Daftar gambar yang akan ditampilkan
  const images = [
    "Industrial automation.png",
    "power.png",
    "Automation-in-Manufacturing.jpg"
  ];

  let current = 0;

  function changeBackground() {
    hero.style.backgroundImage = `url('${images[current]}')`;
    current = (current + 1) % images.length;
  }

  // Tampilkan gambar pertama
  changeBackground();

  // Ganti setiap 5 detik
  setInterval(changeBackground, 5000);
});

/* ========== AUTO HIGHLIGHT NAV LINK ON SCROLL ========== */
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  const scrollY = window.pageYOffset;

  sections.forEach((current) => {
    const sectionHeight = current.offsetHeight;
    const sectionTop = current.offsetTop - 80;
    const sectionId = current.getAttribute("id");
    const navLink = document.querySelector(
      `.nav-links a[href*=${sectionId}]`
    );

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add("active");
    } else {
      navLink?.classList.remove("active");
    }
  });
});

/* ========== OPTIONAL: SMOOTH SCROLLING ========== */
document.querySelectorAll('.nav-links a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: "smooth",
      });
    }
  });
});

function scrollLeft() {
  const track = document.querySelector('.logo-slide-track');
  track.scrollBy({ left: -250, behavior: 'smooth' });
}

function scrollRight() {
  const track = document.querySelector('.logo-slide-track');
  track.scrollBy({ left: 250, behavior: 'smooth' });
}

function sendWhatsAppMessage() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message').value;

  const whatsappNumber = "6281234567890"; // ganti dengan nomor WA perusahaanmu
  const text = `Halo, saya ${name}.\nEmail: ${email}\nTelepon: ${phone}\nPesan: ${message}`;
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  
  window.open(url, "_blank");
}

// === Fade-in on scroll pilot product ===
document.addEventListener("DOMContentLoaded", () => {
  const fadeElements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  fadeElements.forEach((el) => observer.observe(el));
});
// === ARTICLE SECTION ===
const slider = document.querySelector('.article-slider');
const nextBtn = document.querySelector('.next-btn');
const prevBtn = document.querySelector('.prev-btn');

const cardWidth = 320; // lebar card + gap

nextBtn.addEventListener('click', () => {
  slider.scrollLeft += cardWidth;
});

prevBtn.addEventListener('click', () => {
  slider.scrollLeft -= cardWidth;
});




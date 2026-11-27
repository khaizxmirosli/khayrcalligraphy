// Reveal product cards as they enter the viewport.
const cards = document.querySelectorAll(".card");
const revealItems = document.querySelectorAll(".gallery h2, .gallery-subtitle, .about h2, .about p, .contact h2, .contact > p, .social");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  cards.forEach((card) => observer.observe(card));
  const revealObserver = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  cards.forEach((card) => card.classList.add("is-visible"));
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Header shadow on scroll.
const header = document.querySelector("header");
if (header) {
  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

// Image preview.
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeLightbox = document.getElementById("close");
document.querySelectorAll(".zoom-image").forEach((image) => {
  image.addEventListener("click", () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = image.src;
    lightboxImg.alt = image.alt || "Artwork preview";
    lightbox.style.display = "flex";
  });
});
const hideLightbox = () => { if (lightbox) lightbox.style.display = "none"; };
if (closeLightbox) closeLightbox.addEventListener("click", hideLightbox);
if (lightbox) lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) hideLightbox();
});

// Product details and WhatsApp order link.
const popup = document.getElementById("productPopup");
const popupImage = document.getElementById("popupImage");
const popupTitle = document.getElementById("popupTitle");
const popupPrice = document.getElementById("popupPrice");
const popupDetail = document.getElementById("popupDetail");
const popupOrder = document.getElementById("popupOrder");
const hidePopup = () => { if (popup) popup.style.display = "none"; };
document.querySelectorAll(".viewBtn").forEach((button) => {
  button.addEventListener("click", () => {
    if (!popup) return;
    const { name = "Product", price = "", image = "", detail = "" } = button.dataset;
    if (popupImage) { popupImage.src = image; popupImage.alt = name; }
    if (popupTitle) popupTitle.textContent = name;
    if (popupPrice) popupPrice.textContent = price;
    if (popupDetail) popupDetail.innerHTML = detail;
    if (popupOrder) {
      const message = `Assalamualaikum. Saya berminat untuk menempah:\n\nProduk: ${name}\nHarga: ${price}\n\n${detail.replace(/<br\s*\/?\s*>/gi, "\n")}\n\nTerima kasih.`;
      popupOrder.href = `https://wa.me/601125764580?text=${encodeURIComponent(message)}`;
    }
    popup.style.display = "flex";
  });
});
const closePopup = document.querySelector(".close-popup");
if (closePopup) closePopup.addEventListener("click", hidePopup);
if (popup) popup.addEventListener("click", (event) => {
  if (event.target === popup) hidePopup();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { hidePopup(); hideLightbox(); }
});

// Gallery dropdowns.
const galleryBtn = document.getElementById("galleryBtn");
const galleryMenu = document.getElementById("galleryMenu");
const cottonBtn = document.getElementById("cottonBtn");
const cottonMenu = document.getElementById("cottonMenu");
if (galleryBtn && galleryMenu) galleryBtn.addEventListener("click", (event) => {
  event.preventDefault();
  galleryMenu.classList.toggle("show");
  if (!galleryMenu.classList.contains("show") && cottonMenu) cottonMenu.classList.remove("show");
});
if (cottonBtn && cottonMenu) cottonBtn.addEventListener("click", (event) => {
  event.preventDefault();
  event.stopPropagation();
  cottonMenu.classList.toggle("show");
});

// Mobile navigation.
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = navMenu.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  document.addEventListener("click", (event) => {
    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      if (galleryMenu) galleryMenu.classList.remove("show");
      if (cottonMenu) cottonMenu.classList.remove("show");
    }
  });
  navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    if (link !== galleryBtn && link !== cottonBtn) {
      navMenu.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  }));
}

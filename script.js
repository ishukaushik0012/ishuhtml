// =========================================================
// Ishu Kaushik Personal Portfolio — Interactive Scripts
// =========================================================

(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-links a");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const emailText = document.getElementById("email-text");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearSpan = document.getElementById("current-year");

  // 1. Dynamic Footer Year
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Minimal Light Default Theme Persistence
  const savedTheme = localStorage.getItem("ik-theme-mode");
  const initialTheme = savedTheme || "light";
  root.setAttribute("data-theme", initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("ik-theme-mode", next);
    });
  }

  // 3. Mobile Navigation Toggle
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 5. Project Category Filter
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // 6. Copy Email to Clipboard
  if (copyEmailBtn && emailText) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = emailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 2000);
      } catch {
        copyEmailBtn.textContent = "Select & Copy";
      }
    });
  }

  // 7. Contact Form Handler (Static Mailto Fallback + Optional Formspree)
  const FORMSPREE_ENDPOINT = "";

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in your name, email, and message.";
        formStatus.style.color = "#dc2626";
        return;
      }

      if (FORMSPREE_ENDPOINT) {
        try {
          formStatus.textContent = "Sending message...";
          formStatus.style.color = "var(--text-muted)";
          const res = await fetch(FORMSPREE_ENDPOINT, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, email, message }),
          });
          if (res.ok) {
            formStatus.textContent = "Thank you! Your message has been sent.";
            formStatus.style.color = "#059669";
            contactForm.reset();
            return;
          }
          throw new Error("Submission failed");
        } catch {
          formStatus.textContent = "Could not send directly. Please email ishukaushik0012@gmail.com.";
          formStatus.style.color = "#dc2626";
          return;
        }
      }

      const targetEmail = emailText ? emailText.textContent.trim() : "ishukaushik0012@gmail.com";
      const subject = encodeURIComponent(`Message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
      formStatus.textContent = "Opening your email client to send...";
      formStatus.style.color = "var(--accent-2)";
    });
  }

  // 8. Scroll Reveal & Active Nav Highlighting
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll("main section[id]");
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }

  // 9. Portrait Photo Lightbox (Click to Enlarge)
  const lightbox = document.getElementById("photo-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxClose = document.getElementById("lightbox-close");
  const zoomTriggers = document.querySelectorAll(".avatar-zoom-btn");
  let lastFocusedTrigger = null;

  function openLightbox(src, triggerEl) {
    if (!lightbox || !lightboxImg || !src) return;
    lastFocusedTrigger = triggerEl || null;
    lightboxImg.src = src;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      lightbox.classList.add("open");
    });
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (lightbox.classList.contains("open")) return;
      lightbox.hidden = true;
      if (lightboxImg) lightboxImg.src = "";
      if (lastFocusedTrigger) lastFocusedTrigger.focus();
    }, 240);
  }

  zoomTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const img = btn.querySelector("img");
      const src = btn.getAttribute("data-lightbox-src") || (img && img.src);
      openLightbox(src, btn);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
})();

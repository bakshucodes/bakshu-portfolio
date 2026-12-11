(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const CONTACT_EMAIL = "shaikallahbakash420@gmail.com";

  // ---------------------------------------------------------------------------
  // Toast notification helper
  // ---------------------------------------------------------------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 3600);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(helper);
    return ok;
  }

  // ---------------------------------------------------------------------------
  // Footer year
  // ---------------------------------------------------------------------------
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ---------------------------------------------------------------------------
  // Mobile navigation menu
  // ---------------------------------------------------------------------------
  const menuButton = document.getElementById("menu-toggle");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!menuButton || !navLinksContainer) return;
    navLinksContainer.classList.toggle("open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (menuButton && navLinksContainer) {
    menuButton.addEventListener("click", () => {
      const nextState = !navLinksContainer.classList.contains("open");
      setMenuOpen(nextState);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("click", (event) => {
      if (
        navLinksContainer.classList.contains("open") &&
        !navLinksContainer.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && navLinksContainer.classList.contains("open")) {
        setMenuOpen(false);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Active navigation highlight on scroll
  // ---------------------------------------------------------------------------
  const sections = Array.from(document.querySelectorAll("main > section[id]"));

  function setActiveNavLink(sectionId) {
    navLinks.forEach((link) => {
      const matches = link.getAttribute("href") === `#${sectionId}`;
      link.classList.toggle("active", matches);
      if (matches) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const visibleSections = new Map();

    function updateActiveSectionFromScroll() {
      if (window.scrollY < 40) {
        setActiveNavLink("home");
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        const lastSection = sections[sections.length - 1];
        if (lastSection) {
          setActiveNavLink(lastSection.id);
        }
        return;
      }

      let bestId = null;
      let bestDistance = Infinity;
      const anchorY = 120;

      visibleSections.forEach((isVisible, id) => {
        if (!isVisible) return;
        const sectionEl = document.getElementById(id);
        if (!sectionEl) return;
        const distance = Math.abs(sectionEl.getBoundingClientRect().top - anchorY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestId = id;
        }
      });

      if (bestId) {
        setActiveNavLink(bestId);
      }
    }

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleSections.set(entry.target.id, entry.isIntersecting);
        });
        updateActiveSectionFromScroll();
      },
      {
        rootMargin: "-15% 0px -45% 0px",
        threshold: [0, 0.15, 0.35],
      }
    );

    sections.forEach((section) => navObserver.observe(section));
    window.addEventListener("scroll", updateActiveSectionFromScroll, {
      passive: true,
    });
  }

  // ---------------------------------------------------------------------------
  // Subtle scroll reveal animations
  // ---------------------------------------------------------------------------
  const revealTargets = Array.from(document.querySelectorAll("[data-reveal]"));
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealImmediately = [];
    const revealOnScroll = [];

    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        revealImmediately.push(el);
      } else {
        revealOnScroll.push(el);
      }
    });

    revealImmediately.forEach((el) => {
      el.style.transition = "none";
      el.classList.add("is-visible");
      requestAnimationFrame(() => {
        el.style.transition = "";
      });
    });

    if (revealOnScroll.length > 0) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.06,
          rootMargin: "0px 0px -20px 0px",
        }
      );

      revealOnScroll.forEach((el) => revealObserver.observe(el));
    }
  }

  // ---------------------------------------------------------------------------
  // Project category filtering
  // ---------------------------------------------------------------------------
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const isSelected = btn === button;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const visible = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !visible);
      });
    });
  });

  // ---------------------------------------------------------------------------
  // Resume preview / placeholder modal
  // ---------------------------------------------------------------------------
  const openResumeBtn = document.getElementById("open-resume-btn");
  const resumeModal = document.getElementById("resume-modal");
  const closeResumeBtn = document.getElementById("close-resume-btn");
  const dismissResumeBtn = document.getElementById("modal-dismiss-btn");

  function openModal() {
    if (!resumeModal) return;
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeResumeBtn) {
      closeResumeBtn.focus();
    }
  }

  function closeModal() {
    if (!resumeModal || resumeModal.hidden) return;
    resumeModal.hidden = true;
    document.body.style.overflow = "";
    if (openResumeBtn) {
      openResumeBtn.focus();
    }
  }

  if (openResumeBtn && resumeModal) {
    openResumeBtn.addEventListener("click", openModal);

    if (closeResumeBtn) {
      closeResumeBtn.addEventListener("click", closeModal);
    }
    if (dismissResumeBtn) {
      dismissResumeBtn.addEventListener("click", closeModal);
    }

    resumeModal.addEventListener("click", (event) => {
      if (event.target === resumeModal) {
        closeModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (resumeModal && !resumeModal.hidden) {
        closeModal();
      }
      if (navLinksContainer && navLinksContainer.classList.contains("open")) {
        setMenuOpen(false);
        if (menuButton) menuButton.focus();
      }
    }
  });

  // ---------------------------------------------------------------------------
  // Placeholder buttons & contact copy controls
  // ---------------------------------------------------------------------------
  document.querySelectorAll(".repo-placeholder-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.projectName || "this project";
      showToast(`Placeholder: Add the GitHub repo URL for "${name}" in index.html.`);
    });
  });

  document.querySelectorAll(".placeholder-info-btn").forEach((button) => {
    button.addEventListener("click", () => {
      showToast("Placeholder: Replace with your verified LinkedIn URL in index.html.");
    });
  });

  document.querySelectorAll(".copy-btn[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      if (!value) return;

      const originalLabel = button.textContent;
      try {
        await copyToClipboard(value);
        button.textContent = "Copied";
        showToast(`Copied to clipboard: ${value}`);
        window.setTimeout(() => {
          button.textContent = originalLabel;
        }, 1800);
      } catch {
        showToast("Unable to copy automatically. Please copy manually.");
      }
    });
  });

  // ---------------------------------------------------------------------------
  // Contact form validation & mailto/copy workflow
  // ---------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const copyDraftBtn = document.getElementById("copy-draft-btn");
  const formStatus = document.getElementById("form-status");

  function setFormStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.classList.remove("is-error", "is-success");
    if (type === "error") formStatus.classList.add("is-error");
    if (type === "success") formStatus.classList.add("is-success");
  }

  function validateForm() {
    if (!contactForm) return null;
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();

    if (!name || !email || !subject || !message) {
      setFormStatus("Please fill in your name, email, subject, and message.", "error");
      return null;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setFormStatus("Please enter a valid email address.", "error");
      return null;
    }

    return { name, email, subject, message };
  }

  function buildEmailBody({ name, email, message }) {
    return `Name: ${name}\nEmail: ${email}\n\n${message}`;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = validateForm();
      if (!data) return;

      const body = buildEmailBody(data);
      const mailtoUrl =
        `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(data.subject)}` +
        `&body=${encodeURIComponent(body)}`;

      setFormStatus(
        "Opening your email client with a pre-filled draft. You can also use 'Copy Message Text' for webmail.",
        "success"
      );
      window.location.href = mailtoUrl;
    });
  }

  if (copyDraftBtn && contactForm) {
    copyDraftBtn.addEventListener("click", async () => {
      const data = validateForm();
      if (!data) return;

      const formatted = `To: ${CONTACT_EMAIL}\nSubject: ${data.subject}\n\n${buildEmailBody(data)}`;
      try {
        await copyToClipboard(formatted);
        setFormStatus(
          "Formatted message copied to your clipboard. Ready to paste into any email client.",
          "success"
        );
        showToast("Message draft copied to clipboard.");
      } catch {
        setFormStatus("Could not access clipboard. Please use Compose Email instead.", "error");
      }
    });
  }
})();

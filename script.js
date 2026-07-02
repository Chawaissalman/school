/* ==========================================================================
   RISING STAR SCHOOL — MIRAK SIAL
   Vanilla JavaScript · No libraries
   ⛔ The school staff should NOT edit this file — edit data.js instead!

   Modules:
     1. Render Notice Board from data.js
     2. Render Hall of Fame from data.js
     3. Render Faculty from data.js
     4. Sticky header (transparent → solid)
     5. Mobile slide-in menu
     6. Active-link highlighting on scroll
     7. Academics tabbed interface
     8. Web3Forms submission + success modal
     9. Scroll-reveal animations
    10. Footer year
   ========================================================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* ------------------------------------------------------------------
     Helper: escape user-editable text before inserting it into HTML.
     This keeps the page safe even if odd characters end up in data.js.
     ------------------------------------------------------------------ */
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  /* Helper: if a photo fails to load (wrong file name, missing file),
     swap in a neutral placeholder instead of showing a broken image.   */
  const FALLBACK_IMG =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'>
         <rect width='100%' height='100%' fill='%23f4efe3'/>
         <text x='50%' y='50%' font-family='sans-serif' font-size='24'
               fill='%235a6a85' text-anchor='middle'>Photo coming soon</text>
       </svg>`
    );

  const safeImg = (img) => {
    img.addEventListener("error", () => { img.src = FALLBACK_IMG; }, { once: true });
  };

  // All editable content lives in data.js, exposed as window.SITE_DATA
  const DATA = window.SITE_DATA || { notices: [], topStudents: [], teachers: [] };


  /* ------------------------------------------------------------------
     1. NOTICE BOARD — build a card for every item in DATA.notices
     ------------------------------------------------------------------ */
  const noticeGrid = document.getElementById("noticeGrid");

  if (noticeGrid) {
    DATA.notices.forEach((notice) => {
      const card = document.createElement("article");
      card.className = "notice-card reveal";
      card.innerHTML = `
        <div class="notice-card__meta">
          <span class="notice-card__tag">${esc(notice.tag)}</span>
          <span class="notice-card__date">
            <i class="fa-regular fa-calendar" aria-hidden="true"></i> ${esc(notice.date)}
          </span>
        </div>
        <h3 class="notice-card__title">${esc(notice.title)}</h3>
        <p class="notice-card__text">${esc(notice.text)}</p>
      `;
      noticeGrid.appendChild(card);
    });
  }


  /* ------------------------------------------------------------------
     2. HALL OF FAME — build a card for every item in DATA.topStudents
     ------------------------------------------------------------------ */
  const achieverGrid = document.getElementById("achieverGrid");

  if (achieverGrid) {
    DATA.topStudents.forEach((student) => {
      const card = document.createElement("article");
      card.className = "achiever-card reveal";
      card.innerHTML = `
        <div class="achiever-card__media">
          <img src="${esc(student.image)}" alt="Photograph of ${esc(student.name)}" loading="lazy" />
          <span class="achiever-card__ribbon">
            <i class="fa-solid fa-medal" aria-hidden="true"></i> ${esc(student.marks)}
          </span>
        </div>
        <div class="achiever-card__body">
          <h3 class="achiever-card__name">${esc(student.name)}</h3>
          <p class="achiever-card__class">${esc(student.studentClass)}</p>
          <p class="achiever-card__achievement">${esc(student.achievement)}</p>
        </div>
      `;
      safeImg(card.querySelector("img"));
      achieverGrid.appendChild(card);
    });
  }


  /* ------------------------------------------------------------------
     3. FACULTY — build a card for every item in DATA.teachers
     ------------------------------------------------------------------ */
  const facultyGrid = document.getElementById("facultyGrid");

  if (facultyGrid) {
    DATA.teachers.forEach((teacher) => {
      const card = document.createElement("article");
      card.className = "faculty-card reveal";
      card.innerHTML = `
        <div class="faculty-card__media">
          <img src="${esc(teacher.image)}" alt="Photograph of ${esc(teacher.name)}" loading="lazy" />
        </div>
        <div class="faculty-card__body">
          <h3 class="faculty-card__name">${esc(teacher.name)}</h3>
          <p class="faculty-card__designation">${esc(teacher.designation)}</p>
          <p class="faculty-card__qualifications">
            <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>
            ${esc(teacher.qualifications)}
          </p>
        </div>
      `;
      safeImg(card.querySelector("img"));
      facultyGrid.appendChild(card);
    });
  }


  /* ------------------------------------------------------------------
     4. STICKY HEADER — solid background after the user scrolls
     ------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");

  const updateHeader = () => {
    header.classList.toggle("scrolled", window.scrollY > 60);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });


  /* ------------------------------------------------------------------
     5. MOBILE MENU — hamburger toggles slide-in drawer + overlay
     ------------------------------------------------------------------ */
  const navToggle  = document.getElementById("navToggle");
  const navLinks   = document.getElementById("navLinks");
  const navOverlay = document.getElementById("navOverlay");

  const openMenu = () => {
    navLinks.classList.add("is-open");
    navToggle.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    navOverlay.hidden = false;
    requestAnimationFrame(() => navOverlay.classList.add("is-visible"));
    document.body.classList.add("no-scroll");
  };

  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    navOverlay.classList.remove("is-visible");
    document.body.classList.remove("no-scroll");
    setTimeout(() => { navOverlay.hidden = true; }, 300);
  };

  navToggle.addEventListener("click", () => {
    navLinks.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  navOverlay.addEventListener("click", closeMenu);

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });


  /* ------------------------------------------------------------------
     6. ACTIVE LINK HIGHLIGHTING — track the section in view
     ------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");
  const linkMap  = {};

  document.querySelectorAll(".nav__link").forEach((link) => {
    linkMap[link.getAttribute("href")] = link;
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        document.querySelectorAll(".nav__link").forEach((l) => l.classList.remove("is-active"));
        if (linkMap[id]) linkMap[id].classList.add("is-active");
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));


  /* ------------------------------------------------------------------
     7. ACADEMICS TABS — accessible tab switching
     ------------------------------------------------------------------ */
  const tabButtons = Array.from(document.querySelectorAll(".tabs__btn"));
  const tabPanels  = Array.from(document.querySelectorAll(".tabs__panel"));

  const activateTab = (button) => {
    const target = button.dataset.tab;

    tabButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
      btn.tabIndex = isActive ? 0 : -1;
    });

    tabPanels.forEach((panel) => {
      const isMatch = panel.dataset.panel === target;
      panel.hidden = !isMatch;
      panel.classList.toggle("is-active", isMatch);
    });
  };

  tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => activateTab(button));

    // Arrow-key navigation (WAI-ARIA tabs pattern)
    button.addEventListener("keydown", (e) => {
      let newIndex = null;
      if (e.key === "ArrowRight") newIndex = (index + 1) % tabButtons.length;
      if (e.key === "ArrowLeft")  newIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      if (newIndex !== null) {
        e.preventDefault();
        tabButtons[newIndex].focus();
        activateTab(tabButtons[newIndex]);
      }
    });
  });


  /* ------------------------------------------------------------------
     8. ADMISSION FORM — submit to Web3Forms via fetch, show modal
     ------------------------------------------------------------------ */
  const form          = document.getElementById("admissionForm");
  const formError     = document.getElementById("formError");
  const formErrorText = document.getElementById("formErrorText");
  const submitBtn     = document.getElementById("submitBtn");
  const modal         = document.getElementById("successModal");
  let   lastFocused   = null;

  const openModal = () => {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add("no-scroll");
    modal.querySelector(".btn").focus();
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocused) lastFocused.focus();
  };

  modal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  // One Escape handler covers both the modal and the mobile menu
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeModal();
    if (navLinks.classList.contains("is-open")) closeMenu();
  });

  const showError = (message) => {
    formErrorText.textContent = message;
    formError.hidden = false;
  };

  // Simple validators
  const isFilled = (v) => v.trim().length > 0;
  const isEmail  = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const isPhone  = (v) => /^[0-9+\-\s()]{7,18}$/.test(v.trim());

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // --- Client-side validation -------------------------------------
    let valid = true;
    const setState = (input, ok) => {
      input.closest(".form__field").classList.toggle("is-invalid", !ok);
      if (!ok) valid = false;
    };

    setState(form.elements.name,    isFilled(form.elements.name.value));
    setState(form.elements.email,   isEmail(form.elements.email.value));
    setState(form.elements.phone,   isPhone(form.elements.phone.value));
    setState(form.elements.message, isFilled(form.elements.message.value));

    if (!valid) {
      showError("Please fill in all required fields correctly.");
      const firstInvalid = form.querySelector(".is-invalid input, .is-invalid textarea");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // --- Guard: remind the owner to add their real Web3Forms key ----
    const accessKey = form.elements.access_key.value;
    if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE") {
      showError("The form is not connected yet. The website owner must add a free Web3Forms access key in index.html.");
      return;
    }

    // --- Send to Web3Forms -------------------------------------------
    formError.hidden = true;
    submitBtn.disabled = true;
    submitBtn.querySelector("span").textContent = "Sending…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const result = await response.json();

      if (result.success) {
        form.reset();
        openModal();
      } else {
        showError(result.message || "Something went wrong. Please try again, or call the school office.");
      }
    } catch (err) {
      // Network failure (no internet, blocked request, etc.)
      showError("Could not send the message. Please check your internet connection and try again.");
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector("span").textContent = "Submit Inquiry";
    }
  });

  // Clear a field's error state as soon as the user edits it again
  form.querySelectorAll("input, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      input.closest(".form__field")?.classList.remove("is-invalid");
    });
  });


  /* ------------------------------------------------------------------
     9. SCROLL REVEAL — fade-up elements as they enter the viewport.
        Runs AFTER the dynamic cards are rendered so they're included.
     ------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));


  /* ------------------------------------------------------------------
     10. FOOTER YEAR
     ------------------------------------------------------------------ */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});

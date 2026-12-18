document.addEventListener("DOMContentLoaded", () => {
  const ADMIN_ID = "Manjeet.singh2004@@";
  const ADMIN_PASS = "Manjeet882479@@##";
  const STORAGE_KEY = "manjeet_working_entries_v1";

  const preloader = document.getElementById("preloader");
  const heroImage = document.getElementById("heroImage");

  const header = document.querySelector(".site-header");
  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navMenu");
  const year = document.getElementById("year");
  const toast = document.getElementById("toast");
  const downloadBtns = document.querySelectorAll("[data-resume-download]");
  const homeLinks = document.querySelectorAll(".go-home");

  const openAdminBtn = document.getElementById("openAdminBtn");
  const closeAdminBtn = document.getElementById("closeAdminBtn");
  const adminModal = document.getElementById("adminModal");
  const adminLoginView = document.getElementById("adminLoginView");
  const adminPanelView = document.getElementById("adminPanelView");
  const adminLoginForm = document.getElementById("adminLoginForm");
  const logoutAdminBtn = document.getElementById("logoutAdminBtn");
  const loginError = document.getElementById("loginError");
  const addWorkForm = document.getElementById("addWorkForm");
  const workingList = document.getElementById("workingList");

  // Reveal site only after window & hero image finish loading
  let siteRevealed = false;
  const revealSite = () => {
    if (siteRevealed) return;
    siteRevealed = true;
    document.body.classList.remove("is-loading");
    if (preloader) {
      preloader.classList.add("done");
      setTimeout(() => {
        preloader.remove();
      }, 500);
    }
  };

  const waitForEverything = () => {
    const windowLoaded = document.readyState === "complete";
    const imageReady =
      !heroImage || (heroImage.complete && heroImage.naturalWidth > 0);

    if (windowLoaded && imageReady) {
      revealSite();
    }
  };

  window.addEventListener("load", waitForEverything);
  if (heroImage) {
    heroImage.addEventListener("load", waitForEverything);
    heroImage.addEventListener("error", revealSite);
  }
  // Safety fallback after 6s on slow connections
  setTimeout(revealSite, 6000);

  if (year) year.textContent = new Date().getFullYear();

  homeLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      if (nav && toggle) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 16);
    },
    { passive: true }
  );

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a:not(.go-home)").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  downloadBtns.forEach((btn) => {
    btn.addEventListener("click", () => showToast("Downloading Manjeet Singh's Resume..."));
  });

  const renderSavedEntries = () => {
    if (!workingList) return;
    workingList.querySelectorAll("[data-custom-entry]").forEach((el) => el.remove());

    let entries = [];
    try {
      entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      entries = [];
    }

    entries.forEach((item) => {
      const article = document.createElement("article");
      article.className = "card working-item";
      article.setAttribute("data-custom-entry", "true");

      const top = document.createElement("div");
      top.className = "working-top";

      const info = document.createElement("div");
      const meta = document.createElement("div");
      meta.className = "card-meta";
      meta.textContent = item.period;

      const role = document.createElement("h3");
      role.textContent = item.role;

      const company = document.createElement("p");
      company.className = "company-name";
      company.textContent = item.company;

      info.append(meta, role, company);
      top.appendChild(info);
      article.appendChild(top);

      if (Array.isArray(item.points) && item.points.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "bullet-list";
        item.points.forEach((pt) => {
          const li = document.createElement("li");
          li.textContent = pt;
          ul.appendChild(li);
        });
        article.appendChild(ul);
      }

      workingList.prepend(article);
    });
  };

  renderSavedEntries();

  const openModal = () => {
    if (!adminModal) return;
    adminModal.classList.add("open");
    adminModal.setAttribute("aria-hidden", "false");
    if (loginError) loginError.textContent = "";
  };

  const closeModal = () => {
    if (!adminModal) return;
    adminModal.classList.remove("open");
    adminModal.setAttribute("aria-hidden", "true");
  };

  if (openAdminBtn) openAdminBtn.addEventListener("click", openModal);
  if (closeAdminBtn) closeAdminBtn.addEventListener("click", closeModal);
  if (adminModal) {
    adminModal.addEventListener("click", (e) => {
      if (e.target === adminModal) closeModal();
    });
  }

  if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("adminIdInput").value.trim();
      const pass = document.getElementById("adminPassInput").value;

      if (id === ADMIN_ID && pass === ADMIN_PASS) {
        adminLoginView.hidden = true;
        adminPanelView.hidden = false;
        loginError.textContent = "";
        showToast("Admin Login Successful");
      } else {
        loginError.textContent = "Invalid Admin ID or Password.";
      }
    });
  }

  if (logoutAdminBtn) {
    logoutAdminBtn.addEventListener("click", () => {
      adminPanelView.hidden = true;
      adminLoginView.hidden = false;
      adminLoginForm.reset();
      showToast("Logged out");
    });
  }

  if (addWorkForm) {
    addWorkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const company = document.getElementById("workCompany").value.trim();
      const role = document.getElementById("workRole").value.trim();
      const period = document.getElementById("workPeriod").value.trim();
      const rawPoints = document.getElementById("workPoints").value.trim();
      const points = rawPoints
        ? rawPoints.split("\n").map((s) => s.trim()).filter(Boolean)
        : [];

      if (!company || !role || !period) return;

      let entries = [];
      try {
        entries = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      } catch {
        entries = [];
      }

      entries.push({ company, role, period, points });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      renderSavedEntries();
      addWorkForm.reset();
      closeModal();
      showToast("New working experience added!");
    });
  }
});

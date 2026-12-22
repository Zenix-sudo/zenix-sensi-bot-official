/**
 * ZENIX SENSI BOT — Interactive Website Logic
 * Handles mobile nav, screenshot lightbox, FAQ accordions, APK download state, and bilingual manual toggle.
 */
document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Lightbox for screenshots
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.querySelector(".lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = el.getAttribute("data-src") || el.querySelector("img")?.src || "";
      if (lightboxCaption) lightboxCaption.textContent = el.getAttribute("data-caption") || "";
      lightbox.classList.add("open");
    });
  });

  if (lightbox && closeBtn) {
    const close = () => lightbox.classList.remove("open");
    closeBtn.addEventListener("click", close);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  // FAQ Accordions
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item.open").forEach((o) => o.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });

  // Bilingual Manual Switcher
  const langBtns = document.querySelectorAll("[data-lang-btn]");
  const langPanels = document.querySelectorAll("[data-lang-panel]");
  if (langBtns.length && langPanels.length) {
    langBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-lang-btn");
        langBtns.forEach((b) => b.classList.toggle("active", b === btn));
        langPanels.forEach((p) => {
          p.style.display = p.getAttribute("data-lang-panel") === target ? "block" : "none";
        });
      });
    });
  }

  // APK Download Configuration Handler
  if (typeof ZENIX_CONFIG !== "undefined") {
    const rawUrl = (ZENIX_CONFIG.apkDownloadUrl || "").trim();
    const isConfigured =
      rawUrl !== "" &&
      rawUrl !== "[ADD_OFFICIAL_APK_DOWNLOAD_URL]" &&
      /^https?:\/\//i.test(rawUrl);

    document.querySelectorAll("[data-apk-btn]").forEach((btn) => {
      if (isConfigured) {
        btn.href = rawUrl;
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
        btn.textContent = `Download APK v${ZENIX_CONFIG.version}`;
      } else {
        btn.href = "#download-status";
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-secondary");
        btn.textContent = "Download Coming Soon";
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const notice = document.getElementById("download-status");
          if (notice) notice.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
    });

    const statusBox = document.getElementById("download-status");
    if (statusBox) {
      if (isConfigured) {
        const fallbackHtml = ZENIX_CONFIG.fallbackDownloadUrl
          ? `<br><a href="${ZENIX_CONFIG.fallbackDownloadUrl}" style="color:var(--green-hi);text-decoration:underline;" target="_blank" rel="noopener">Use fallback direct link</a>`
          : "";
        statusBox.className = "notice";
        statusBox.innerHTML = `<strong>Direct Download Ready:</strong> Version ${ZENIX_CONFIG.version} (${ZENIX_CONFIG.packageName}) is configured and ready to download.${fallbackHtml}`;
      } else {
        statusBox.className = "notice notice-warn";
        statusBox.innerHTML = `<strong>Download Coming Soon:</strong> The official APK release URL is not yet configured in <code>config.js</code>. Replace <code>[ADD_OFFICIAL_APK_DOWNLOAD_URL]</code> with your verified GitHub Release asset link to enable direct downloads.`;
      }
    }

    document.querySelectorAll("[data-cfg-version]").forEach((el) => (el.textContent = ZENIX_CONFIG.version));
    document.querySelectorAll("[data-cfg-pkg]").forEach((el) => (el.textContent = ZENIX_CONFIG.packageName));
    document.querySelectorAll("[data-cfg-os]").forEach((el) => (el.textContent = ZENIX_CONFIG.minOS));
    document.querySelectorAll("[data-cfg-size]").forEach((el) => (el.textContent = ZENIX_CONFIG.apkFileSize));
    document.querySelectorAll("[data-cfg-date]").forEach((el) => (el.textContent = ZENIX_CONFIG.releaseDate));
  }
});

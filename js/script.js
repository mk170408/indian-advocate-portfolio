/* ==========================================================================
   ADVOCATE & LAWYER PORTFOLIO — INTERACTIVE SCRIPTS (Vanilla JS)
   Handles: Config Hydration, Active Nav, Scroll Effects, Reveal Animations,
            Practice Area Modal, Insights Filter + Reader Modal,
            Contact Form Validation (EmailJS-ready), and Back-to-Top Button.
   ========================================================================== */

(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};

  // ------------------------------------------------------------------------
  // 1. Hydrate shared text & links from SITE_CONFIG
  // ------------------------------------------------------------------------
  function hydrateConfig() {
    document.querySelectorAll("[data-config]").forEach(function (el) {
      const key = el.getAttribute("data-config");
      const value = resolvePath(config, key);
      if (value) {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-config-href]").forEach(function (el) {
      const key = el.getAttribute("data-config-href");
      const value = resolvePath(config, key);
      if (value) {
        el.setAttribute("href", value);
      }
    });

    // Hydrate WhatsApp links
    document.querySelectorAll("[data-whatsapp-link]").forEach(function (el) {
      if (config.whatsappNumber && !config.whatsappNumber.includes("X")) {
        const encodedMsg = encodeURIComponent(config.whatsappMessage || "Hello, I would like to enquire regarding a legal consultation.");
        el.setAttribute("href", "https://wa.me/" + config.whatsappNumber + "?text=" + encodedMsg);
      } else {
        // Keep link safe and clearly point user to configure WhatsApp number
        el.setAttribute("href", "contact.html#whatsapp-note");
        el.addEventListener("click", function (event) {
          if (window.location.pathname.endsWith("contact.html")) {
            event.preventDefault();
            showToastNotice("WhatsApp placeholder active. Update whatsappNumber in js/config.js with your real number before publishing.");
          }
        });
      }
    });

    // Hydrate Footer Designer Credit
    if (config.designerCredit) {
      document.querySelectorAll("[data-designer-credit]").forEach(function (wrap) {
        const prefix = config.designerCredit.prefix || "Designed & Developed By";
        const name = config.designerCredit.name || "Manushri Kale";
        const url = config.designerCredit.linkedinUrl || "https://www.linkedin.com/";
        wrap.innerHTML =
          prefix +
          ' <a href="' +
          escapeAttr(url) +
          '" target="_blank" rel="noopener noreferrer" aria-label="' +
          escapeAttr(name + " on LinkedIn (opens in a new tab)") +
          '">' +
          escapeHtml(name) +
          ' <i class="bi bi-linkedin" aria-hidden="true"></i></a>';
      });
    }

    // Current year in copyright
    const yearEl = document.querySelectorAll("[data-current-year]");
    const year = new Date().getFullYear();
    yearEl.forEach(function (el) {
      el.textContent = year;
    });

    // Hydrate Google Maps embed on contact page if configured
    const mapContainer = document.getElementById("mapEmbedContainer");
    if (mapContainer && config.googleMapsEmbedUrl) {
      const iframe = document.createElement("iframe");
      iframe.src = config.googleMapsEmbedUrl;
      iframe.className = "map-embed-frame shadow-sm";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      iframe.title = "Office Location Map";
      iframe.setAttribute("allowfullscreen", "");
      mapContainer.innerHTML = "";
      mapContainer.appendChild(iframe);
    }
  }

  function resolvePath(obj, path) {
    return path.split(".").reduce(function (acc, part) {
      return acc && acc[part] !== undefined ? acc[part] : null;
    }, obj);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    return escapeHtml(str);
  }

  // ------------------------------------------------------------------------
  // 2. Highlight active navigation link
  // ------------------------------------------------------------------------
  function setActiveNavLink() {
    const rawPath = window.location.pathname.split("/").pop();
    const currentPage = rawPath === "" ? "index.html" : rawPath.toLowerCase();

    document.querySelectorAll(".site-navbar .nav-link").forEach(function (link) {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === currentPage) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
      } else {
        link.classList.remove("active");
        link.removeAttribute("aria-current");
      }
    });
  }

  // ------------------------------------------------------------------------
  // 3. Sticky navbar scroll effect + Back-to-top button
  // ------------------------------------------------------------------------
  function initScrollControls() {
    const navbar = document.querySelector(".site-navbar");
    const backToTopBtn = document.getElementById("backToTopBtn");

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (navbar) {
        navbar.classList.toggle("scrolled", y > 40);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle("visible", y > 320);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // ------------------------------------------------------------------------
  // 4. Scroll Reveal Animations (IntersectionObserver)
  // ------------------------------------------------------------------------
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  // ------------------------------------------------------------------------
  // 5. Practice Areas Modal (practice-areas.html)
  // ------------------------------------------------------------------------
  function initPracticeAreas() {
    const grid = document.getElementById("practiceAreasGrid");
    const modalEl = document.getElementById("practiceAreaModal");
    if (!grid || !Array.isArray(config.practiceAreas)) return;

    grid.innerHTML = config.practiceAreas
      .map(function (area, idx) {
        const delayClass = idx % 3 === 1 ? " reveal-delay-1" : "";
        const listHtml = area.assistance
          .map(function (item) {
            return '<li><i class="bi bi-check2-circle" aria-hidden="true"></i><span>' + escapeHtml(item) + "</span></li>";
          })
          .join("");

        return (
          '<div class="col-12 col-md-6 col-xl-4 reveal' + delayClass + '">' +
          '  <article class="legal-card" id="' + escapeAttr(area.id) + '">' +
          '    <div class="d-flex align-items-center justify-content-between mb-2">' +
          '      <div class="legal-icon-box mb-0"><i class="bi ' + escapeAttr(area.icon) + '" aria-hidden="true"></i></div>' +
          '      <span class="card-category-tag mb-0">' + escapeHtml(area.category) + "</span>" +
          "    </div>" +
          '    <h3 class="mt-3">' + escapeHtml(area.title) + "</h3>" +
          "    <p>" + escapeHtml(area.summary) + "</p>" +
          '    <ul class="legal-card-list">' + listHtml + "</ul>" +
          '    <div class="mt-auto d-flex flex-wrap gap-2 pt-2">' +
          '      <button type="button" class="btn btn-outline-navy btn-sm flex-grow-1" data-practice-id="' + escapeAttr(area.id) + '">' +
          '        Learn More <i class="bi bi-arrow-right ms-1" aria-hidden="true"></i>' +
          "      </button>" +
          '      <a href="contact.html?service=' + encodeURIComponent(area.title) + '" class="btn btn-gold btn-sm flex-grow-1">' +
          '        Consultation' +
          "      </a>" +
          "    </div>" +
          "  </article>" +
          "</div>"
        );
      })
      .join("");

    // Re-observe newly injected cards for reveal animation
    initScrollReveal();

    if (modalEl && window.bootstrap) {
      const bsModal = new window.bootstrap.Modal(modalEl);
      grid.addEventListener("click", function (event) {
        const trigger = event.target.closest("[data-practice-id]");
        if (!trigger) return;
        const areaId = trigger.getAttribute("data-practice-id");
        const area = config.practiceAreas.find(function (p) {
          return p.id === areaId;
        });
        if (!area) return;

        modalEl.querySelector("#practiceModalTitle").textContent = area.title;
        modalEl.querySelector("#practiceModalCategory").textContent = area.category;
        modalEl.querySelector("#practiceModalDetails").textContent = area.details;
        modalEl.querySelector("#practiceModalList").innerHTML = area.assistance
          .map(function (item) {
            return '<li class="mb-2 d-flex gap-2 align-items-start"><i class="bi bi-check2-circle text-gold-dark mt-1" aria-hidden="true"></i><span>' + escapeHtml(item) + "</span></li>";
          })
          .join("");
        modalEl.querySelector("#practiceModalConsultLink").setAttribute(
          "href",
          "contact.html?service=" + encodeURIComponent(area.title)
        );
        bsModal.show();
      });
    }
  }

  // ------------------------------------------------------------------------
  // 6. Legal Insights Filtering & Article Modal (insights.html)
  // ------------------------------------------------------------------------
  function initInsights() {
    const grid = document.getElementById("insightsGrid");
    const filtersWrap = document.getElementById("insightFilters");
    const modalEl = document.getElementById("insightModal");
    if (!grid || !Array.isArray(config.insights)) return;

    function renderCards(selectedCategory) {
      const filtered =
        selectedCategory === "All"
          ? config.insights
          : config.insights.filter(function (a) {
              return a.category === selectedCategory;
            });

      const emptyState = document.getElementById("insightsEmptyState");
      if (!filtered.length) {
        grid.innerHTML = "";
        if (emptyState) emptyState.classList.remove("d-none");
        return;
      }
      if (emptyState) emptyState.classList.add("d-none");

      grid.innerHTML = filtered
        .map(function (article) {
          return (
            '<div class="col-12 col-md-6 col-lg-4">' +
            '  <article class="insight-card h-100">' +
            '    <div class="insight-card-img-wrap">' +
            '      <img src="' + escapeAttr(article.image) + '" alt="' + escapeAttr(article.title) + '" loading="lazy" />' +
            "    </div>" +
            '    <div class="insight-card-body">' +
            '      <div class="d-flex justify-content-between align-items-center mb-2">' +
            '        <span class="card-category-tag mb-0">' + escapeHtml(article.category) + "</span>" +
            '        <span class="small text-muted"><i class="bi bi-clock me-1" aria-hidden="true"></i>' + escapeHtml(article.readTime) + "</span>" +
            "      </div>" +
            '      <h3 class="h5 fw-semibold mb-2">' + escapeHtml(article.title) + "</h3>" +
            '      <p class="small mb-3">' + escapeHtml(article.excerpt) + "</p>" +
            '      <div class="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">' +
            '        <span class="small text-muted">' + escapeHtml(article.date) + "</span>" +
            '        <button type="button" class="btn btn-outline-navy btn-sm" data-insight-id="' + escapeAttr(article.id) + '">' +
            '          Read Summary <i class="bi bi-book ms-1" aria-hidden="true"></i>' +
            "        </button>" +
            "      </div>" +
            "    </div>" +
            "  </article>" +
            "</div>"
          );
        })
        .join("");
    }

    // Build category buttons dynamically
    if (filtersWrap) {
      const categories = ["All"];
      config.insights.forEach(function (item) {
        if (categories.indexOf(item.category) === -1) {
          categories.push(item.category);
        }
      });

      filtersWrap.innerHTML = categories
        .map(function (cat, idx) {
          return (
            '<button type="button" class="filter-btn' +
            (idx === 0 ? " active" : "") +
            '" data-filter="' +
            escapeAttr(cat) +
            '" aria-pressed="' +
            (idx === 0 ? "true" : "false") +
            '">' +
            escapeHtml(cat) +
            "</button>"
          );
        })
        .join("");

      filtersWrap.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-filter]");
        if (!btn) return;
        filtersWrap.querySelectorAll(".filter-btn").forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
        renderCards(btn.getAttribute("data-filter"));
      });
    }

    renderCards("All");

    // Modal reader
    if (modalEl && window.bootstrap) {
      const bsModal = new window.bootstrap.Modal(modalEl);
      grid.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-insight-id]");
        if (!btn) return;
        const id = btn.getAttribute("data-insight-id");
        const article = config.insights.find(function (a) {
          return a.id === id;
        });
        if (!article) return;

        modalEl.querySelector("#insightModalCategory").textContent = article.category + " • " + article.readTime;
        modalEl.querySelector("#insightModalTitle").textContent = article.title;
        modalEl.querySelector("#insightModalDisclaimer").textContent = article.disclaimer;
        modalEl.querySelector("#insightModalBody").innerHTML = article.content
          .map(function (para) {
            return "<p>" + escapeHtml(para) + "</p>";
          })
          .join("");
        bsModal.show();
      });
    }
  }

  // ------------------------------------------------------------------------
  // 7. Contact Form Pre-Selection & Validation (EmailJS-ready)
  // ------------------------------------------------------------------------
  function initContactForm() {
    const form = document.getElementById("contactEnquiryForm");
    if (!form) return;

    // Pre-select legal service from URL query param (?service=...)
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    const serviceSelect = document.getElementById("legalService");
    if (serviceParam && serviceSelect) {
      const options = Array.from(serviceSelect.options);
      const match = options.find(function (opt) {
        return opt.value.toLowerCase() === serviceParam.toLowerCase() ||
               opt.text.toLowerCase().includes(serviceParam.toLowerCase());
      });
      if (match) {
        serviceSelect.value = match.value;
      } else {
        const customOpt = document.createElement("option");
        customOpt.value = serviceParam;
        customOpt.textContent = serviceParam;
        serviceSelect.appendChild(customOpt);
        serviceSelect.value = serviceParam;
      }
    }

    // Restrict preferred date to today or later
    const dateInput = document.getElementById("preferredDate");
    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.setAttribute("min", today);
    }

    const statusAlert = document.getElementById("formStatusAlert");
    const submitBtn = document.getElementById("submitEnquiryBtn");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      event.stopPropagation();

      // Custom phone check (allow Indian 10-digit or +91 formats)
      const phoneInput = document.getElementById("phoneNumber");
      if (phoneInput) {
        const cleaned = phoneInput.value.replace(/[\s\-()]/g, "");
        const validPhone = /^(\+?\d{10,13})$/.test(cleaned);
        phoneInput.setCustomValidity(validPhone ? "" : "Please enter a valid 10-digit phone number.");
      }

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        if (statusAlert) {
          statusAlert.className = "alert alert-danger mt-3";
          statusAlert.innerHTML =
            '<i class="bi bi-exclamation-triangle-fill me-2" aria-hidden="true"></i>Please review and complete the highlighted required fields before submitting.';
          statusAlert.classList.remove("d-none");
        }
        return;
      }

      form.classList.add("was-validated");

      const payload = {
        full_name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("emailAddress").value.trim(),
        phone: document.getElementById("phoneNumber").value.trim(),
        legal_service: serviceSelect ? serviceSelect.value : "",
        preferred_date: dateInput ? dateInput.value : "Not specified",
        case_description: document.getElementById("caseDescription").value.trim()
      };

      // Check if EmailJS is actually enabled & configured
      const emailCfg = config.emailJS || {};
      const isEmailJSConfigured =
        emailCfg.enabled === true &&
        emailCfg.publicKey &&
        !emailCfg.publicKey.includes("YOUR_") &&
        emailCfg.serviceId &&
        !emailCfg.serviceId.includes("YOUR_") &&
        emailCfg.templateId &&
        !emailCfg.templateId.includes("YOUR_") &&
        window.emailjs;

      if (isEmailJSConfigured) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Submitting...';
        }

        window.emailjs
          .send(emailCfg.serviceId, emailCfg.templateId, payload, emailCfg.publicKey)
          .then(function () {
            statusAlert.className = "alert alert-success mt-3";
            statusAlert.innerHTML =
              '<i class="bi bi-check-circle-fill me-2" aria-hidden="true"></i>Your enquiry has been transmitted via the configured email service. Please note that submitting an enquiry does not create an advocate-client relationship.';
            statusAlert.classList.remove("d-none");
            form.reset();
            form.classList.remove("was-validated");
          })
          .catch(function () {
            statusAlert.className = "alert alert-danger mt-3";
            statusAlert.innerHTML =
              '<i class="bi bi-x-circle-fill me-2" aria-hidden="true"></i>Unable to submit the enquiry right now. Please contact the chambers directly using the phone or email listed on this page.';
            statusAlert.classList.remove("d-none");
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = '<i class="bi bi-send me-2" aria-hidden="true"></i>Submit Enquiry';
            }
          });
      } else {
        // Honest feedback — never claim delivery when no backend/EmailJS is connected
        statusAlert.className = "alert alert-warning mt-3 border-warning";
        statusAlert.innerHTML =
          '<h5 class="alert-heading h6 fw-bold mb-1"><i class="bi bi-info-circle-fill me-2" aria-hidden="true"></i>Form Validated — Email Delivery Not Yet Connected</h5>' +
          '<p class="small mb-2">All entered details passed validation, but this static demo does not have a live backend or EmailJS account connected yet—so <strong>your enquiry has not been delivered</strong>.</p>' +
          '<p class="small mb-0">To activate live submissions, configure your EmailJS credentials in <code>js/config.js</code> (see <code>README.md</code>) or connect a backend endpoint. Meanwhile, please reach out directly via the phone or email displayed beside this form.</p>';
        statusAlert.classList.remove("d-none");
        statusAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });

    // Clear custom validity on typing
    const phoneInput = document.getElementById("phoneNumber");
    if (phoneInput) {
      phoneInput.addEventListener("input", function () {
        phoneInput.setCustomValidity("");
      });
    }
  }

  // ------------------------------------------------------------------------
  // 8. Lightweight Non-Blocking Toast Notice
  // ------------------------------------------------------------------------
  function showToastNotice(message) {
    let toast = document.getElementById("siteNoticeToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "siteNoticeToast";
      toast.style.cssText =
        "position:fixed;bottom:1.25rem;left:50%;transform:translateX(-50%);background:#0b192c;color:#fff;border:1px solid #c9a86a;padding:0.75rem 1.25rem;border-radius:6px;font-size:0.84rem;z-index:2000;box-shadow:0 12px 30px rgba(0,0,0,0.28);max-width:92vw;text-align:center;";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.display = "block";
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.style.display = "none";
    }, 4500);
  }

  // ------------------------------------------------------------------------
  // 9. Image Fallback Safety
  // ------------------------------------------------------------------------
  function initImageFallbacks() {
    document.querySelectorAll("img").forEach(function (img) {
      img.addEventListener("error", function () {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = "true";
          img.src = "assets/icons/logo-emblem.svg";
          img.style.objectFit = "contain";
          img.style.padding = "2rem";
          img.style.backgroundColor = "#0b192c";
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // Boot
  // ------------------------------------------------------------------------
  document.addEventListener("DOMContentLoaded", function () {
    hydrateConfig();
    setActiveNavLink();
    initScrollControls();
    initPracticeAreas();
    initInsights();
    initContactForm();
    initScrollReveal();
    initImageFallbacks();
  });
})();

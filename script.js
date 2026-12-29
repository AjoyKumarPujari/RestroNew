/* ============================================================
   REEVORA — Interactive Landing Page Behavior
   ============================================================ */

(() => {
  const MENU_ITEMS = [
    {
      name: "Warm Hearth Sourdough",
      category: "crudo",
      price: "$11",
      desc: "48-hour naturally leavened country loaf, whipped cultured butter, charred rosemary sea salt.",
      tags: ["v", "signature"],
    },
    {
      name: "Pacific Yellowtail Crudo",
      category: "crudo",
      price: "$24",
      desc: "Line-caught yellowtail, blood orange segments, cold-pressed Arbequina olive oil, fennel pollen.",
      tags: ["gf", "signature"],
    },
    {
      name: "Dry-Farmed Early Girl Tomatoes",
      category: "crudo",
      price: "$19",
      desc: "Stracciatella, black fig vinegar, blistered shishito oil, wild lemon thyme.",
      tags: ["v", "gf"],
    },
    {
      name: "Wood-Roasted Beets & Pistachio",
      category: "crudo",
      price: "$18",
      desc: "Slowly ember-roasted chioggia beets, labneh, green pistachio dukkah, aged sherry glaze.",
      tags: ["v", "gf"],
    },
    {
      name: "Dungeness Crab Toast",
      category: "crudo",
      price: "$26",
      desc: "Grilled brioche, Meyer lemon aioli, pickled shallots, shaved radish, chive blossoms.",
      tags: ["signature"],
    },
    {
      name: "Hearth-Charred Broccolini",
      category: "crudo",
      price: "$15",
      desc: "Preserved lemon vinaigrette, toasted Marcona almonds, Aleppo chili, pecorino snow.",
      tags: ["v", "gf"],
    },
    {
      name: "Saffron Lobster Tagliolini",
      category: "pasta",
      price: "$42",
      desc: "Hand-rolled bronze-cut pasta, butter-poached lobster medallions, lemon zest, shaved bottarga.",
      tags: ["signature"],
    },
    {
      name: "Chanterelle Agnolotti",
      category: "pasta",
      price: "$33",
      desc: "Golden Pacific chanterelles, brown butter emulsion, aged Parmigiano, crispy sage leaves.",
      tags: ["v"],
    },
    {
      name: "Spaghetti alle Vongole",
      category: "pasta",
      price: "$34",
      desc: "Manila clams, vernaccia white wine, confit garlic, Calabrian chili, flat-leaf parsley.",
      tags: [],
    },
    {
      name: "Smoked Ricotta Cavatelli",
      category: "pasta",
      price: "$29",
      desc: "Charred eggplant ragù, sweet basil oil, toasted pine nuts, aged pecorino.",
      tags: ["v"],
    },
    {
      name: "Charred Mediterranean Octopus",
      category: "hearth",
      price: "$31",
      desc: "White-oak seared tentacle, silky corona bean purée, crispy capers, saffron oil, charred lemon.",
      tags: ["gf", "signature"],
    },
    {
      name: "Whole Roasted Branzino",
      category: "hearth",
      price: "$48",
      desc: "Stuffed with fennel fronds and Meyer lemon, blistered olives, herb salsa verde. Serves two.",
      tags: ["gf", "signature"],
    },
    {
      name: "Liberty Farms Duck Breast",
      category: "hearth",
      price: "$44",
      desc: "Ember-lacquered fig glaze, roasted sunchoke purée, charred radicchio, toasted juniper jus.",
      tags: ["gf"],
    },
    {
      name: "Oak-Fired King Mushrooms",
      category: "hearth",
      price: "$30",
      desc: "White bean and roasted garlic velouté, black truffle vinaigrette, crisp herb salad.",
      tags: ["v", "gf"],
    },
    {
      name: "Burnt Honey Panna Cotta",
      category: "dessert",
      price: "$15",
      desc: "Wildflower honeycomb, macerated black figs, crushed pistachios, sea salt.",
      tags: ["v", "gf", "signature"],
    },
    {
      name: "Olive Oil Citrus Cake",
      category: "dessert",
      price: "$14",
      desc: "Warm almond cake, blood orange marmalade, whipped mascarpone, thyme sugar.",
      tags: ["v"],
    },
    {
      name: "Dark Chocolate Hearth Tart",
      category: "dessert",
      price: "$16",
      desc: "70% Valrhona ganache, smoked flake salt, espresso crème fraîche.",
      tags: ["v"],
    },
    {
      name: "Artisanal Cheese Selection",
      category: "dessert",
      price: "$22",
      desc: "Three farmstead coastal cheeses, quince paste, seeded lavash, toasted walnuts.",
      tags: ["v"],
    },
  ];

  const QUOTES = [
    {
      text: "“A masterclass in restraint. The charred octopus alone deserves a standing reservation, yet it is the quiet warmth of the room that lingers longest.”",
      source: "The New York Times · Restaurant Review",
    },
    {
      text: "“Reevora cooks with fire the way great painters use light—deliberately, sparingly, and with unmistakable confidence.”",
      source: "Bon Appétit · Best Coastal Dining",
    },
    {
      text: "“Grab a stool at the travertine bar, order the saffron tagliolini and a glass of volcanic white, and watch the evening melt away.”",
      source: "Eater SF · Essential 38",
    },
  ];

  const TAG_LABELS = {
    v: { label: "V", title: "Vegetarian", cls: "" },
    gf: { label: "GF", title: "Gluten-Free", cls: "" },
    signature: { label: "Chef’s Pick", title: "Chef’s Signature Dish", cls: "sig" },
  };

  /* Header Scroll State */
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 48);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* Mobile Drawer */
  const drawer = document.getElementById("mobile-drawer");
  const menuToggle = document.getElementById("menu-toggle");

  const setDrawerOpen = (open) => {
    if (!drawer || !menuToggle) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  };

  menuToggle?.addEventListener("click", () => setDrawerOpen(true));
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  /* Seasonal Menu Filtering */
  const menuGrid = document.getElementById("menu-grid");
  const tabButtons = document.querySelectorAll(".tab-btn");
  const dietChips = document.querySelectorAll(".filter-chip");
  let activeCategory = "all";
  let activeDiet = "all";

  const renderMenu = () => {
    if (!menuGrid) return;
    const filtered = MENU_ITEMS.filter((item) => {
      const catMatch = activeCategory === "all" || item.category === activeCategory;
      const dietMatch = activeDiet === "all" || item.tags.includes(activeDiet);
      return catMatch && dietMatch;
    });

    if (!filtered.length) {
      menuGrid.innerHTML = `<p class="menu-empty">No dishes match that exact filter combination tonight. Try selecting another category.</p>`;
      return;
    }

    menuGrid.innerHTML = filtered
      .map((item) => {
        const badges = item.tags
          .map((tag) => {
            const meta = TAG_LABELS[tag];
            return meta
              ? `<span class="badge ${meta.cls}" title="${meta.title}">${meta.label}</span>`
              : "";
          })
          .join("");
        return `
          <article class="menu-item">
            <div class="menu-item-header">
              <h3 class="menu-item-name">${item.name}${badges ? `<span class="menu-badges">${badges}</span>` : ""}</h3>
              <span class="menu-leader" aria-hidden="true"></span>
              <span class="price">${item.price}</span>
            </div>
            <p class="menu-item-desc">${item.desc}</p>
          </article>
        `;
      })
      .join("");
  };

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category || "all";
      tabButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("active", isSelected);
        b.setAttribute("aria-selected", String(isSelected));
      });
      renderMenu();
    });
  });

  dietChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeDiet = chip.dataset.diet || "all";
      dietChips.forEach((c) => c.classList.toggle("active", c === chip));
      renderMenu();
    });
  });

  renderMenu();

  /* Quotes Switcher */
  const quoteText = document.getElementById("quote-text");
  const quoteSource = document.getElementById("quote-source");
  const quoteStage = document.getElementById("quote-stage");
  const quoteDots = document.querySelectorAll(".quote-dot");
  let quoteIndex = 0;
  let quoteTimer;

  const showQuote = (idx) => {
    if (!quoteText || !quoteSource || !quoteStage) return;
    quoteIndex = idx % QUOTES.length;
    quoteStage.style.opacity = "0";
    window.setTimeout(() => {
      quoteText.textContent = QUOTES[quoteIndex].text;
      quoteSource.textContent = QUOTES[quoteIndex].source;
      quoteStage.style.opacity = "1";
    }, 180);

    quoteDots.forEach((dot, i) => {
      const active = i === quoteIndex;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  };

  const startQuoteAuto = () => {
    window.clearInterval(quoteTimer);
    quoteTimer = window.setInterval(() => showQuote(quoteIndex + 1), 6500);
  };

  quoteDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showQuote(Number(dot.dataset.quoteIdx || 0));
      startQuoteAuto();
    });
  });
  startQuoteAuto();

  /* Reservation Forms & Modal */
  const reserveModal = document.getElementById("reserve-modal");
  const modalSeatingSelect = document.getElementById("modal-seating");

  const setDefaultDates = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const iso = `${yyyy}-${mm}-${dd}`;
    document.querySelectorAll('input[type="date"]').forEach((input) => {
      input.min = iso;
      if (!input.value) input.value = iso;
    });
  };
  setDefaultDates();

  const openModal = (seating) => {
    if (!reserveModal) return;
    if (seating && modalSeatingSelect) {
      modalSeatingSelect.value = seating;
    }
    const form = reserveModal.querySelector("form");
    const confirm = reserveModal.querySelector(".booking-confirmation");
    if (form && confirm) {
      form.hidden = false;
      confirm.hidden = true;
      const err = form.querySelector(".form-error");
      if (err) err.hidden = true;
    }
    reserveModal.classList.add("open");
    reserveModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  };

  const closeModal = () => {
    if (!reserveModal) return;
    reserveModal.classList.remove("open");
    reserveModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  document.querySelectorAll("[data-open-reserve]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.seating));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeModal);
  });

  /* Time Slot Selection */
  document.querySelectorAll(".time-slots").forEach((group) => {
    const slots = group.querySelectorAll(".slot-btn");
    slots.forEach((slot) => {
      slot.addEventListener("click", () => {
        slots.forEach((s) => s.classList.remove("active"));
        slot.classList.add("active");
      });
    });
  });

  /* Form Validation & Confirmation */
  const formatReadableDate = (iso) => {
    if (!iso) return "";
    const parts = iso.split("-").map(Number);
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  };

  document.querySelectorAll(".reserve-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = form.querySelector(".form-error");
      const name = form.querySelector('input[name="name"]')?.value.trim();
      const email = form.querySelector('input[name="email"]')?.value.trim();
      const date = form.querySelector('input[name="date"]')?.value;
      const guests = form.querySelector('select[name="guests"]')?.value;
      const seating = form.querySelector('select[name="seating"]')?.value;
      const time = form.querySelector(".slot-btn.active")?.dataset.time || "7:00 PM";

      if (!name || !email || !email.includes("@") || !date) {
        if (err) {
          err.textContent = "Please provide your name, a valid email address, and preferred date.";
          err.hidden = false;
        }
        return;
      }

      if (err) err.hidden = true;
      const wrapper = form.parentElement;
      const confirmBox = wrapper?.querySelector(".booking-confirmation");
      const summary = confirmBox?.querySelector(".confirm-summary");

      if (confirmBox && summary) {
        summary.textContent = `${name} · ${guests} ${guests === "1" ? "Guest" : "Guests"} on ${formatReadableDate(date)} at ${time} (${seating}).`;
        form.hidden = true;
        confirmBox.hidden = false;
      }
    });
  });

  document.querySelectorAll("[data-reset-form]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const container = btn.closest(".reserve-card");
      const form = container?.querySelector("form");
      const confirm = container?.querySelector(".booking-confirmation");
      if (form && confirm) {
        form.reset();
        setDefaultDates();
        form.hidden = false;
        confirm.hidden = true;
      }
    });
  });

  /* Dish Lightbox */
  const lightbox = document.getElementById("dish-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxPrice = document.getElementById("lightbox-price");
  const lightboxDesc = document.getElementById("lightbox-desc");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  };

  document.querySelectorAll("[data-lightbox-trigger]").forEach((card) => {
    card.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxPrice || !lightboxDesc) return;
      lightboxImg.src = card.dataset.img || "";
      lightboxImg.alt = card.dataset.title || "";
      lightboxTitle.textContent = card.dataset.title || "";
      lightboxPrice.textContent = card.dataset.price || "";
      lightboxDesc.textContent = card.dataset.desc || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("no-scroll");
    });
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  /* Escape Key Support */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setDrawerOpen(false);
      closeModal();
      closeLightbox();
    }
  });

  /* Newsletter Form */
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterInput = document.getElementById("newsletter-email");
  const newsletterMsg = document.getElementById("newsletter-msg");

  newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = newsletterInput?.value.trim() || "";
    if (!val || !val.includes("@")) {
      if (newsletterMsg) newsletterMsg.textContent = "Please enter a valid email address.";
      return;
    }
    if (newsletterMsg) {
      newsletterMsg.textContent = "Thank you — welcome to our seasonal table.";
    }
    newsletterForm.reset();
  });

  /* Scroll Reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -32px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* Food Marquee Pause / Play Toggle */
  const marqueeToggle = document.getElementById("marquee-toggle");
  const marqueeTrack = document.getElementById("food-marquee-track");
  const marqueeLabel = marqueeToggle?.querySelector(".marquee-toggle-label");

  marqueeToggle?.addEventListener("click", () => {
    const paused = marqueeTrack?.classList.toggle("is-paused");
    marqueeToggle.classList.toggle("is-paused", Boolean(paused));
    marqueeToggle.setAttribute("aria-pressed", String(Boolean(paused)));
    if (marqueeLabel) {
      marqueeLabel.textContent = paused ? "Resume Motion" : "Pause Motion";
    }
  });

  /* Dynamic Year */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();

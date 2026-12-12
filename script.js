/* ==========================================================================
   ROYAL ICE CREAMS — Interactions, Product Click Physics & Floating Videos
   ========================================================================== */

(function () {
  "use strict";

  // Application State
  const state = {
    activeCategory: "all",
    bag: [],
    dryIce: true,
    promoApplied: false,
    tastingBox: [null, null, null, null],
    activeModalFlavor: null,
    activeSizeMult: 1,
    activeSizeLabel: "Single Scoop (120ml)",
    activeReelIndex: 0,
    reelMuted: true,
    reelTimer: null
  };

  // Cached DOM References
  const dom = {
    header: document.getElementById("siteHeader"),
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mainNav: document.getElementById("mainNav"),
    filterBar: document.getElementById("filterBar"),
    filterSlider: document.getElementById("filterSlider"),
    flavorCountMeta: document.getElementById("flavorCountMeta"),
    flavorGrid: document.getElementById("flavorGrid"),
    boxSlots: document.getElementById("boxSlots"),
    boxFlavorPicker: document.getElementById("boxFlavorPicker"),
    boxProgressText: document.getElementById("boxProgressText"),
    addBoxToBagBtn: document.getElementById("addBoxToBagBtn"),
    autoFillBoxBtn: document.getElementById("autoFillBoxBtn"),
    clearBoxBtn: document.getElementById("clearBoxBtn"),
    floatingReelsGrid: document.getElementById("floatingReelsGrid"),
    craftTabs: document.getElementById("craftTabs"),
    craftImg: document.getElementById("craftImg"),
    craftBadge: document.getElementById("craftBadge"),
    craftHeading: document.getElementById("craftHeading"),
    craftDesc: document.getElementById("craftDesc"),
    craftMetrics: document.getElementById("craftMetrics"),
    parlourGrid: document.getElementById("parlourGrid"),
    // Scoop Studio Modal
    scoopModalBackdrop: document.getElementById("scoopModalBackdrop"),
    closeScoopModal: document.getElementById("closeScoopModal"),
    scoopTiltCard: document.getElementById("scoopTiltCard"),
    tiltSheen: document.getElementById("tiltSheen"),
    modalFlavorImg: document.getElementById("modalFlavorImg"),
    modalBatchCode: document.getElementById("modalBatchCode"),
    modalCategoryTag: document.getElementById("modalCategoryTag"),
    modalFlavorTitle: document.getElementById("modalFlavorTitle"),
    modalFlavorDesc: document.getElementById("modalFlavorDesc"),
    modalNotesList: document.getElementById("modalNotesList"),
    modalSizePills: document.getElementById("modalSizePills"),
    modalMetaStrip: document.getElementById("modalMetaStrip"),
    modalLivePrice: document.getElementById("modalLivePrice"),
    modalAddToBagBtn: document.getElementById("modalAddToBagBtn"),
    // Reels Theater
    reelsBackdrop: document.getElementById("reelsBackdrop"),
    reelsProgressRow: document.getElementById("reelsProgressRow"),
    reelMetaTag: document.getElementById("reelMetaTag"),
    reelMuteToggle: document.getElementById("reelMuteToggle"),
    closeReelsBtn: document.getElementById("closeReelsBtn"),
    reelPrevBtn: document.getElementById("reelPrevBtn"),
    reelNextBtn: document.getElementById("reelNextBtn"),
    theaterVideo: document.getElementById("theaterVideo"),
    reelFlavorKicker: document.getElementById("reelFlavorKicker"),
    reelTitle: document.getElementById("reelTitle"),
    reelCaption: document.getElementById("reelCaption"),
    tasteThisFlavorBtn: document.getElementById("tasteThisFlavorBtn"),
    // PiP Widget
    pipWidget: document.getElementById("pipWidget"),
    pipDragHandle: document.getElementById("pipDragHandle"),
    pipVideoStage: document.getElementById("pipVideoStage"),
    pipVideo: document.getElementById("pipVideo"),
    pipMuteBtn: document.getElementById("pipMuteBtn"),
    pipExpandBtn: document.getElementById("pipExpandBtn"),
    pipCloseBtn: document.getElementById("pipCloseBtn"),
    // Bag Drawer
    openBagBtn: document.getElementById("openBagBtn"),
    bagCount: document.getElementById("bagCount"),
    bagBackdrop: document.getElementById("bagBackdrop"),
    bagDrawer: document.getElementById("bagDrawer"),
    closeBagBtn: document.getElementById("closeBagBtn"),
    bagItems: document.getElementById("bagItems"),
    dryIceCheckbox: document.getElementById("dryIceCheckbox"),
    promoForm: document.getElementById("promoForm"),
    promoInput: document.getElementById("promoInput"),
    promoFeedback: document.getElementById("promoFeedback"),
    bagSubtotal: document.getElementById("bagSubtotal"),
    bagDryIceRow: document.getElementById("bagDryIceRow"),
    bagDryIceCost: document.getElementById("bagDryIceCost"),
    bagDiscountRow: document.getElementById("bagDiscountRow"),
    bagDiscount: document.getElementById("bagDiscount"),
    bagGrandTotal: document.getElementById("bagGrandTotal"),
    checkoutBtn: document.getElementById("checkoutBtn"),
    checkoutToast: document.getElementById("checkoutToast"),
    // Event Modal & Footer
    eventModalBackdrop: document.getElementById("eventModalBackdrop"),
    closeEventModal: document.getElementById("closeEventModal"),
    eventForm: document.getElementById("eventForm"),
    eventFormStatus: document.getElementById("eventFormStatus"),
    newsletterForm: document.getElementById("newsletterForm"),
    newsletterMsg: document.getElementById("newsletterMsg"),
    globalToast: document.getElementById("globalToast")
  };

  /* ---------- Utilities ---------- */
  const formatINR = (num) => `₹${Math.round(num).toLocaleString("en-IN")}`;

  let toastTimer = null;
  function showToast(message) {
    dom.globalToast.textContent = message;
    dom.globalToast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.globalToast.classList.remove("show"), 2600);
  }

  /* ---------- Cursor-Origin Ripple + Spring Bounce ---------- */
  function triggerCardClickPhysics(cardEl, event) {
    const rect = cardEl.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 0.7;
    const ripple = document.createElement("span");
    ripple.className = "click-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    cardEl.appendChild(ripple);
    cardEl.classList.remove("spring-click");
    void cardEl.offsetWidth; // Force reflow to replay animation
    cardEl.classList.add("spring-click");

    setTimeout(() => ripple.remove(), 650);
  }

  /* ---------- Parabolic Fly-to-Cart + Micro-Sprinkle Burst ---------- */
  function spawnMicroSprinkles(x, y) {
    const colors = ["#0EA5E9", "#271610", "#0EA5E9", "#F8FAFC"];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("span");
      p.className = "sprinkle-particle";
      p.style.backgroundColor = colors[i % colors.length];
      p.style.left = `${x}px`;
      p.style.top = `${y}px`;
      document.body.appendChild(p);

      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.4;
      const dist = 26 + Math.random() * 34;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      const rot = Math.random() * 360;

      p.animate(
        [
          { transform: "translate(-50%, -50%) scale(1) rotate(0deg)", opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.5) rotate(${rot}deg)`, opacity: 0 }
        ],
        { duration: 540, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      ).onfinish = () => p.remove();
    }
  }

  function flyScoopToBag(sourceEl, imgSrc) {
    const startRect = sourceEl.getBoundingClientRect();
    const targetRect = dom.openBagBtn.getBoundingClientRect();

    const startX = startRect.left + startRect.width / 2;
    const startY = startRect.top + startRect.height / 2;
    const endX = targetRect.left + targetRect.width / 2;
    const endY = targetRect.top + targetRect.height / 2;

    // Control point lifted upward for crisp parabolic arc
    const ctrlX = (startX + endX) / 2;
    const ctrlY = Math.min(startY, endY) - 135;

    const orb = document.createElement("img");
    orb.src = imgSrc;
    orb.alt = "";
    orb.className = "fly-scoop-orb";
    document.body.appendChild(orb);

    const duration = 640;
    const startTime = performance.now();

    function step(now) {
      const rawT = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const t = 1 - Math.pow(1 - rawT, 3);

      // Quadratic Bezier coordinates
      const x = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * ctrlX + t * t * endX;
      const y = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * ctrlY + t * t * endY;
      const scale = 1 - t * 0.62;
      const rotate = t * 380;

      orb.style.transform = `translate3d(${x - 22}px, ${y - 22}px, 0) scale(${scale}) rotate(${rotate}deg)`;
      orb.style.opacity = rawT > 0.88 ? String((1 - rawT) * 8) : "1";

      if (rawT < 1) {
        requestAnimationFrame(step);
      } else {
        orb.remove();
        dom.openBagBtn.classList.remove("bump");
        void dom.openBagBtn.offsetWidth;
        dom.openBagBtn.classList.add("bump");
        spawnMicroSprinkles(endX, endY);
      }
    }

    requestAnimationFrame(step);
  }

  /* ---------- Sliding Filter Bar ---------- */
  function positionFilterSlider() {
    const activeBtn = dom.filterBar.querySelector(".filter-btn.active");
    if (!activeBtn) return;
    const barRect = dom.filterBar.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    dom.filterSlider.style.width = `${btnRect.width}px`;
    dom.filterSlider.style.transform = `translateX(${btnRect.left - barRect.left - 5.6}px)`;
  }

  function renderFlavors() {
    const filtered =
      state.activeCategory === "all"
        ? ROYAL_FLAVORS
        : ROYAL_FLAVORS.filter((f) => f.category === state.activeCategory);

    dom.flavorCountMeta.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "batch" : "batches"}`;

    dom.flavorGrid.innerHTML = filtered
      .map(
        (f) => `
      <article class="flavor-card" data-flavor-id="${f.id}">
        <div class="flavor-media">
          <img src="${f.img}" alt="${f.name}" loading="lazy" />
          <div class="flavor-badge-row">
            <span class="flavor-tag ${f.category === "limited" ? "is-limited" : ""}">${f.categoryLabel}</span>
            <span class="flavor-batch-num">${f.batch}</span>
          </div>
        </div>
        <div class="flavor-body">
          <div class="flavor-title-row">
            <h3 class="flavor-name">${f.name}</h3>
            <span class="flavor-price">${formatINR(f.price)}</span>
          </div>
          <p class="flavor-short">${f.short}</p>
          <div class="flavor-notes-mini">
            ${f.notes.slice(0, 3).map((n) => `<span class="note-chip">${n}</span>`).join("")}
          </div>
          <div class="flavor-card-foot">
            <span class="inspect-label">Scoop Studio ↗</span>
            <button class="quick-add-btn" type="button" data-quick-add="${f.id}">+ Quick Add</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  /* ---------- Scoop Studio Modal + 3D Hover Tilt ---------- */
  function openScoopStudio(flavorId) {
    const flavor = ROYAL_FLAVORS.find((f) => f.id === flavorId);
    if (!flavor) return;

    state.activeModalFlavor = flavor;
    state.activeSizeMult = 1;
    state.activeSizeLabel = "Single Scoop (120ml)";

    dom.modalFlavorImg.src = flavor.img;
    dom.modalFlavorImg.alt = flavor.name;
    dom.modalBatchCode.textContent = flavor.batch;
    dom.modalCategoryTag.textContent = flavor.categoryLabel.toUpperCase();
    dom.modalFlavorTitle.textContent = flavor.name;
    dom.modalFlavorDesc.textContent = flavor.desc;

    // Staggered flavor notes animation
    dom.modalNotesList.innerHTML = flavor.notes
      .map((note, idx) => `<span class="stagger-note" style="animation-delay:${idx * 75 + 90}ms">${note}</span>`)
      .join("");

    // Reset size pills
    dom.modalSizePills.querySelectorAll(".size-pill").forEach((pill, i) => {
      pill.classList.toggle("active", i === 0);
    });

    dom.modalMetaStrip.innerHTML = `
      <span>FAT: <strong>${flavor.butterfat}</strong></span>
      <span>${flavor.diet}</span>
      <span>ALLERGEN: ${flavor.allergen}</span>
    `;

    dom.modalLivePrice.textContent = formatINR(flavor.price);
    dom.scoopModalBackdrop.classList.add("open");
    dom.scoopModalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeScoopStudio() {
    dom.scoopModalBackdrop.classList.remove("open");
    dom.scoopModalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initScoopTilt() {
    const card = dom.scoopTiltCard;
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 18;
      const rotateX = (0.5 - y) * 18;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      dom.tiltSheen.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(248, 250, 252, 0.36), transparent 62%)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    });
  }

  /* ---------- 4-Scoop Royal Tasting Box Builder ---------- */
  function renderTastingBox() {
    const filledCount = state.tastingBox.filter(Boolean).length;
    dom.boxProgressText.textContent = `${filledCount} / 4 tubs selected`;
    dom.addBoxToBagBtn.disabled = filledCount < 4;

    dom.boxSlots.innerHTML = state.tastingBox
      .map((flavor, idx) => {
        if (!flavor) {
          return `
            <div class="box-slot">
              <span class="slot-empty-num">TUB 0${idx + 1}</span>
              <span class="slot-empty-num">Tap flavor →</span>
            </div>`;
        }
        return `
          <div class="box-slot filled">
            <button class="slot-remove" type="button" data-remove-slot="${idx}" aria-label="Remove ${flavor.name}">✕</button>
            <img class="slot-thumb" src="${flavor.img}" alt="${flavor.name}" />
            <span class="slot-name">${flavor.name}</span>
          </div>`;
      })
      .join("");
  }

  function renderBoxPicker() {
    dom.boxFlavorPicker.innerHTML = ROYAL_FLAVORS.map(
      (f) => `
      <button class="picker-item" type="button" data-pick-box="${f.id}">
        <img src="${f.img}" alt="${f.name}" loading="lazy" />
        <div class="picker-item-info">
          <strong>${f.name}</strong>
          <span>${f.categoryLabel}</span>
        </div>
      </button>`
    ).join("");
  }

  /* ---------- Floating Video Gallery & Reels Theater ---------- */
  function renderFloatingReels() {
    dom.floatingReelsGrid.innerHTML = ROYAL_REELS.map(
      (reel, idx) => `
      <article class="gallery-reel-card" data-open-reel="${idx}">
        <video muted loop playsinline preload="metadata" poster="${reel.poster}">
          <source src="${reel.video}" type="video/mp4" />
        </video>
        <div class="gallery-reel-overlay">
          <span class="reel-live-badge"><i class="play-tri"></i> ${reel.duration}</span>
          <div class="gallery-reel-meta">
            <h3>${reel.title}</h3>
            <p>${reel.caption}</p>
            <span class="reel-cta-chip">Watch &amp; Taste →</span>
          </div>
        </div>
      </article>`
    ).join("");

    // Hover-to-play preview on gallery reels
    dom.floatingReelsGrid.querySelectorAll(".gallery-reel-card").forEach((card) => {
      const vid = card.querySelector("video");
      card.addEventListener("mouseenter", () => vid.play().catch(() => {}));
      card.addEventListener("mouseleave", () => {
        vid.pause();
        vid.currentTime = 0;
      });
    });
  }

  function loadTheaterReel(index) {
    state.activeReelIndex = (index + ROYAL_REELS.length) % ROYAL_REELS.length;
    const reel = ROYAL_REELS[state.activeReelIndex];

    // Story progress bars
    dom.reelsProgressRow.innerHTML = ROYAL_REELS.map((_, i) => {
      const width = i < state.activeReelIndex ? "100%" : "0%";
      return `<div class="reel-prog-track"><div class="reel-prog-fill" id="reelProg${i}" style="width:${width}"></div></div>`;
    }).join("");

    dom.reelMetaTag.textContent = reel.location;
    dom.reelTitle.textContent = reel.title;
    dom.reelCaption.textContent = reel.caption;

    const linkedFlavor = ROYAL_FLAVORS.find((f) => f.id === reel.flavorId);
    dom.reelFlavorKicker.textContent = linkedFlavor ? `FEATURED · ${linkedFlavor.batch}` : "CREAMERY REEL";

    dom.theaterVideo.poster = reel.poster;
    dom.theaterVideo.src = reel.video;
    dom.theaterVideo.muted = state.reelMuted;
    dom.theaterVideo.play().catch(() => {});

    clearInterval(state.reelTimer);
    let progress = 0;
    const activeFill = document.getElementById(`reelProg${state.activeReelIndex}`);
    state.reelTimer = setInterval(() => {
      progress += 1.25;
      if (activeFill) activeFill.style.width = `${Math.min(progress, 100)}%`;
      if (progress >= 100) {
        loadTheaterReel(state.activeReelIndex + 1);
      }
    }, 100);
  }

  function openReelsTheater(index) {
    dom.reelsBackdrop.classList.add("open");
    dom.reelsBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    loadTheaterReel(index);
  }

  function closeReelsTheater() {
    clearInterval(state.reelTimer);
    dom.theaterVideo.pause();
    dom.reelsBackdrop.classList.remove("open");
    dom.reelsBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------- Draggable PiP Floating Video Widget ---------- */
  function initDraggablePiP() {
    const widget = dom.pipWidget;
    const handle = dom.pipDragHandle;
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    handle.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      isDragging = true;
      const rect = widget.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      widget.style.right = "auto";
      widget.style.bottom = "auto";
      widget.style.left = `${rect.left}px`;
      widget.style.top = `${rect.top}px`;
      handle.setPointerCapture(e.pointerId);
    });

    handle.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const maxX = window.innerWidth - widget.offsetWidth - 10;
      const maxY = window.innerHeight - widget.offsetHeight - 10;
      const nextX = Math.max(10, Math.min(e.clientX - offsetX, maxX));
      const nextY = Math.max(10, Math.min(e.clientY - offsetY, maxY));
      widget.style.left = `${nextX}px`;
      widget.style.top = `${nextY}px`;
    });

    handle.addEventListener("pointerup", () => {
      isDragging = false;
    });

    dom.pipMuteBtn.addEventListener("click", () => {
      dom.pipVideo.muted = !dom.pipVideo.muted;
      showToast(dom.pipVideo.muted ? "Floating reel muted" : "Floating reel sound on");
    });

    dom.pipExpandBtn.addEventListener("click", () => openReelsTheater(0));
    dom.pipVideoStage.addEventListener("click", () => openReelsTheater(0));
    dom.pipCloseBtn.addEventListener("click", () => widget.classList.add("hidden"));
  }

  /* ---------- Craftsmanship Tabs & Parlours ---------- */
  function updateCraftStage(index) {
    const stage = CRAFT_STAGES[index];
    if (!stage) return;
    dom.craftImg.style.opacity = "0.25";
    setTimeout(() => {
      dom.craftImg.src = stage.img;
      dom.craftBadge.textContent = stage.badge;
      dom.craftHeading.textContent = stage.title;
      dom.craftDesc.textContent = stage.desc;
      dom.craftMetrics.innerHTML = stage.metrics
        .map((m) => `<div><span>${m.label}</span><strong>${m.value}</strong></div>`)
        .join("");
      dom.craftImg.style.opacity = "1";
    }, 180);
  }

  function renderParlours() {
    dom.parlourGrid.innerHTML = CHENNAI_PARLOURS.map(
      (p) => `
      <article class="parlour-card">
        <div>
          <span class="parlour-area">${p.area}</span>
          <h3>${p.name}</h3>
          <p>${p.address}</p>
        </div>
        <div class="parlour-meta">
          <span>${p.hours}</span>
          <span>${p.feature}</span>
        </div>
      </article>`
    ).join("");
  }

  /* ---------- Tasting Bag Drawer Logic ---------- */
  function addToBag({ id, name, size, price, img }, sourceEl) {
    const key = `${id}__${size}`;
    const existing = state.bag.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ key, id, name, size, price: Math.round(price), img, qty: 1 });
    }

    if (sourceEl) {
      flyScoopToBag(sourceEl, img);
    }
    renderBag();
    showToast(`Added ${name} to Tasting Bag`);
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, i) => sum + i.qty, 0);
    dom.bagCount.textContent = totalCount;

    if (state.bag.length === 0) {
      dom.bagItems.innerHTML = `
        <div class="bag-empty">
          <strong>Your tasting bag is chilled &amp; empty.</strong>
          <p>Tap any flavor card or build a 4-Scoop Tasting Box to begin.</p>
        </div>`;
    } else {
      dom.bagItems.innerHTML = state.bag
        .map(
          (item) => `
        <div class="bag-item">
          <img src="${item.img}" alt="${item.name}" />
          <div class="bag-item-body">
            <div class="bag-item-top">
              <h4>${item.name}</h4>
              <strong>${formatINR(item.price * item.qty)}</strong>
            </div>
            <div class="bag-item-size">${item.size}</div>
            <div class="bag-item-controls">
              <div class="qty-stepper">
                <button type="button" data-bag-dec="${item.key}" aria-label="Decrease quantity">−</button>
                <span>${item.qty}</span>
                <button type="button" data-bag-inc="${item.key}" aria-label="Increase quantity">+</button>
              </div>
              <button class="bag-remove-btn" type="button" data-bag-rem="${item.key}">Remove</button>
            </div>
          </div>
        </div>`
        )
        .join("");
    }

    const subtotal = state.bag.reduce((sum, i) => sum + i.price * i.qty, 0);
    const dryIceCost = state.bag.length > 0 && state.dryIce ? 60 : 0;
    const discount = state.promoApplied ? Math.round(subtotal * 0.15) : 0;
    const grandTotal = Math.max(0, subtotal + dryIceCost - discount);

    dom.bagSubtotal.textContent = formatINR(subtotal);
    dom.bagDryIceRow.classList.toggle("hidden", dryIceCost === 0);
    dom.bagDryIceCost.textContent = formatINR(dryIceCost);
    dom.bagDiscountRow.classList.toggle("hidden", discount === 0);
    dom.bagDiscount.textContent = `-${formatINR(discount)}`;
    dom.bagGrandTotal.textContent = formatINR(grandTotal);
  }

  function openBag() {
    dom.bagBackdrop.classList.add("open");
    dom.bagDrawer.classList.add("open");
    dom.bagDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBag() {
    dom.bagBackdrop.classList.remove("open");
    dom.bagDrawer.classList.remove("open");
    dom.bagDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  /* ---------- Event Listeners ---------- */
  function bindEvents() {
    // Scroll shadow
    window.addEventListener("scroll", () => {
      dom.header.classList.toggle("scrolled", window.scrollY > 12);
    });

    // Mobile Nav
    dom.mobileMenuBtn.addEventListener("click", () => {
      dom.mainNav.classList.toggle("open");
    });

    dom.mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => dom.mainNav.classList.remove("open"));
    });

    // Category filter tabs
    dom.filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      dom.filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeCategory = btn.dataset.category;
      positionFilterSlider();
      renderFlavors();
    });

    window.addEventListener("resize", positionFilterSlider);

    // Flavor card click (ripple + bounce -> Scoop Studio) & Quick Add
    dom.flavorGrid.addEventListener("click", (e) => {
      const quickBtn = e.target.closest("[data-quick-add]");
      if (quickBtn) {
        e.stopPropagation();
        const flavor = ROYAL_FLAVORS.find((f) => f.id === quickBtn.dataset.quickAdd);
        if (flavor) {
          addToBag(
            {
              id: flavor.id,
              name: flavor.name,
              size: "Single Scoop (120ml)",
              price: flavor.price,
              img: flavor.img
            },
            quickBtn
          );
        }
        return;
      }

      const card = e.target.closest(".flavor-card");
      if (!card) return;
      triggerCardClickPhysics(card, e);
      const flavorId = card.dataset.flavorId;
      setTimeout(() => openScoopStudio(flavorId), 190);
    });

    // Scoop Studio controls
    dom.closeScoopModal.addEventListener("click", closeScoopStudio);
    dom.scoopModalBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.scoopModalBackdrop) closeScoopStudio();
    });

    dom.modalSizePills.addEventListener("click", (e) => {
      const pill = e.target.closest(".size-pill");
      if (!pill || !state.activeModalFlavor) return;
      dom.modalSizePills.querySelectorAll(".size-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeSizeMult = parseFloat(pill.dataset.mult);
      state.activeSizeLabel = pill.dataset.size;
      dom.modalLivePrice.textContent = formatINR(state.activeModalFlavor.price * state.activeSizeMult);
    });

    dom.modalAddToBagBtn.addEventListener("click", () => {
      if (!state.activeModalFlavor) return;
      const f = state.activeModalFlavor;
      addToBag(
        {
          id: f.id,
          name: f.name,
          size: state.activeSizeLabel,
          price: f.price * state.activeSizeMult,
          img: f.img
        },
        dom.modalAddToBagBtn
      );
      closeScoopStudio();
    });

    // Tasting Box Builder
    dom.boxFlavorPicker.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-pick-box]");
      if (!pick) return;
      const emptyIdx = state.tastingBox.findIndex((slot) => slot === null);
      if (emptyIdx === -1) {
        showToast("Your 4-Scoop Box is full! Remove a tub to swap.");
        return;
      }
      const flavor = ROYAL_FLAVORS.find((f) => f.id === pick.dataset.pickBox);
      state.tastingBox[emptyIdx] = flavor;
      renderTastingBox();
    });

    dom.boxSlots.addEventListener("click", (e) => {
      const rem = e.target.closest("[data-remove-slot]");
      if (!rem) return;
      state.tastingBox[Number(rem.dataset.removeSlot)] = null;
      renderTastingBox();
    });

    dom.autoFillBoxBtn.addEventListener("click", () => {
      state.tastingBox = [
        ROYAL_FLAVORS[0],
        ROYAL_FLAVORS[2],
        ROYAL_FLAVORS[4],
        ROYAL_FLAVORS[3]
      ];
      renderTastingBox();
      showToast("Chef's 4-Scoop Flight loaded");
    });

    dom.clearBoxBtn.addEventListener("click", () => {
      state.tastingBox = [null, null, null, null];
      renderTastingBox();
    });

    dom.addBoxToBagBtn.addEventListener("click", () => {
      const summary = state.tastingBox.map((f) => f.name.split(" ")[0]).join(" · ");
      addToBag(
        {
          id: `tasting-box-${Date.now()}`,
          name: "4-Scoop Royal Tasting Box",
          size: summary,
          price: 680,
          img: state.tastingBox[0].img
        },
        dom.addBoxToBagBtn
      );
      state.tastingBox = [null, null, null, null];
      renderTastingBox();
    });

    // Reels Triggers (Hero + Gallery)
    document.addEventListener("click", (e) => {
      const reelTrigger = e.target.closest("[data-open-reel]");
      if (reelTrigger) {
        openReelsTheater(Number(reelTrigger.dataset.openReel));
      }
    });

    dom.closeReelsBtn.addEventListener("click", closeReelsTheater);
    dom.reelsBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.reelsBackdrop) closeReelsTheater();
    });
    dom.reelPrevBtn.addEventListener("click", () => loadTheaterReel(state.activeReelIndex - 1));
    dom.reelNextBtn.addEventListener("click", () => loadTheaterReel(state.activeReelIndex + 1));

    dom.reelMuteToggle.addEventListener("click", () => {
      state.reelMuted = !state.reelMuted;
      dom.theaterVideo.muted = state.reelMuted;
      dom.reelMuteToggle.textContent = state.reelMuted ? "Muted" : "Sound On";
    });

    // Direct handoff from Reels Theater -> Scoop Studio
    dom.tasteThisFlavorBtn.addEventListener("click", () => {
      const reel = ROYAL_REELS[state.activeReelIndex];
      closeReelsTheater();
      if (reel && reel.flavorId) {
        setTimeout(() => openScoopStudio(reel.flavorId), 180);
      }
    });

    // Craftsmanship Tabs
    dom.craftTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".craft-tab");
      if (!tab) return;
      dom.craftTabs.querySelectorAll(".craft-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      updateCraftStage(Number(tab.dataset.craft));
    });

    // Bag Drawer
    dom.openBagBtn.addEventListener("click", openBag);
    dom.closeBagBtn.addEventListener("click", closeBag);
    dom.bagBackdrop.addEventListener("click", closeBag);

    dom.bagItems.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-bag-inc]");
      const dec = e.target.closest("[data-bag-dec]");
      const rem = e.target.closest("[data-bag-rem]");

      if (inc) {
        const item = state.bag.find((i) => i.key === inc.dataset.bagInc);
        if (item) item.qty += 1;
        renderBag();
      } else if (dec) {
        const item = state.bag.find((i) => i.key === dec.dataset.bagDec);
        if (item) {
          item.qty -= 1;
          if (item.qty <= 0) state.bag = state.bag.filter((i) => i.key !== item.key);
        }
        renderBag();
      } else if (rem) {
        state.bag = state.bag.filter((i) => i.key !== rem.dataset.bagRem);
        renderBag();
      }
    });

    dom.dryIceCheckbox.addEventListener("change", () => {
      state.dryIce = dom.dryIceCheckbox.checked;
      renderBag();
    });

    dom.promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = dom.promoInput.value.trim().toUpperCase();
      if (code === "ROYAL15") {
        state.promoApplied = true;
        dom.promoFeedback.textContent = "ROYAL15 applied — 15% off your scoops!";
      } else {
        state.promoApplied = false;
        dom.promoFeedback.textContent = "Invalid code. Try ROYAL15 for 15% off.";
      }
      renderBag();
    });

    dom.checkoutBtn.addEventListener("click", () => {
      if (state.bag.length === 0) {
        dom.checkoutToast.textContent = "Add at least one scoop before placing an order.";
        return;
      }
      const orderNum = `RIC-${Math.floor(1000 + Math.random() * 9000)}`;
      dom.checkoutToast.textContent = `Order ${orderNum} confirmed! Packing with dry ice now.`;
      state.bag = [];
      state.promoApplied = false;
      dom.promoInput.value = "";
      dom.promoFeedback.textContent = "";
      renderBag();
      showToast(`Order ${orderNum} sent to Chennai dispatch`);
    });

    // Event Cart Modal Triggers
    ["openEventModalBtn", "openEventModalBtn2", "openEventModalBtn3"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          dom.eventModalBackdrop.classList.add("open");
          dom.eventModalBackdrop.setAttribute("aria-hidden", "false");
          document.body.style.overflow = "hidden";
        });
      }
    });

    const closeEvent = () => {
      dom.eventModalBackdrop.classList.remove("open");
      dom.eventModalBackdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    dom.closeEventModal.addEventListener("click", closeEvent);
    dom.eventModalBackdrop.addEventListener("click", (e) => {
      if (e.target === dom.eventModalBackdrop) closeEvent();
    });

    dom.eventForm.addEventListener("submit", (e) => {
      e.preventDefault();
      dom.eventFormStatus.textContent = "Inquiry received! Our Chennai events team will call within 2 hours.";
      dom.eventForm.reset();
      setTimeout(closeEvent, 2100);
    });

    // Newsletter
    dom.newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      dom.newsletterMsg.textContent = "You're on the Batch #049 early-access list.";
      dom.newsletterForm.reset();
    });

    // Keyboard Shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeScoopStudio();
        closeReelsTheater();
        closeBag();
        closeEvent();
      }
      if (dom.reelsBackdrop.classList.contains("open")) {
        if (e.key === "ArrowRight") loadTheaterReel(state.activeReelIndex + 1);
        if (e.key === "ArrowLeft") loadTheaterReel(state.activeReelIndex - 1);
      }
    });
  }

  /* ---------- Boot ---------- */
  function init() {
    renderFlavors();
    renderTastingBox();
    renderBoxPicker();
    renderFloatingReels();
    renderParlours();
    renderBag();
    initScoopTilt();
    initDraggablePiP();
    bindEvents();
    requestAnimationFrame(positionFilterSlider);
  }

  document.addEventListener("DOMContentLoaded", init);
})();

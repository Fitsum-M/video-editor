// =========================================================================
    // 1. CineFlux Store Catalog Data (Prices in ETB)
    // =========================================================================
    const PACKS = [
      {
        id: 'pack-fade-audio',
        title: 'Smooth Fade & Audio Transitions Pack',
        amharicSubtitle: 'ለስላሳ የድምጽ እና የቪዲዮ መሸጋገሪያ ፓክ',
        category: 'Transitions',
        software: ['Premiere Pro', 'CapCut'],
        priceETB: 450,
        size: '640 MB',
        badge: 'Best Seller',
        badgeTone: 'lime',
        description:
          'Custom exponential & logarithmic audio fades plus whip-pan and dip-to-dark video transitions engineered for YouTube storytelling, interviews, and reels.',
        contents: [
          '35+ Smooth Audio Fade Presets (.prfpset)',
          '24 Seamless Video Transitions (4K)',
          'CapCut Desktop & Mobile Project Templates',
          'Step-by-Step Setup Guide (README.pdf)'
        ],
        beforeText: 'Abrupt cut with harsh audio pop between voiceover clips',
        afterText: 'Seamless cross-fade with punchy sub-bass dip & clean motion',
        accentColor: '#9EE814'
      },
      {
        id: 'pack-cine-luts',
        title: 'Cinematic LUTs & Color Grade Pack',
        amharicSubtitle: 'ሲኒማቲክ የቀለም ማስተካከያ (LUTs) ስብስብ',
        category: 'Presets',
        software: ['Premiere Pro', 'After Effects', 'CapCut'],
        priceETB: 600,
        size: '420 MB',
        badge: 'Studio Grade',
        badgeTone: 'amber',
        description:
          'Film-inspired creative cubes and Lumetri/Color presets balanced for Ethiopian sunlight, warm indoor tungsten lamps, and night neon scenes without clipping skin tones.',
        contents: [
          '28 Creative & Log-to-Rec709 .CUBE LUTs',
          'Warm Golden Hour & Amber Highlight Presets',
          'Skin-Tone Protection Adjustment Layers',
          'Before/After Reference Stills'
        ],
        beforeText: 'Flat log footage with harsh highlights and dull shadows',
        afterText: 'Rich emerald/charcoal shadows with warm amber sun highlights',
        accentColor: '#F59E0B'
      },
      {
        id: 'pack-ethio-sfx',
        title: 'Ethiopian & Studio SFX Bundle',
        amharicSubtitle: 'የድምጽ ውጤቶች (SFX) እና የስቱዲዮ ድምጾች ጥቅል',
        category: 'SFX & Audio',
        software: ['SFX', 'Premiere Pro', 'After Effects', 'CapCut'],
        priceETB: 550,
        size: '1.4 GB',
        badge: '24-Bit WAV',
        badgeTone: 'lime',
        description:
          'High-impact risers, whooshes, sub drops, camera shutters, UI clicks, and culturally resonant ambient beds ready for fast drag-and-drop editing.',
        contents: [
          '120+ Mastered 24-bit / 48kHz WAV Sound Effects',
          'Whooshes, Risers, Impacts & Sub Drops',
          'Ambience & Foley Textures for Vlogs/Docs',
          'Categorized Folders for Instant Search'
        ],
        beforeText: 'Dry narration track with dead silence between cuts',
        afterText: 'Dynamic riser, crisp whoosh & subtle room bed driving pace',
        accentColor: '#A6F016'
      },
      {
        id: 'pack-motion-ae-pr',
        title: 'Premiere / After Effects Motion Pack',
        amharicSubtitle: 'ሞሽን ግራፊክስ፣ ታይትልስ እና ኮል-አውት ቴምፕሌቶች',
        category: 'Project Files',
        software: ['After Effects', 'Premiere Pro'],
        priceETB: 850,
        size: '1.8 GB',
        badge: 'Pro Bundle',
        badgeTone: 'amber',
        description:
          'Modern kinetic titles, social lower-thirds, kinetic callouts, and editable MOGRT/AEP project files built to save hours on client commercials and channels.',
        contents: [
          '40+ Editable .MOGRT & .AEP Motion Templates',
          'Kinetic Headlines, Callouts & Lower Thirds',
          'Expression-Controlled Speed & Color Sliders',
          'Full Project Files with Font Links'
        ],
        beforeText: 'Static text boxes with basic default font alignment',
        afterText: 'Snappy elastic motion titles with neon/amber accent highlights',
        accentColor: '#9EE814'
      },
      {
        id: 'pack-free-starter',
        title: 'Free Starter Pack (Day 18 Edit Kit)',
        amharicSubtitle: 'ነፃ የመነሻ ፓክ — ፕሪሴት፣ ትራንዚሽን እና ኤስ.ኤፍ.ኤክስ',
        category: 'Presets',
        software: ['Premiere Pro', 'CapCut', 'SFX'],
        priceETB: 0,
        size: '185 MB',
        badge: 'FREE • 0 ETB',
        badgeTone: 'lime',
        description:
          'Test the CineFlux workflow for free! Includes starter fade/zoom presets, 10 essential sound effects, and a clean timeline starter project.',
        contents: [
          '8 Starter Presets (Fade In/Out + Zoom)',
          '10 Essential Whoosh & Pop SFX (.WAV)',
          '1 Sample Timeline Project File',
          'Quick-Start Editing Checklist'
        ],
        beforeText: 'Starting from scratch on a blank timeline',
        afterText: 'Instant starter kit with pro fades & crisp SFX ready to test',
        accentColor: '#9EE814'
      }
    ];

    const CATEGORIES = ['All Packs', 'Presets', 'Transitions', 'SFX & Audio', 'Project Files'];

    const PAYMENT_METHODS = {
      Telebirr: {
        title: 'Telebirr Merchant / ቴሌብር ክፍያ',
        account: 'Telebirr No: +251 911 45 82 90  •  Name: CineFlux Studio ET',
        steps:
          'Send the exact ETB total via Telebirr, enter your phone/transaction reference below, and click Confirm Order to unlock your ZIP files immediately.'
      },
      'CBE Birr': {
        title: 'CBE Birr / ሲቢኢ ብር ክፍያ',
        account: 'CBE Account: 1000482917362  •  Name: CineFlux Digital Media',
        steps:
          'Transfer the ETB total via CBE Birr or Mobile Banking, add your transaction note/reference, and confirm your order to unlock downloads.'
      },
      'Bank Transfer': {
        title: 'Bank Transfer (CBE / Dashen / Awash)',
        account: 'CBE: 1000482917362  |  Awash: 01320987451200',
        steps:
          'Complete your bank transfer for the ETB order total, provide your reference code below, and confirm to unlock your pack download links.'
      }
    };

    // =========================================================================
    // 2. Application State
    // =========================================================================
    const state = {
      selectedCategory: 'All Packs',
      selectedSoftware: 'ALL',
      searchQuery: '',
      bag: [], // { packId, qty }
      unlockedPackIds: ['pack-free-starter'], // Free starter accessible anytime or unlocked on order
      activePreviewPackId: null,
      previewMode: 'before', // 'before' | 'after'
      selectedPayment: 'Telebirr'
    };

    // =========================================================================
    // 3. DOM References
    // =========================================================================
    const categoryNav = document.getElementById('categoryNav');
    const mobileCategoryNav = document.getElementById('mobileCategoryNav');
    const catalogGrid = document.getElementById('catalogGrid');
    const emptyState = document.getElementById('emptyState');
    const resultsCountText = document.getElementById('resultsCountText');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');
    const emptyResetBtn = document.getElementById('emptyResetBtn');
    const searchInput = document.getElementById('searchInput');
    const softwareSelect = document.getElementById('softwareSelect');

    const bagCountBadge = document.getElementById('bagCountBadge');
    const openBagBtn = document.getElementById('openBagBtn');
    const closeBagBtn = document.getElementById('closeBagBtn');
    const bagDrawer = document.getElementById('bagDrawer');
    const drawerItemCount = document.getElementById('drawerItemCount');
    const bagItemsContainer = document.getElementById('bagItemsContainer');
    const emptyBagBox = document.getElementById('emptyBagBox');
    const checkoutForm = document.getElementById('checkoutForm');
    const summarySubtotal = document.getElementById('summarySubtotal');
    const summaryTotal = document.getElementById('summaryTotal');
    const orderSuccessBox = document.getElementById('orderSuccessBox');
    const orderCodeBadge = document.getElementById('orderCodeBadge');
    const scrollToVaultBtn = document.getElementById('scrollToVaultBtn');

    const previewModal = document.getElementById('previewModal');
    const closePreviewBtn = document.getElementById('closePreviewBtn');
    const toggleBeforeBtn = document.getElementById('toggleBeforeBtn');
    const toggleAfterBtn = document.getElementById('toggleAfterBtn');
    const simPlayBtn = document.getElementById('simPlayBtn');
    const modalAddToBagBtn = document.getElementById('modalAddToBagBtn');
    const freeStarterCtaBtn = document.getElementById('freeStarterCtaBtn');

    const unlockedVaultSection = document.getElementById('unlockedVaultSection');
    const unlockedPacksList = document.getElementById('unlockedPacksList');
    const unlockedCountLabel = document.getElementById('unlockedCountLabel');

    const toastBanner = document.getElementById('toastBanner');
    const toastMessage = document.getElementById('toastMessage');

    // =========================================================================
    // 4. Helper & Formatting Functions
    // =========================================================================
    function formatETB(amount) {
      if (amount === 0) return 'FREE • 0 ETB';
      return `${amount.toLocaleString()} ETB`;
    }

    function showToast(msg) {
      toastMessage.textContent = msg;
      toastBanner.classList.remove('hidden');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => {
        toastBanner.classList.add('hidden');
      }, 2800);
    }

    function getPackById(id) {
      return PACKS.find((p) => p.id === id);
    }

    // =========================================================================
    // 5. Category & Catalog Rendering
    // =========================================================================
    function renderCategoryTabs() {
      const makeBtnHTML = (cat, isMobile = false) => {
        const active = state.selectedCategory === cat;
        const baseCls = isMobile
          ? 'px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer'
          : 'px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer';
        const activeCls = active
          ? 'bg-lime text-void shadow-[0_0_14px_rgba(158,232,20,0.3)]'
          : 'text-mutedText hover:text-white hover:bg-white/5';
        return `<button type="button" data-category="${cat}" class="${baseCls} ${activeCls}">${cat}</button>`;
      };

      categoryNav.innerHTML = CATEGORIES.map((c) => makeBtnHTML(c, false)).join('');
      mobileCategoryNav.innerHTML = CATEGORIES.map((c) => makeBtnHTML(c, true)).join('');

      document.querySelectorAll('[data-category]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.selectedCategory = btn.getAttribute('data-category');
          renderCategoryTabs();
          renderCatalog();
        });
      });
    }

    function getFilteredPacks() {
      const q = state.searchQuery.trim().toLowerCase();
      return PACKS.filter((pack) => {
        const matchesCat =
          state.selectedCategory === 'All Packs' || pack.category === state.selectedCategory;
        const matchesSw =
          state.selectedSoftware === 'ALL' || pack.software.includes(state.selectedSoftware);
        const matchesSearch =
          !q ||
          pack.title.toLowerCase().includes(q) ||
          pack.amharicSubtitle.toLowerCase().includes(q) ||
          pack.description.toLowerCase().includes(q) ||
          pack.software.some((s) => s.toLowerCase().includes(q)) ||
          pack.category.toLowerCase().includes(q);
        return matchesCat && matchesSw && matchesSearch;
      });
    }

    function renderCatalog() {
      const filtered = getFilteredPacks();
      const hasActiveFilters =
        state.selectedCategory !== 'All Packs' ||
        state.selectedSoftware !== 'ALL' ||
        state.searchQuery.trim() !== '';

      resetFiltersBtn.classList.toggle('hidden', !hasActiveFilters);
      resultsCountText.textContent = `Showing ${filtered.length} of ${PACKS.length} editing packs`;

      if (filtered.length === 0) {
        catalogGrid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
      }

      emptyState.classList.add('hidden');
      catalogGrid.innerHTML = filtered
        .map((pack) => {
          const isUnlocked = state.unlockedPackIds.includes(pack.id);
          const badgeStyle =
            pack.badgeTone === 'amber'
              ? 'bg-amberSun/15 text-amberSun border-amberSun/40'
              : 'bg-lime/15 text-lime-bright border-lime/40';

          const swTags = pack.software
            .map(
              (sw) =>
                `<span class="rounded-md bg-void/90 border border-white/10 px-2 py-0.5 text-[11px] font-semibold text-mutedText">${sw}</span>`
            )
            .join('');

          return `
            <article class="card-surface rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <!-- Top Badge & File Size -->
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="rounded-lg border px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide ${badgeStyle}">
                    ${pack.badge}
                  </span>
                  <span class="text-xs font-semibold text-mutedText">${pack.size} • ZIP</span>
                </div>

                <!-- Visual Thumbnail Strip -->
                <div
                  role="button"
                  tabindex="0"
                  data-preview-id="${pack.id}"
                  class="pack-preview-trigger group relative mb-4 h-32 rounded-xl bg-void border border-white/10 overflow-hidden p-3.5 flex flex-col justify-between cursor-pointer"
                >
                  <div class="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-mutedText">
                    <span>${pack.category}</span>
                    <span class="text-lime-bright group-hover:underline">▶ Preview</span>
                  </div>
                  <div class="flex items-end justify-between gap-2">
                    <div class="space-y-1 max-w-[72%]">
                      <div class="h-1.5 w-24 rounded-full bg-white/15 overflow-hidden">
                        <div class="h-full w-4/5 rounded-full" style="background-color: ${pack.accentColor};"></div>
                      </div>
                      <p class="text-[11px] text-white/85 line-clamp-1 font-medium">${pack.afterText}</p>
                    </div>
                    <span class="h-8 w-8 rounded-full flex items-center justify-center bg-elevated border border-white/15 text-lime-bright group-hover:scale-105 transition">
                      ▶
                    </span>
                  </div>
                </div>

                <!-- Title & Amharic Subtitle -->
                <h3 class="text-lg font-extrabold text-white leading-snug">${pack.title}</h3>
                <p class="font-ethiopic text-xs text-lime-bright/90 mt-1 mb-2.5">${pack.amharicSubtitle}</p>

                <!-- Short Description -->
                <p class="text-xs text-mutedText leading-relaxed mb-3.5 line-clamp-2">${pack.description}</p>

                <!-- Software Tags -->
                <div class="flex flex-wrap gap-1.5 mb-5">${swTags}</div>
              </div>

              <!-- Price + Actions -->
              <div class="pt-3.5 border-t border-white/10 flex items-center justify-between gap-2">
                <div>
                  <span class="text-[10px] uppercase tracking-wider text-mutedText block">Price</span>
                  <span class="text-base font-black ${pack.priceETB === 0 ? 'text-lime-bright' : 'text-white'}">${formatETB(pack.priceETB)}</span>
                </div>

                <div class="flex items-center gap-2">
                  <button
                    type="button"
                    data-preview-id="${pack.id}"
                    class="pack-preview-trigger rounded-xl bg-elevated hover:bg-white/10 border border-white/15 px-3 py-2 text-xs font-bold text-white transition cursor-pointer"
                  >
                    Preview
                  </button>
                  <button
                    type="button"
                    data-add-id="${pack.id}"
                    class="add-to-bag-btn rounded-xl px-3.5 py-2 text-xs font-black transition cursor-pointer ${
                      isUnlocked && pack.priceETB === 0
                        ? 'bg-lime/20 text-lime-bright border border-lime/40 hover:bg-lime/30'
                        : 'lime-btn'
                    }"
                  >
                    ${pack.priceETB === 0 ? 'Get Free' : 'Add to Bag'}
                  </button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');

      // Attach preview triggers
      document.querySelectorAll('.pack-preview-trigger').forEach((el) => {
        const handler = () => openPreviewModal(el.getAttribute('data-preview-id'));
        el.addEventListener('click', handler);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handler();
          }
        });
      });

      // Attach Add to Bag triggers
      document.querySelectorAll('.add-to-bag-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          addToBag(btn.getAttribute('data-add-id'));
        });
      });
    }

    // =========================================================================
    // 6. Interactive Preview Modal Logic
    // =========================================================================
    function buildPreviewBars(activeEffect = false) {
      const meter = document.getElementById('previewMeter');
      const heights = [32, 65, 45, 90, 55, 80, 40, 95, 60, 75, 50, 88, 42, 70, 58, 82, 38, 66];
      meter.innerHTML = heights
        .map((h, idx) => {
          const isAmber = idx % 5 === 3;
          const colorCls = isAmber ? 'bg-amberSun' : 'bg-lime-bright';
          const animCls = activeEffect ? 'audio-bar' : '';
          return `<div class="flex-1 rounded-t ${colorCls} ${animCls}" style="height: ${h}%; animation-delay: ${(idx * 0.06).toFixed(2)}s;"></div>`;
        })
        .join('');
    }

    function updatePreviewStage() {
      const pack = getPackById(state.activePreviewPackId);
      if (!pack) return;

      const isAfter = state.previewMode === 'after';
      const stage = document.getElementById('previewStageVisual');
      const modeLabel = document.getElementById('previewModeLabel');
      const stageDesc = document.getElementById('previewStageDesc');
      const stageDetail = document.getElementById('previewStageDetail');

      toggleBeforeBtn.className = `rounded-md px-3 py-1 text-xs font-bold transition cursor-pointer ${
        !isAfter ? 'bg-white/15 text-white' : 'text-mutedText hover:text-white'
      }`;
      toggleAfterBtn.className = `rounded-md px-3 py-1 text-xs font-bold transition cursor-pointer ${
        isAfter ? 'bg-lime text-void' : 'text-mutedText hover:text-white'
      }`;

      if (isAfter) {
        stage.className =
          'rounded-xl border border-lime/45 p-5 transition-all duration-300 bg-gradient-to-r from-[#111812] via-[#151c13] to-[#1b160d]';
        modeLabel.className =
          'inline-flex items-center gap-1.5 rounded-full bg-lime/20 border border-lime/50 px-2.5 py-0.5 text-[11px] font-extrabold text-lime-bright';
        modeLabel.textContent = 'AFTER • CINEFLUX APPLIED';
        stageDesc.textContent = pack.afterText;
        stageDetail.textContent = `Active on ${pack.software.join(' & ')} • Ready for export`;
      } else {
        stage.className =
          'rounded-xl border border-white/10 p-5 transition-all duration-300 bg-[#0d100f]';
        modeLabel.className =
          'inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-bold text-mutedText';
        modeLabel.textContent = 'BEFORE • RAW TIMELINE';
        stageDesc.textContent = pack.beforeText;
        stageDetail.textContent = 'Toggle "After / Graded" or click Test Effect to audition';
      }
    }

    function openPreviewModal(packId) {
      const pack = getPackById(packId);
      if (!pack) return;

      state.activePreviewPackId = packId;
      state.previewMode = 'after';

      document.getElementById('modalCategoryBadge').textContent = pack.category;
      document.getElementById('modalSizeBadge').textContent = `${pack.size} • ZIP Bundle`;
      document.getElementById('modalTitle').textContent = pack.title;
      document.getElementById('modalAmharicSub').textContent = pack.amharicSubtitle;
      document.getElementById('modalDescription').textContent = pack.description;
      document.getElementById('modalPriceText').textContent = formatETB(pack.priceETB);

      document.getElementById('modalSoftwareTags').innerHTML = pack.software
        .map(
          (sw) =>
            `<span class="rounded-md bg-void border border-lime/30 px-2.5 py-1 text-xs font-bold text-lime-bright">${sw}</span>`
        )
        .join('');

      document.getElementById('modalContentsList').innerHTML = pack.contents
        .map(
          (item) =>
            `<li class="flex items-start gap-2"><span class="text-lime-bright font-bold">✓</span><span>${item}</span></li>`
        )
        .join('');

      modalAddToBagBtn.textContent = pack.priceETB === 0 ? 'Get Free Starter Pack' : 'Add to Bag';

      updatePreviewStage();
      buildPreviewBars(false);

      previewModal.classList.remove('hidden');
      previewModal.classList.add('flex');
    }

    function closePreviewModal() {
      previewModal.classList.add('hidden');
      previewModal.classList.remove('flex');
      buildPreviewBars(false);
    }

    // =========================================================================
    // 7. Shopping Bag & Ethiopia Checkout Logic
    // =========================================================================
    function addToBag(packId) {
      const pack = getPackById(packId);
      if (!pack) return;

      // If free starter pack, also unlock right away if desired while keeping in bag/order flow
      const existing = state.bag.find((item) => item.packId === packId);
      if (existing) {
        existing.qty += 1;
      } else {
        state.bag.push({ packId, qty: 1 });
      }

      orderSuccessBox.classList.add('hidden');
      renderBag();
      showToast(`Added "${pack.title}" to Bag`);
    }

    function updateBagQty(packId, delta) {
      const idx = state.bag.findIndex((i) => i.packId === packId);
      if (idx === -1) return;
      state.bag[idx].qty += delta;
      if (state.bag[idx].qty <= 0) {
        state.bag.splice(idx, 1);
      }
      renderBag();
    }

    function removeFromBag(packId) {
      state.bag = state.bag.filter((i) => i.packId !== packId);
      renderBag();
    }

    function getBagTotals() {
      let count = 0;
      let subtotal = 0;
      state.bag.forEach((item) => {
        const pack = getPackById(item.packId);
        if (pack) {
          count += item.qty;
          subtotal += pack.priceETB * item.qty;
        }
      });
      return { count, subtotal, total: subtotal };
    }

    function renderPaymentInstruction() {
      const info = PAYMENT_METHODS[state.selectedPayment] || PAYMENT_METHODS.Telebirr;
      document.getElementById('paymentProviderTitle').textContent = info.title;
      document.getElementById('paymentAccountDetail').textContent = info.account;
      document.getElementById('paymentStepsDetail').textContent = info.steps;

      document.querySelectorAll('.payment-method-btn').forEach((btn) => {
        const method = btn.getAttribute('data-payment');
        const active = method === state.selectedPayment;
        btn.className = active
          ? 'payment-method-btn rounded-xl border border-lime bg-lime/15 px-2.5 py-2.5 text-center transition cursor-pointer'
          : 'payment-method-btn rounded-xl border border-white/15 bg-elevated hover:border-white/30 px-2.5 py-2.5 text-center transition cursor-pointer';
      });
    }

    function renderBag() {
      const { count, subtotal, total } = getBagTotals();
      bagCountBadge.textContent = count;
      drawerItemCount.textContent = count;

      if (state.bag.length === 0) {
        bagItemsContainer.innerHTML = '';
        emptyBagBox.classList.remove('hidden');
        checkoutForm.classList.add('hidden');
        return;
      }

      emptyBagBox.classList.add('hidden');
      checkoutForm.classList.remove('hidden');

      bagItemsContainer.innerHTML = state.bag
        .map((item) => {
          const pack = getPackById(item.packId);
          if (!pack) return '';
          const lineTotal = pack.priceETB * item.qty;
          return `
            <div class="rounded-xl bg-elevated border border-white/10 p-3.5 flex items-center justify-between gap-3">
              <div class="min-w-0">
                <p class="text-xs font-extrabold text-white truncate">${pack.title}</p>
                <p class="text-[11px] text-mutedText mt-0.5">${pack.size} • ${formatETB(pack.priceETB)} each</p>
                <p class="text-xs font-bold text-lime-bright mt-1">${formatETB(lineTotal)}</p>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  data-dec-id="${pack.id}"
                  aria-label="Decrease quantity"
                  class="bag-dec h-7 w-7 rounded-lg bg-void border border-white/15 text-xs font-bold text-white hover:border-lime cursor-pointer"
                >−</button>
                <span class="w-5 text-center text-xs font-extrabold">${item.qty}</span>
                <button
                  type="button"
                  data-inc-id="${pack.id}"
                  aria-label="Increase quantity"
                  class="bag-inc h-7 w-7 rounded-lg bg-void border border-white/15 text-xs font-bold text-white hover:border-lime cursor-pointer"
                >+</button>
                <button
                  type="button"
                  data-rem-id="${pack.id}"
                  aria-label="Remove item"
                  class="bag-rem ml-1 rounded-lg p-1.5 text-mutedText hover:text-red-400 cursor-pointer"
                >✕</button>
              </div>
            </div>
          `;
        })
        .join('');

      document.querySelectorAll('.bag-dec').forEach((b) =>
        b.addEventListener('click', () => updateBagQty(b.getAttribute('data-dec-id'), -1))
      );
      document.querySelectorAll('.bag-inc').forEach((b) =>
        b.addEventListener('click', () => updateBagQty(b.getAttribute('data-inc-id'), 1))
      );
      document.querySelectorAll('.bag-rem').forEach((b) =>
        b.addEventListener('click', () => removeFromBag(b.getAttribute('data-rem-id')))
      );

      summarySubtotal.textContent = formatETB(subtotal);
      summaryTotal.textContent = formatETB(total);
      renderPaymentInstruction();
    }

    function openBagDrawer() {
      renderBag();
      bagDrawer.classList.remove('hidden');
      bagDrawer.classList.add('flex');
    }

    function closeBagDrawer() {
      bagDrawer.classList.add('hidden');
      bagDrawer.classList.remove('flex');
    }

    // =========================================================================
    // 8. Unlocked Downloads Vault Rendering
    // =========================================================================
    function renderUnlockedVault() {
      const unlockedPacks = PACKS.filter((p) => state.unlockedPackIds.includes(p.id));
      if (unlockedPacks.length === 0) {
        unlockedVaultSection.classList.add('hidden');
        return;
      }

      unlockedVaultSection.classList.remove('hidden');
      unlockedCountLabel.textContent = `${unlockedPacks.length} Pack${unlockedPacks.length > 1 ? 's' : ''} Unlocked`;

      unlockedPacksList.innerHTML = unlockedPacks
        .map(
          (pack) => `
            <div class="rounded-xl bg-elevated border border-lime/30 p-4 flex items-center justify-between gap-3">
              <div>
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-lime-bright">ZIP READY • ${pack.size}</span>
                <h4 class="text-sm font-extrabold text-white mt-0.5">${pack.title}</h4>
                <p class="text-[11px] text-mutedText">${pack.software.join(' • ')}</p>
              </div>
              <button
                type="button"
                data-dl-title="${pack.title}"
                class="vault-dl-btn shrink-0 lime-btn rounded-xl px-3.5 py-2 text-xs font-black cursor-pointer"
              >
                ⬇ Download ZIP
              </button>
            </div>
          `
        )
        .join('');

      document.querySelectorAll('.vault-dl-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const title = btn.getAttribute('data-dl-title');
          // Generate a small sample manifest/readme download so user gets a real file action
          const content = `CineFlux Store Ethiopia — Download Package\nPack: ${title}\nSoftware: Premiere Pro / After Effects / CapCut / WAV\nThank you for editing with CineFlux!\n`;
          const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-cineflux-info.txt`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          showToast(`Downloading package info for "${title}"`);
        });
      });
    }

    // =========================================================================
    // 9. Event Listeners Initialization
    // =========================================================================
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    softwareSelect.addEventListener('change', (e) => {
      state.selectedSoftware = e.target.value;
      renderCatalog();
    });

    function resetAllFilters() {
      state.selectedCategory = 'All Packs';
      state.selectedSoftware = 'ALL';
      state.searchQuery = '';
      searchInput.value = '';
      softwareSelect.value = 'ALL';
      renderCategoryTabs();
      renderCatalog();
    }

    resetFiltersBtn.addEventListener('click', resetAllFilters);
    emptyResetBtn.addEventListener('click', resetAllFilters);

    freeStarterCtaBtn.addEventListener('click', () => {
      addToBag('pack-free-starter');
      openBagDrawer();
    });

    openBagBtn.addEventListener('click', openBagDrawer);
    closeBagBtn.addEventListener('click', closeBagDrawer);
    bagDrawer.addEventListener('click', (e) => {
      if (e.target === bagDrawer) closeBagDrawer();
    });

    closePreviewBtn.addEventListener('click', closePreviewModal);
    previewModal.addEventListener('click', (e) => {
      if (e.target === previewModal) closePreviewModal();
    });

    toggleBeforeBtn.addEventListener('click', () => {
      state.previewMode = 'before';
      updatePreviewStage();
    });

    toggleAfterBtn.addEventListener('click', () => {
      state.previewMode = 'after';
      updatePreviewStage();
    });

    simPlayBtn.addEventListener('click', () => {
      state.previewMode = 'after';
      updatePreviewStage();
      buildPreviewBars(true);
      showToast('Auditioning CineFlux pack effect...');
      setTimeout(() => {
        buildPreviewBars(false);
      }, 1800);
    });

    modalAddToBagBtn.addEventListener('click', () => {
      if (state.activePreviewPackId) {
        addToBag(state.activePreviewPackId);
        closePreviewModal();
      }
    });

    document.querySelectorAll('.payment-method-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedPayment = btn.getAttribute('data-payment');
        renderPaymentInstruction();
      });
    });

    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.bag.length === 0) return;

      // Unlock all packs in bag
      state.bag.forEach((item) => {
        if (!state.unlockedPackIds.includes(item.packId)) {
          state.unlockedPackIds.push(item.packId);
        }
      });

      const randomRef = `CFX-${Math.floor(100000 + Math.random() * 900000)}`;
      orderCodeBadge.textContent = `${state.selectedPayment} • ${randomRef}`;

      state.bag = [];
      renderBag();
      renderCatalog();
      renderUnlockedVault();

      checkoutForm.classList.add('hidden');
      emptyBagBox.classList.add('hidden');
      orderSuccessBox.classList.remove('hidden');

      showToast(`Order ${randomRef} confirmed! ZIPs unlocked.`);
    });

    scrollToVaultBtn.addEventListener('click', () => {
      closeBagDrawer();
      unlockedVaultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Initial Boot
    renderCategoryTabs();
    renderCatalog();
    renderBag();
    renderUnlockedVault();
    buildPreviewBars(false);

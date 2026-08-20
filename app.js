/**
 * BBD University Lost & Found & Complaint Portal - Application Controller
 * Babu Banarasi Das University, Lucknow, Uttar Pradesh
 */

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

const App = {
  activeFilters: {
    keyword: '',
    type: 'all',
    category: 'all',
    school: 'all',
    location: 'all'
  },
  uploadedImages: {
    lost: null,
    found: null
  },

  init() {
    this.bindNavigation();
    this.bindSearchAndFilters();
    this.bindSchoolCards();
    this.bindCategoryCards();
    this.bindLocationCards();
    this.bindForms();
    this.bindDropzones();
    this.bindComplaintSystem();
    this.bindModals();
    this.bindStatsCounter();
    this.renderItems();
  },

  /* --------------------------------------------------------------------------
     1. NAVIGATION & SCROLLING
     -------------------------------------------------------------------------- */
  bindNavigation() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('drawer-close-btn');
    const backdrop = document.getElementById('drawer-backdrop');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    const openDrawer = () => {
      drawer?.classList.add('open');
      backdrop?.classList.add('active');
    };

    const closeDrawer = () => {
      drawer?.classList.remove('open');
      backdrop?.classList.remove('active');
    };

    toggleBtn?.addEventListener('click', openDrawer);
    closeBtn?.addEventListener('click', closeDrawer);
    backdrop?.addEventListener('click', closeDrawer);

    drawerLinks.forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#' || targetId.startsWith('#modal')) return;

        // Custom handles
        if (targetId === '#lost-items') {
          e.preventDefault();
          this.activeFilters.type = 'lost';
          this.syncFilterInputs();
          this.renderItems();
          this.scrollToSection('#search-and-filter');
          return;
        }

        if (targetId === '#found-items') {
          e.preventDefault();
          this.activeFilters.type = 'found';
          this.syncFilterInputs();
          this.renderItems();
          this.scrollToSection('#search-and-filter');
          return;
        }

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          this.scrollToSection(targetId);
        }
      });
    });

    // Scroll spy for navigation
    window.addEventListener('scroll', () => {
      const sections = document.querySelectorAll('section[id]');
      const scrollPos = window.pageYOffset + 140;

      sections.forEach(sec => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          document.querySelectorAll('.desktop-nav .nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    });
  },

  scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (!el) return;
    const navHeight = document.getElementById('site-header')?.offsetHeight || 78;
    const targetY = el.getBoundingClientRect().top + window.pageYOffset - navHeight;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  },

  /* --------------------------------------------------------------------------
     2. SEARCH & FILTER CONTROLLER
     -------------------------------------------------------------------------- */
  bindSearchAndFilters() {
    // Hero Search Form
    const heroForm = document.getElementById('hero-search-form');
    const heroInput = document.getElementById('hero-search-input');
    heroForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = heroInput.value.trim();
      this.activeFilters.keyword = query;
      this.syncFilterInputs();
      this.renderItems();
      this.scrollToSection('#search-and-filter');
    });

    // Hero Popular Search Tags
    document.querySelectorAll('.quick-tag-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const kw = pill.getAttribute('data-keyword');
        this.activeFilters.keyword = kw;
        this.syncFilterInputs();
        this.renderItems();
        this.scrollToSection('#search-and-filter');
      });
    });

    // Main Filter Inputs
    const kwInput = document.getElementById('filter-keyword');
    const typeSelect = document.getElementById('filter-type');
    const catSelect = document.getElementById('filter-category');
    const schoolSelect = document.getElementById('filter-school');
    const locSelect = document.getElementById('filter-location');
    const resetBtn = document.getElementById('btn-reset-filters');
    const clearEmptyBtn = document.getElementById('btn-clear-empty');

    let debounceTimer;
    kwInput?.addEventListener('input', () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        this.activeFilters.keyword = kwInput.value.trim();
        this.renderItems();
      }, 200);
    });

    typeSelect?.addEventListener('change', () => {
      this.activeFilters.type = typeSelect.value;
      this.renderItems();
    });

    catSelect?.addEventListener('change', () => {
      this.activeFilters.category = catSelect.value;
      this.renderItems();
    });

    schoolSelect?.addEventListener('change', () => {
      this.activeFilters.school = schoolSelect.value;
      this.renderItems();
    });

    locSelect?.addEventListener('change', () => {
      this.activeFilters.location = locSelect.value;
      this.renderItems();
    });

    const resetAll = () => {
      this.activeFilters = {
        keyword: '',
        type: 'all',
        category: 'all',
        school: 'all',
        location: 'all'
      };
      this.syncFilterInputs();
      document.querySelectorAll('.school-card, .category-card').forEach(c => c.classList.remove('active'));
      this.renderItems();
    };

    resetBtn?.addEventListener('click', resetAll);
    clearEmptyBtn?.addEventListener('click', resetAll);
  },

  syncFilterInputs() {
    const kwInput = document.getElementById('filter-keyword');
    const typeSelect = document.getElementById('filter-type');
    const catSelect = document.getElementById('filter-category');
    const schoolSelect = document.getElementById('filter-school');
    const locSelect = document.getElementById('filter-location');

    if (kwInput) kwInput.value = this.activeFilters.keyword;
    if (typeSelect) typeSelect.value = this.activeFilters.type;
    if (catSelect) catSelect.value = this.activeFilters.category;
    if (schoolSelect) schoolSelect.value = this.activeFilters.school;
    if (locSelect) locSelect.value = this.activeFilters.location;
  },

  bindSchoolCards() {
    document.querySelectorAll('.school-card').forEach(card => {
      card.addEventListener('click', () => {
        const school = card.getAttribute('data-school');
        document.querySelectorAll('.school-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        this.activeFilters.school = school;
        this.syncFilterInputs();
        this.renderItems();

        // Also preselect in forms for convenience
        const lostSchool = document.getElementById('lost-school');
        const foundSchool = document.getElementById('found-school');
        const cmpSchool = document.getElementById('cmp-school');
        if (lostSchool) lostSchool.value = school;
        if (foundSchool) foundSchool.value = school;
        if (cmpSchool) cmpSchool.value = school;

        this.scrollToSection('#search-and-filter');
        this.showToast(`Filtered reports for ${school}`, 'info');
      });
    });
  },

  bindCategoryCards() {
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const cat = card.getAttribute('data-category');
        document.querySelectorAll('.category-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        this.activeFilters.category = cat;
        this.syncFilterInputs();
        this.renderItems();
        this.scrollToSection('#search-and-filter');
      });
    });
  },

  bindLocationCards() {
    document.querySelectorAll('.location-item-card').forEach(card => {
      card.addEventListener('click', () => {
        const loc = card.getAttribute('data-location');
        this.activeFilters.location = loc;
        this.syncFilterInputs();
        this.renderItems();
        this.scrollToSection('#search-and-filter');
        this.showToast(`Filtered items reported near ${card.querySelector('h4')?.textContent}`, 'info');
      });
    });
  },

  /* --------------------------------------------------------------------------
     3. RENDER ITEMS GRID
     -------------------------------------------------------------------------- */
  renderItems() {
    const items = DataStore.getItems();
    const { keyword, type, category, school, location } = this.activeFilters;

    let filtered = items.filter(item => {
      // Type filter
      if (type !== 'all' && item.type !== type) return false;

      // Category filter
      if (category !== 'all' && item.category !== category) return false;

      // School filter
      if (school !== 'all' && item.school !== school) return false;

      // Location filter
      if (location !== 'all') {
        const locMatch = item.location.toLowerCase().includes(location.toLowerCase());
        if (!locMatch) return false;
      }

      // Keyword search
      if (keyword) {
        const text = `${item.name} ${item.description} ${item.location} ${item.school} ${item.category}`.toLowerCase();
        const terms = keyword.toLowerCase().split(/\s+/).filter(Boolean);
        if (!terms.every(t => text.includes(t))) return false;
      }

      return true;
    });

    const countBadge = document.getElementById('results-count-badge');
    if (countBadge) {
      countBadge.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'Active Report' : 'Active Reports'}`;
    }

    const grid = document.getElementById('items-cards-grid');
    const emptyState = document.getElementById('empty-state-box');

    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState?.classList.remove('hidden');
    } else {
      emptyState?.classList.add('hidden');
      grid.innerHTML = filtered.map(item => this.createItemCardHtml(item)).join('');
      this.bindItemCardClicks();
    }
  },

  createItemCardHtml(item) {
    const isLost = item.type === 'lost';
    const badgeClass = isLost ? 'badge-lost' : 'badge-found';
    const badgeText = isLost ? 'LOST' : 'FOUND';
    const dateFormatted = this.formatDate(item.date || item.createdAt);
    const defaultImg = isLost
      ? 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=600&auto=format&fit=crop&q=80'
      : 'https://images.unsplash.com/photo-1611125832047-1d7ad1e8e48f?w=600&auto=format&fit=crop&q=80';

    return `
      <div class="bbd-item-card" data-item-id="${item.id}">
        <div class="item-thumb-box">
          <img src="${item.image || defaultImg}" alt="${this.escapeHtml(item.name)}" loading="lazy" onerror="this.src='${defaultImg}'">
          <span class="card-status-badge ${badgeClass}">${badgeText}</span>
          <span class="card-school-tag">${this.escapeHtml(item.school)}</span>
        </div>
        <div class="item-info-body">
          <h3 class="item-card-title">${this.escapeHtml(item.name)}</h3>
          <div class="item-location-meta">
            <i class="fa-solid fa-location-dot"></i>
            <span>${this.escapeHtml(item.location)}</span>
          </div>
          <p class="item-card-desc">${this.escapeHtml(item.description)}</p>
          <div class="item-card-footer">
            <span class="item-date-str"><i class="fa-regular fa-calendar"></i> ${dateFormatted}</span>
            <button type="button" class="btn-item-details" data-id="${item.id}">View Details &rarr;</button>
          </div>
        </div>
      </div>
    `;
  },

  bindItemCardClicks() {
    document.querySelectorAll('.bbd-item-card, .btn-item-details').forEach(el => {
      el.addEventListener('click', (e) => {
        const id = el.getAttribute('data-item-id') || el.getAttribute('data-id');
        if (id) {
          this.openItemDetailsModal(id);
        }
      });
    });
  },

  /* --------------------------------------------------------------------------
     4. REPORT FORMS (LOST & FOUND)
     -------------------------------------------------------------------------- */
  bindForms() {
    const today = new Date().toISOString().split('T')[0];
    const lostDateInput = document.getElementById('lost-date');
    const foundDateInput = document.getElementById('found-date');
    if (lostDateInput) lostDateInput.value = today;
    if (foundDateInput) foundDateInput.value = today;

    // Report Lost Form
    document.getElementById('form-report-lost')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const data = {
        name: document.getElementById('lost-name')?.value.trim(),
        category: document.getElementById('lost-category')?.value,
        school: document.getElementById('lost-school')?.value,
        date: document.getElementById('lost-date')?.value,
        location: document.getElementById('lost-location')?.value.trim(),
        description: document.getElementById('lost-description')?.value.trim(),
        contactName: document.getElementById('lost-contact-name')?.value.trim(),
        contactEmail: document.getElementById('lost-contact-email')?.value.trim(),
        contactPhone: document.getElementById('lost-contact-phone')?.value.trim(),
        type: 'lost',
        custody: 'With Student',
        image: this.uploadedImages.lost || 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600'
      };

      const newItem = DataStore.addItem(data);
      form.reset();
      this.resetDropzone('lost');

      this.showToast(`Lost Report Submitted Successfully! Reference ID: #${newItem.id}`, 'success');
      this.renderItems();
      this.scrollToSection('#search-and-filter');
    });

    // Report Found Form
    document.getElementById('form-report-found')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const form = e.target;
      const data = {
        name: document.getElementById('found-name')?.value.trim(),
        category: document.getElementById('found-category')?.value,
        school: document.getElementById('found-school')?.value,
        date: document.getElementById('found-date')?.value,
        location: document.getElementById('found-location')?.value.trim(),
        custody: document.getElementById('found-custody')?.value.trim(),
        description: document.getElementById('found-description')?.value.trim(),
        contactName: document.getElementById('found-contact-name')?.value.trim(),
        contactEmail: document.getElementById('found-contact-email')?.value.trim(),
        contactPhone: document.getElementById('found-contact-phone')?.value.trim(),
        type: 'found',
        image: this.uploadedImages.found || 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600'
      };

      const newItem = DataStore.addItem(data);
      form.reset();
      this.resetDropzone('found');

      this.showToast(`Found Report Submitted Successfully! Reference ID: #${newItem.id}`, 'success');
      this.renderItems();
      this.scrollToSection('#search-and-filter');
    });
  },

  bindDropzones() {
    ['lost', 'found'].forEach(type => {
      const dropzone = document.getElementById(`${type}-dropzone`);
      const fileInput = document.getElementById(`${type}-image-input`);
      const removeBtn = document.getElementById(`${type}-remove-img`);

      dropzone?.addEventListener('click', (e) => {
        if (e.target !== removeBtn && !removeBtn?.contains(e.target)) {
          fileInput?.click();
        }
      });

      fileInput?.addEventListener('change', () => {
        if (fileInput.files && fileInput.files[0]) {
          this.processImageFile(fileInput.files[0], type);
        }
      });

      removeBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        this.resetDropzone(type);
      });
    });

    // Sample Chips
    document.querySelectorAll('.sample-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-target');
        const img = btn.getAttribute('data-img');
        this.setDropzoneImage(target, img);
      });
    });
  },

  processImageFile(file, type) {
    if (!file.type.startsWith('image/')) {
      this.showToast('Please select a valid image file', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      this.setDropzoneImage(type, e.target.result);
    };
    reader.readAsDataURL(file);
  },

  setDropzoneImage(type, src) {
    this.uploadedImages[type] = src;
    const previewBox = document.getElementById(`${type}-dropzone-preview`);
    const previewImg = document.getElementById(`${type}-preview-img`);
    const emptyBox = document.getElementById(`${type}-dropzone-empty`);

    if (previewBox && previewImg && emptyBox) {
      previewImg.src = src;
      emptyBox.classList.add('hidden');
      previewBox.classList.remove('hidden');
    }
  },

  resetDropzone(type) {
    this.uploadedImages[type] = null;
    const previewBox = document.getElementById(`${type}-dropzone-preview`);
    const fileInput = document.getElementById(`${type}-image-input`);
    const emptyBox = document.getElementById(`${type}-dropzone-empty`);

    if (fileInput) fileInput.value = '';
    if (previewBox) previewBox.classList.add('hidden');
    if (emptyBox) emptyBox.classList.remove('hidden');
  },

  /* --------------------------------------------------------------------------
     5. COMPLAINT PORTAL & TRACKING
     -------------------------------------------------------------------------- */
  bindComplaintSystem() {
    // Complaint Submit
    const complaintForm = document.getElementById('bbd-complaint-form');
    complaintForm?.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = {
        name: document.getElementById('cmp-name')?.value.trim(),
        studentId: document.getElementById('cmp-id')?.value.trim(),
        school: document.getElementById('cmp-school')?.value,
        category: document.getElementById('cmp-category')?.value,
        relatedItem: document.getElementById('cmp-related')?.value.trim() || 'N/A',
        description: document.getElementById('cmp-desc')?.value.trim(),
        contactEmail: document.getElementById('cmp-email')?.value.trim(),
        contactPhone: document.getElementById('cmp-phone')?.value.trim()
      };

      const newCmp = DataStore.addComplaint(data);
      complaintForm.reset();

      this.showToast(`Complaint submitted successfully. Your complaint ID #${newCmp.id} has been generated.`, 'success');
      this.renderTrackStatus(newCmp.id);
      this.scrollToSection('#track-complaint');
    });

    // Track Status Form
    const trackForm = document.getElementById('track-status-form');
    trackForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('track-id-input')?.value.trim();
      if (id) {
        this.renderTrackStatus(id);
      }
    });

    // Quick track button in topbar
    document.getElementById('nav-track-btn')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.scrollToSection('#track-complaint');
      document.getElementById('track-id-input')?.focus();
    });
  },

  renderTrackStatus(complaintId) {
    const resultBox = document.getElementById('track-result-box');
    if (!resultBox) return;

    const cmp = DataStore.getComplaintById(complaintId);

    if (!cmp) {
      resultBox.innerHTML = `
        <div class="track-status-display text-center">
          <p style="color:var(--lost-red); font-weight:700;"><i class="fa-solid fa-triangle-exclamation"></i> No complaint found with ID "${this.escapeHtml(complaintId)}".</p>
          <small class="text-muted">Please check the ID format (e.g. BBD-CMP-101) or file a new complaint.</small>
        </div>
      `;
      return;
    }

    const step = cmp.step || (cmp.status === 'Resolved' ? 3 : (cmp.status === 'Under Review' ? 2 : 1));
    const statusClass = cmp.status === 'Resolved' ? 'status-resolved' : (cmp.status === 'Under Review' ? 'status-under-review' : 'status-submitted');

    resultBox.innerHTML = `
      <div class="track-status-display">
        <div class="track-badge-header">
          <div>
            <strong style="font-size:1.05rem; color:var(--navy-900);">Complaint ID: ${cmp.id}</strong>
            <small style="display:block; color:var(--text-muted);">Filed on ${cmp.submittedDate} &bull; ${this.escapeHtml(cmp.category)}</small>
          </div>
          <span class="badge-status ${statusClass}">${cmp.status.toUpperCase()}</span>
        </div>

        <!-- 3-Step Visual Progress -->
        <div class="complaint-stepper-visual">
          <div class="stepper-track-line"></div>
          
          <div class="step-node ${step >= 1 ? 'completed' : ''}">
            <div class="step-circle-node"><i class="fa-solid fa-check"></i></div>
            <span>Submitted</span>
          </div>

          <div class="step-node ${step === 2 ? 'active' : (step > 2 ? 'completed' : '')}">
            <div class="step-circle-node">${step > 2 ? '<i class="fa-solid fa-check"></i>' : '2'}</div>
            <span>Under Review</span>
          </div>

          <div class="step-node ${step === 3 ? 'completed' : ''}">
            <div class="step-circle-node">${step === 3 ? '<i class="fa-solid fa-check"></i>' : '3'}</div>
            <span>Resolved</span>
          </div>
        </div>

        <div style="background:#FFFFFF; border:1px solid var(--border-clean); border-radius:8px; padding:12px; font-size:0.85rem;">
          <strong style="color:var(--navy-900); display:block; margin-bottom:2px;">Proctor Desk Remarks:</strong>
          <p style="color:var(--text-muted);">${this.escapeHtml(cmp.adminRemarks || 'Investigation in progress with campus security.')}</p>
        </div>

        <div style="font-size:0.8rem; color:var(--text-light); display:flex; justify-content:space-between;">
          <span>Student ID: ${this.escapeHtml(cmp.studentId)}</span>
          <span>School: ${this.escapeHtml(cmp.school)}</span>
        </div>
      </div>
    `;
  },

  /* --------------------------------------------------------------------------
     6. MODALS & LIGHTBOX
     -------------------------------------------------------------------------- */
  bindModals() {
    // Details Modal
    const itemModal = document.getElementById('item-details-modal');
    const closeItemBtn = document.getElementById('close-item-modal');
    closeItemBtn?.addEventListener('click', () => itemModal?.classList.add('hidden'));
    itemModal?.addEventListener('click', (e) => {
      if (e.target === itemModal) itemModal.classList.add('hidden');
    });

    // Lightbox Modal
    const lbModal = document.getElementById('lightbox-modal');
    const closeLbBtn = document.getElementById('close-lightbox');
    closeLbBtn?.addEventListener('click', () => lbModal?.classList.add('hidden'));
    lbModal?.addEventListener('click', (e) => {
      if (e.target === lbModal) lbModal.classList.add('hidden');
    });
  },

  openItemDetailsModal(itemId) {
    const item = DataStore.getItemById(itemId);
    const modal = document.getElementById('item-details-modal');
    const content = document.getElementById('modal-item-body-content');
    const badge = document.getElementById('modal-item-id-badge');

    if (!item || !modal || !content) return;

    const isLost = item.type === 'lost';
    if (badge) badge.textContent = `REPORT ID #${item.id} &bull; ${item.type.toUpperCase()}`;

    content.innerHTML = `
      <div class="modal-item-layout">
        <div>
          <img src="${item.image}" alt="${this.escapeHtml(item.name)}" class="modal-item-img" onclick="App.openLightbox('${item.image}', '${this.escapeHtml(item.name)}')">
          <small style="display:block; text-align:center; color:var(--text-light); margin-top:6px; font-size:0.75rem;"><i class="fa-solid fa-magnifying-glass-plus"></i> Click image to zoom</small>
        </div>
        
        <div>
          <span class="card-status-badge ${isLost ? 'badge-lost' : 'badge-found'}" style="position:static; margin-bottom:8px;">${isLost ? 'LOST BELONGING' : 'FOUND ITEM'}</span>
          <h2 style="font-size:1.45rem; font-weight:800; color:var(--navy-900); margin:4px 0 10px 0;">${this.escapeHtml(item.name)}</h2>
          
          <div class="modal-meta-table">
            <div class="meta-row"><span>Category:</span> <strong>${this.escapeHtml(item.category)}</strong></div>
            <div class="meta-row"><span>School / Dept:</span> <strong>${this.escapeHtml(item.school)}</strong></div>
            <div class="meta-row"><span>Campus Location:</span> <strong>${this.escapeHtml(item.location)}</strong></div>
            <div class="meta-row"><span>Date Reported:</span> <strong>${this.formatDate(item.date)}</strong></div>
            <div class="meta-row"><span>Current Custody:</span> <strong style="color:var(--sky-600);">${this.escapeHtml(item.custody || 'With Reporter')}</strong></div>
          </div>

          <div style="margin-bottom:18px;">
            <h4 style="font-size:0.9rem; font-weight:800; color:var(--navy-900); margin-bottom:4px;">Item Description:</h4>
            <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.55;">${this.escapeHtml(item.description)}</p>
          </div>

          <div style="background:var(--sky-50); border:1px solid var(--sky-200); border-radius:8px; padding:12px; margin-bottom:18px;">
            <strong style="color:var(--navy-900); font-size:0.85rem;"><i class="fa-solid fa-address-card text-accent"></i> Contact Official / Reporter:</strong>
            <p style="font-size:0.84rem; color:var(--navy-850); margin-top:2px;">
              ${this.escapeHtml(item.contactName)} &bull; <a href="mailto:${item.contactEmail}" style="color:var(--sky-600); font-weight:700;">${item.contactEmail}</a>
            </p>
          </div>

          <div style="display:flex; gap:10px;">
            <a href="mailto:${item.contactEmail}?subject=Inquiry regarding BBD Lost and Found Report %23${item.id} (${encodeURIComponent(item.name)})" class="btn btn-navy-solid btn-sm" style="flex:1;">
              <i class="fa-solid fa-envelope"></i> Send Verified Inquiry
            </a>
            <button type="button" class="btn btn-outline-navy btn-sm" onclick="App.shareItemLink('${item.id}')">
              <i class="fa-solid fa-share-nodes"></i> Share
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
  },

  shareItemLink(id) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      this.showToast(`Link for item #${id} copied to clipboard!`, 'success');
    }
  },

  openLightbox(src, caption) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (!modal || !img) return;
    img.src = src;
    if (cap) cap.textContent = caption || 'BBD Item Zoom View';
    modal.classList.remove('hidden');
  },

  /* --------------------------------------------------------------------------
     7. ANIMATED STATISTICS COUNTERS
     -------------------------------------------------------------------------- */
  bindStatsCounter() {
    const statsSection = document.getElementById('stats-banner');
    const counters = document.querySelectorAll('.stat-big-num');
    let started = false;

    if (!statsSection || counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started) {
        started = true;
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'), 10) || 100;
          let current = 0;
          const step = Math.ceil(target / 40);
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(interval);
            }
            counter.textContent = `${current.toLocaleString()}+`;
          }, 30);
        });
      }
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  },

  /* --------------------------------------------------------------------------
     8. TOAST NOTIFICATION UTILITY
     -------------------------------------------------------------------------- */
  showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let icon = 'fa-circle-info';
    if (type === 'success') icon = 'fa-circle-check text-accent';
    else if (type === 'error') icon = 'fa-circle-xmark text-danger';

    toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${this.escapeHtml(msg)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(12px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  },

  formatDate(dateStr) {
    if (!dateStr) return 'Recently';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  },

  escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
};

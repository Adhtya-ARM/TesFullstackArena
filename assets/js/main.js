/**
 * Logika Halaman Beranda (index.html) — PT Fresh Galang Mandiri
 */
(() => {
  'use strict';

  const dataApi = window.FGM_DATA;
  if (!dataApi) return;

  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const headerSearchBtn = document.getElementById('header-search-btn');

  const filterForm = document.getElementById('filter-form');
  const searchInput = document.getElementById('search-input');
  const filterCategory = document.getElementById('filter-category');
  const filterMethod = document.getElementById('filter-method');
  const filterType = document.getElementById('filter-type');
  const filterLocation = document.getElementById('filter-location');
  const filterSort = document.getElementById('filter-sort');
  const resetBtn = document.getElementById('filter-reset-btn');

  const sectionCert = document.getElementById('section-cert');
  const sectionNonCert = document.getElementById('section-noncert');
  const certGrid = document.getElementById('cert-grid');
  const nonCertGrid = document.getElementById('noncert-grid');
  const certCount = document.getElementById('cert-count');
  const nonCertCount = document.getElementById('noncert-count');

  // Header transparan -> solid saat di-scroll
  function handleScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Menu mobile drawer
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });

    mobileDrawer.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        mobileDrawer.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // Tombol kaca pembesar di navbar mengarahkan fokus ke kolom pencarian
  if (headerSearchBtn && searchInput) {
    headerSearchBtn.addEventListener('click', () => {
      const target = document.getElementById('katalog-pelatihan');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => searchInput.focus(), 250);
    });
  }

  function renderGrid(gridEl, countEl, items) {
    if (!gridEl) return;
    gridEl.replaceChildren();
    if (countEl) countEl.textContent = `${items.length} Program Tersedia`;

    if (items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const title = document.createElement('p');
      title.textContent = 'Program pelatihan tidak ditemukan. Coba ubah kata kunci atau filter.';
      empty.appendChild(title);
      gridEl.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((prog) => fragment.appendChild(dataApi.createProgramCard(prog)));
    gridEl.appendChild(fragment);
  }

  function applyFilters() {
    const query = dataApi.sanitizeText(searchInput ? searchInput.value : '', 100).toLowerCase();
    const category = filterCategory ? filterCategory.value : '';
    const method = filterMethod ? filterMethod.value : '';
    const type = filterType ? filterType.value : '';
    const location = filterLocation ? filterLocation.value : '';
    const sort = filterSort ? filterSort.value : 'default';

    // Highlight dropdown yang aktif
    [filterCategory, filterMethod, filterType, filterLocation].forEach((sel) => {
      if (sel) sel.classList.toggle('has-value', sel.value !== '');
    });
    if (filterSort) filterSort.classList.toggle('has-value', filterSort.value !== 'default');

    if (resetBtn) {
      const hasAnyFilter = Boolean(query || category || method || type || location || sort !== 'default');
      resetBtn.hidden = !hasAnyFilter;
    }

    const filtered = dataApi.PROGRAMS.filter((item) => {
      if (category && item.category !== category) return false;
      if (method && item.method !== method) return false;
      if (location && item.location !== location) return false;
      if (query) {
        const text = `${item.title} ${item.category} ${item.location} ${item.method}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });

    if (sort === 'title_asc') {
      filtered.sort((a, b) => a.title.localeCompare(b.title));
    }

    const certItems = filtered.filter((p) => p.type === 'sertifikasi');
    const nonCertItems = filtered.filter((p) => p.type === 'non-sertifikasi');

    if (sectionCert) sectionCert.hidden = type === 'non-sertifikasi';
    if (sectionNonCert) sectionNonCert.hidden = type === 'sertifikasi';

    renderGrid(certGrid, certCount, certItems);
    renderGrid(nonCertGrid, nonCertCount, nonCertItems);
  }

  if (filterForm) {
    filterForm.addEventListener('submit', (event) => {
      event.preventDefault();
      applyFilters();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  [filterCategory, filterMethod, filterType, filterLocation, filterSort].forEach((sel) => {
    if (sel) sel.addEventListener('change', applyFilters);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (filterCategory) filterCategory.value = '';
      if (filterMethod) filterMethod.value = '';
      if (filterType) filterType.value = '';
      if (filterLocation) filterLocation.value = '';
      if (filterSort) filterSort.value = 'default';
      applyFilters();
    });
  }

  applyFilters();
})();


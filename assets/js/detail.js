/**
 * Logika Halaman Detail Pelatihan (detail.html) — PT Fresh Galang Mandiri
 */
(() => {
  'use strict';

  const dataApi = window.FGM_DATA;
  if (!dataApi) return;

  const pageLoadedAt = Date.now();
  const params = new URLSearchParams(window.location.search);
  const requestedId = dataApi.sanitizeText(params.get('id') || '', 40);

  const selectedProgram =
    dataApi.PROGRAMS.find((p) => p.id === requestedId) || dataApi.PROGRAMS[0];

  // Mobile drawer
  const mobileToggle = document.getElementById('mobile-toggle-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const open = !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
    });
  }

  // Isi Hero, Info Strip, & Judul Form sesuai kartu yang diklik
  document.title = `${selectedProgram.title} — PT Fresh Galang Mandiri`;

  const titleEl = document.getElementById('detail-title');
  const feeEl = document.getElementById('detail-fee-info');
  const imgEl = document.getElementById('detail-image');
  const dateEl = document.getElementById('detail-date');
  const methodEl = document.getElementById('detail-method');
  const locEl = document.getElementById('detail-location');
  const regProgramInput = document.getElementById('reg-program');

  if (titleEl) titleEl.textContent = selectedProgram.title;
  if (feeEl) feeEl.textContent = selectedProgram.feeInfo;
  if (imgEl) {
    imgEl.src = dataApi.safeImagePath(selectedProgram.image);
    imgEl.alt = selectedProgram.title;
  }
  if (dateEl) dateEl.textContent = selectedProgram.date;
  if (methodEl) methodEl.textContent = `Metode: ${selectedProgram.method}`;
  if (locEl) locEl.textContent = selectedProgram.location;
  if (regProgramInput) regProgramInput.value = selectedProgram.title;

  // Isi Penjelasan Pelatihan (1 template yang sama untuk semua program)
  const shared = dataApi.SHARED_TRAINING_DETAIL;
  const aboutEl = document.getElementById('detail-about');
  if (aboutEl) aboutEl.textContent = shared.about;

  // Render Accordion Modul
  const modulesEl = document.getElementById('detail-modules');
  if (modulesEl) {
    modulesEl.replaceChildren();
    shared.modules.forEach((mod, idx) => {
      const card = document.createElement('div');
      card.className = 'module-card';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'module-header';
      btn.setAttribute('aria-expanded', 'true');
      const labelSpan = document.createElement('span');
      labelSpan.textContent = mod.group;
      const arrowSpan = document.createElement('span');
      arrowSpan.textContent = '▾';
      btn.append(labelSpan, arrowSpan);

      const ul = document.createElement('ul');
      ul.className = 'module-list';
      ul.id = `module-group-${idx}`;

      mod.items.forEach((itemText) => {
        const li = document.createElement('li');
        li.className = 'module-item';
        const icon = document.createElement('span');
        icon.textContent = '📄';
        const txt = document.createElement('span');
        txt.textContent = itemText;
        li.append(icon, txt);
        ul.appendChild(li);
      });

      btn.addEventListener('click', () => {
        const isHidden = ul.hidden;
        ul.hidden = !isHidden;
        btn.setAttribute('aria-expanded', String(isHidden));
        arrowSpan.textContent = isHidden ? '▾' : '▸';
      });

      card.append(btn, ul);
      modulesEl.appendChild(card);
    });
  }

  function renderCheckList(containerId, items) {
    const ul = document.getElementById(containerId);
    if (!ul) return;
    ul.replaceChildren();
    items.forEach((text) => {
      const li = document.createElement('li');
      li.className = 'check-list__item';
      const check = document.createElement('span');
      check.textContent = '✓';
      const label = document.createElement('span');
      label.textContent = text;
      li.append(check, label);
      ul.appendChild(li);
    });
  }

  renderCheckList('detail-requirements', shared.requirements);
  renderCheckList('detail-facilities', shared.facilities);
  renderCheckList('detail-methods', shared.methods);

  const schedDate = document.getElementById('schedule-date');
  const schedPlace = document.getElementById('schedule-place');
  const schedCity = document.getElementById('schedule-city');
  if (schedDate) schedDate.textContent = selectedProgram.date;
  if (schedPlace) schedPlace.textContent = shared.schedule.tempat;
  if (schedCity) schedCity.textContent = selectedProgram.location;

  // Render 3 kartu pelatihan terkait di bagian bawah
  const relatedGrid = document.getElementById('related-grid');
  if (relatedGrid) {
    relatedGrid.replaceChildren();
    const others = dataApi.PROGRAMS.filter((p) => p.id !== selectedProgram.id).slice(0, 3);
    const fragment = document.createDocumentFragment();
    others.forEach((prog) => fragment.appendChild(dataApi.createProgramCard(prog)));
    relatedGrid.appendChild(fragment);
  }

  // Validasi Keamanan Form & Notifikasi Terkirim (tanpa menyimpan ke database)
  const form = document.getElementById('detail-register-form');
  const notif = document.getElementById('detail-form-notif');

  if (form && notif) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      // Cek honeypot anti-bot
      const honeypot = document.getElementById('reg-company-url');
      if (honeypot && honeypot.value.trim() !== '') {
        return;
      }

      // Cek jeda interaksi minimum 1 detik (anti-bot cepat)
      if (Date.now() - pageLoadedAt < 1000) {
        notif.textContent = 'Pengiriman terlalu cepat, silakan periksa kembali data Anda.';
        notif.className = 'form-notif is-error';
        notif.hidden = false;
        return;
      }

      const name = dataApi.sanitizeText(document.getElementById('reg-name')?.value, 80);
      const company = dataApi.sanitizeText(document.getElementById('reg-company')?.value, 100);
      const email = dataApi.sanitizeText(document.getElementById('reg-email')?.value, 120);
      const phone = dataApi.sanitizeText(document.getElementById('reg-phone')?.value, 20);
      const programTitle = dataApi.sanitizeText(regProgramInput?.value, 160);
      const message = dataApi.sanitizeText(document.getElementById('reg-message')?.value, 500);

      if (name.length < 2 || company.length < 2) {
        notif.textContent = 'Mohon lengkapi Nama Lengkap dan Nama Perusahaan.';
        notif.className = 'form-notif is-error';
        notif.hidden = false;
        return;
      }

      if (!dataApi.isValidEmail(email)) {
        notif.textContent = 'Format alamat email tidak valid.';
        notif.className = 'form-notif is-error';
        notif.hidden = false;
        return;
      }

      if (!dataApi.isValidPhone(phone)) {
        notif.textContent = 'Nomor HP harus terdiri dari 9 hingga 15 digit angka.';
        notif.className = 'form-notif is-error';
        notif.hidden = false;
        return;
      }

      if (message.length < 5) {
        notif.textContent = 'Mohon isi pesan atau kebutuhan pelatihan minimal 5 karakter.';
        notif.className = 'form-notif is-error';
        notif.hidden = false;
        return;
      }

      notif.textContent = `Data sudah dikirim! Terima kasih ${name} (${company}), pendaftaran untuk "${programTitle}" telah diterima.`;
      notif.className = 'form-notif is-success';
      notif.hidden = false;

      form.reset();
      if (regProgramInput) regProgramInput.value = selectedProgram.title;
    });
  }
})();


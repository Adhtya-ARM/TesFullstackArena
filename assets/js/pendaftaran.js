
(() => {
  'use strict';

  const dataApi = window.FGM_DATA;
  if (!dataApi) return;

  const pageLoadedAt = Date.now();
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

  const form = document.getElementById('pendaftaran-form');
  const notif = document.getElementById('reg-notif');
  const stepCounterLabel = document.getElementById('step-counter-label');
  const stepNameLabel = document.getElementById('step-name-label');

  const steps = [
    document.getElementById('step-1'),
    document.getElementById('step-2'),
    document.getElementById('step-3'),
  ];
  const bars = [
    document.getElementById('bar-step-1'),
    document.getElementById('bar-step-2'),
    document.getElementById('bar-step-3'),
  ];
  const stepNames = ['Kebutuhan Pelatihan', 'Data Penanggung Jawab', 'Konfirmasi & Kirim'];

  function showNotif(message, type) {
    if (!notif) return;
    notif.textContent = message;
    notif.className = `form-notif ${type === 'success' ? 'is-success' : 'is-error'}`;
    notif.hidden = false;
  }

  function clearNotif() {
    if (!notif) return;
    notif.textContent = '';
    notif.hidden = true;
  }

  function goToStep(stepNumber) {
    clearNotif();
    steps.forEach((el, idx) => {
      if (el) el.hidden = idx + 1 !== stepNumber;
    });
    bars.forEach((bar, idx) => {
      if (!bar) return;
      bar.classList.toggle('is-active', idx + 1 === stepNumber);
      bar.classList.toggle('is-done', idx + 1 < stepNumber);
    });
    if (stepCounterLabel) stepCounterLabel.textContent = `Langkah ${stepNumber} dari 3`;
    if (stepNameLabel) stepNameLabel.textContent = stepNames[stepNumber - 1] || '';
  }

  const inputJudul = document.getElementById('input-judul');
  const inputPeserta = document.getElementById('input-peserta');
  const inputPerusahaan = document.getElementById('input-perusahaan');
  const inputPic = document.getElementById('input-pic');
  const inputEmail = document.getElementById('input-email');
  const inputHp = document.getElementById('input-hp');
  const inputMetode = document.getElementById('input-metode');

  document.getElementById('btn-to-step-2')?.addEventListener('click', () => {
    const perusahaan = dataApi.sanitizeText(inputPerusahaan?.value, 120);
    if (perusahaan.length < 2) {
      showNotif('Mohon isi Nama Perusahaan terlebih dahulu (minimal 2 karakter).', 'error');
      inputPerusahaan?.focus();
      return;
    }
    goToStep(2);
  });

  document.getElementById('btn-back-step-1')?.addEventListener('click', () => goToStep(1));

  document.getElementById('btn-to-step-3')?.addEventListener('click', () => {
    const pic = dataApi.sanitizeText(inputPic?.value, 80);
    const email = dataApi.sanitizeText(inputEmail?.value, 120);
    const hp = dataApi.sanitizeText(inputHp?.value, 20);

    if (pic.length < 2) {
      showNotif('Mohon isi Nama Lengkap PIC (minimal 2 karakter).', 'error');
      inputPic?.focus();
      return;
    }
    if (!dataApi.isValidEmail(email)) {
      showNotif('Format alamat Email tidak valid.', 'error');
      inputEmail?.focus();
      return;
    }
    if (!dataApi.isValidPhone(hp)) {
      showNotif('Nomor HP / WhatsApp harus terdiri dari 9 hingga 15 digit angka.', 'error');
      inputHp?.focus();
      return;
    }

    // Isi ringkasan konfirmasi
    const judul = dataApi.sanitizeText(inputJudul?.value, 160) || 'Belum ditentukan';
    const peserta = dataApi.sanitizeText(inputPeserta?.value, 40) || '-';
    const perusahaan = dataApi.sanitizeText(inputPerusahaan?.value, 120);
    const metode = dataApi.sanitizeText(inputMetode?.value, 30);

    document.getElementById('sum-judul').textContent = judul;
    document.getElementById('sum-peserta').textContent = peserta;
    document.getElementById('sum-perusahaan').textContent = perusahaan;
    document.getElementById('sum-pic').textContent = `${pic} (${metode})`;
    document.getElementById('sum-email').textContent = email;
    document.getElementById('sum-hp').textContent = hp;

    goToStep(3);
  });

  document.getElementById('btn-back-step-2')?.addEventListener('click', () => goToStep(2));

  form?.addEventListener('submit', (event) => {
    event.preventDefault();

    const hpField = document.getElementById('hp-website');
    if (hpField && hpField.value.trim() !== '') {
      return;
    }

    if (Date.now() - pageLoadedAt < 1000) {
      showNotif('Pengiriman terlalu cepat, mohon periksa kembali data Anda.', 'error');
      return;
    }

    const perusahaan = dataApi.sanitizeText(inputPerusahaan?.value, 120);
    const pic = dataApi.sanitizeText(inputPic?.value, 80);

    showNotif(
      `Data pendaftaran sudah dikirim! Terima kasih ${pic} dari ${perusahaan}, tim kami akan segera menghubungi Anda.`,
      'success'
    );
    form.reset();
    goToStep(1);
    // Tampilkan ulang notif sukses setelah reset ke langkah 1
    showNotif(
      `Data pendaftaran sudah dikirim! Terima kasih ${pic} dari ${perusahaan}, tim kami akan segera menghubungi Anda.`,
      'success'
    );
  });
})();


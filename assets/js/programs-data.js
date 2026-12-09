/**
 * Data & Helper Keamanan Bersama — PT Fresh Galang Mandiri
 * Menggunakan 3 gambar (2 orang, 1 cowok, 1 cewek) yang dipasang secara acak
 * pada 3 judul pelatihan yang beragam, serta 1 template penjelasan yang sama.
 */
(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const SAFE_IMG_REGEX = /^assets\/images\/[a-zA-Z0-9._-]+$/;

  // 3 Gambar sesuai permintaan: 2 orang, 1 cowok, 1 cewek
  const TRAINING_IMAGES = [
    'assets/images/thumb-team.svg',
    'assets/images/thumb-cowok.svg',
    'assets/images/thumb-cewek.svg',
  ];

  // Fungsi acak gambar (Fisher-Yates shuffle) agar 3 gambar tersebar acak
  function getShuffledImages() {
    const pool = [...TRAINING_IMAGES];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool;
  }

  const certImages = getShuffledImages();
  const nonCertImages = getShuffledImages();

  // 3 Judul pelatihan yang beragam untuk Sertifikasi & Non Sertifikasi
  const PROGRAMS = [
    {
      id: 'tkbt-2',
      type: 'sertifikasi',
      title: 'Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI',
      category: 'K3 & Safety',
      method: 'Online',
      location: 'Yogyakarta',
      date: '12 - 15 September 2026',
      feeInfo: 'Sertifikat Resmi KEMNAKER RI',
      image: certImages[0],
    },
    {
      id: 'ak3-umum',
      type: 'sertifikasi',
      title: 'Pelatihan Ahli K3 Umum Sertifikasi KEMNAKER RI',
      category: 'K3 & Safety',
      method: 'Hybrid',
      location: 'Jakarta',
      date: '18 - 30 September 2026',
      feeInfo: 'Sertifikat Resmi KEMNAKER RI',
      image: certImages[1],
    },
    {
      id: 'p3k-kerja',
      type: 'sertifikasi',
      title: 'Pelatihan dan Sertifikasi Petugas P3K di Tempat Kerja',
      category: 'Manajemen Mutu',
      method: 'Offline',
      location: 'Surabaya',
      date: '24 - 26 September 2026',
      feeInfo: 'Sertifikat Resmi KEMNAKER RI',
      image: certImages[2],
    },
    {
      id: 'non-tkbt-workshop',
      type: 'non-sertifikasi',
      title: 'Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI',
      category: 'Konstruksi',
      method: 'Online',
      location: 'Yogyakarta',
      date: '02 - 03 Oktober 2026',
      feeInfo: 'Sertifikat Pelatihan Internal',
      image: nonCertImages[0],
    },
    {
      id: 'non-ak3-workshop',
      type: 'non-sertifikasi',
      title: 'Pelatihan Ahli K3 Umum Sertifikasi KEMNAKER RI',
      category: 'K3 & Safety',
      method: 'Online',
      location: 'Bandung',
      date: '08 - 10 Oktober 2026',
      feeInfo: 'Sertifikat Pelatihan Internal',
      image: nonCertImages[1],
    },
    {
      id: 'non-p3k-workshop',
      type: 'non-sertifikasi',
      title: 'Pelatihan dan Sertifikasi Petugas P3K di Tempat Kerja',
      category: 'Lingkungan',
      method: 'Offline',
      location: 'Yogyakarta',
      date: '14 - 15 Oktober 2026',
      feeInfo: 'Sertifikat Pelatihan Internal',
      image: nonCertImages[2],
    },
  ];

  // 1 Penjelasan yang sama untuk semua halaman detail pelatihan
  const SHARED_TRAINING_DETAIL = {
    about:
      'Bekerja di lingkungan industri maupun proyek berisiko tinggi menuntut kompetensi keselamatan dan kesehatan kerja (K3) yang terstandar. Melalui program ini, PT Fresh Galang Mandiri membekali peserta dengan pemahaman regulasi nasional, identifikasi potensi bahaya, pengendalian risiko, serta praktik prosedur kerja aman sesuai standar industri terkini sehingga peserta siap menerapkan budaya keselamatan secara profesional di tempat kerja.',
    modules: [
      {
        group: 'Kelompok Dasar',
        items: ['Peraturan Perundang-undangan K3 & Kebijakan Keselamatan Kerja Nasional (2 JP)'],
      },
      {
        group: 'Kelompok Inti',
        items: [
          'Identifikasi Bahaya, Penilaian Risiko & Pengendalian (HIRADC / JSA) (4 JP)',
          'Alat Pelindung Diri (APD), Peralatan Keselamatan & Inspeksi Berkala (4 JP)',
          'Prosedur Kerja Aman, Izin Kerja & Manajemen Risiko Lapangan (4 JP)',
          'Teori & Praktik Penanganan Kondisi Darurat dan Evakuasi Kerja (6 JP)',
          'Studi Kasus Kecelakaan Kerja & Investigasi Akar Masalah (4 JP)',
        ],
      },
      {
        group: 'Kelompok Penunjang',
        items: ['Teori & Praktik Evaluasi Kompetensi dan Simulasi Lapangan (4 JP)'],
      },
    ],
    requirements: [
      'Berpendidikan minimal SMA/SMK/Sederajat',
      'Berbadan sehat jasmani dan rohani',
      'Berkelakuan baik dan berkomitmen mengikuti seluruh sesi',
      'Melampirkan salinan identitas diri (KTP) yang masih berlaku',
    ],
    facilities: [
      'Training Kit',
      'Sertifikat Pelatihan',
      'Modul Materi Lengkap',
      '2x Makan Siang & 2x Coffee Break (untuk kelas tatap muka)',
      'Souvenir Eksklusif',
    ],
    methods: ['Pre Test', 'Presentation', 'Discussion', 'Case Study', 'Post Test', 'Evaluation'],
    schedule: {
      tempat: 'Pusat Pelatihan PT Fresh Galang Mandiri / Online Zoom',
    },
  };

  // Helper Keamanan: bersihkan karakter berbahaya untuk mencegah XSS
  function sanitizeText(raw, maxLen = 150) {
    return String(raw || '')
      .replace(/[\u0000-\u001F\u007F<>]/g, '')
      .trim()
      .slice(0, maxLen);
  }

  function safeImagePath(path) {
    if (typeof path === 'string' && SAFE_IMG_REGEX.test(path)) {
      return path;
    }
    return 'assets/images/thumb-team.svg';
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || '').trim());
  }

  function isValidPhone(phone) {
    const digits = String(phone || '').replace(/\D/g, '');
    return digits.length >= 9 && digits.length <= 15;
  }

  function buildCalendarIcon() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('width', '13');
    svg.setAttribute('height', '13');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('aria-hidden', 'true');

    const rect = document.createElementNS(SVG_NS, 'rect');
    rect.setAttribute('x', '3');
    rect.setAttribute('y', '4');
    rect.setAttribute('width', '18');
    rect.setAttribute('height', '18');
    rect.setAttribute('rx', '2');

    const l1 = document.createElementNS(SVG_NS, 'line');
    l1.setAttribute('x1', '16');
    l1.setAttribute('y1', '2');
    l1.setAttribute('x2', '16');
    l1.setAttribute('y2', '6');

    const l2 = document.createElementNS(SVG_NS, 'line');
    l2.setAttribute('x1', '8');
    l2.setAttribute('y1', '2');
    l2.setAttribute('x2', '8');
    l2.setAttribute('y2', '6');

    const l3 = document.createElementNS(SVG_NS, 'line');
    l3.setAttribute('x1', '3');
    l3.setAttribute('y1', '10');
    l3.setAttribute('x2', '21');
    l3.setAttribute('y2', '10');

    svg.append(rect, l1, l2, l3);
    return svg;
  }

  // Render 1 kartu program secara aman (tanpa innerHTML) agar klik mengarah ke detail.html
  function createProgramCard(program) {
    const link = document.createElement('a');
    link.className = 'program-card';
    link.href = `detail.html?id=${encodeURIComponent(program.id)}`;
    link.setAttribute('aria-label', program.title);

    const media = document.createElement('div');
    media.className = 'program-card__media';

    const img = document.createElement('img');
    img.className = 'program-card__img';
    img.src = safeImagePath(program.image);
    img.alt = program.title;
    img.width = 96;
    img.height = 84;
    img.loading = 'lazy';

    const badge = document.createElement('span');
    badge.className =
      program.method === 'Offline'
        ? 'program-badge badge-offline'
        : program.method === 'Hybrid'
        ? 'program-badge badge-hybrid'
        : 'program-badge badge-online';
    badge.textContent = program.method;

    media.append(img, badge);

    const body = document.createElement('div');
    body.className = 'program-card__body';

    const title = document.createElement('h3');
    title.className = 'program-card__title';
    title.textContent = program.title;

    const meta = document.createElement('p');
    meta.className = 'program-card__meta';
    const catNode = document.createTextNode(`${program.category} `);
    const sep = document.createElement('span');
    sep.className = 'meta-sep';
    sep.textContent = '|';
    const locNode = document.createTextNode(` ${program.location}`);
    meta.append(catNode, sep, locNode);

    const dateP = document.createElement('p');
    dateP.className = 'program-card__date';
    const dateSpan = document.createElement('span');
    dateSpan.textContent = program.date;
    dateP.append(buildCalendarIcon(), dateSpan);

    body.append(title, meta, dateP);
    link.append(media, body);
    return link;
  }

  window.FGM_DATA = {
    PROGRAMS,
    SHARED_TRAINING_DETAIL,
    sanitizeText,
    safeImagePath,
    isValidEmail,
    isValidPhone,
    createProgramCard,
  };
})();


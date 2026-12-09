
(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const SAFE_IMG_REGEX = /^assets\/images\/[a-zA-Z0-9._-]+$/;

  // 3 Gambar 2 orang, 1 cowok, 1 cewek
  const TRAINING_IMAGES = [
    "assets/images/thumb-team.svg",
    "assets/images/thumb-cowok.svg",
    "assets/images/thumb-cewek.svg",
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
      id: "tkbt-2",
      type: "sertifikasi",
      title:
        "Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI",
      category: "K3 & Safety",
      method: "Online",
      location: "Yogyakarta",
      date: "12 - 15 September 2026",
      feeInfo: "Sertifikat Resmi KEMNAKER RI",
      image: certImages[0],
      link: "pelatihan.html?id=tkbt-2",
    },
    {
      id: "ak3-umum",
      type: "sertifikasi",
      title: "Pelatihan Ahli K3 Umum Sertifikasi KEMNAKER RI",
      category: "K3 & Safety",
      method: "Hybrid",
      location: "Jakarta",
      date: "18 - 30 September 2026",
      feeInfo: "Sertifikat Resmi KEMNAKER RI",
      image: certImages[1],
      link: "pelatihan.html?id=ak3-umum",
    },
    {
      id: "p3k-kerja",
      type: "sertifikasi",
      title: "Pelatihan dan Sertifikasi Petugas P3K di Tempat Kerja",
      category: "Manajemen Mutu",
      method: "Offline",
      location: "Surabaya",
      date: "24 - 26 September 2026",
      feeInfo: "Sertifikat Resmi KEMNAKER RI",
      image: certImages[2],
    },
    {
      id: "non-tkbt-workshop",
      type: "non-sertifikasi",
      title:
        "Pembinaan dan Sertifikasi Tenaga Kerja Bangunan Tinggi (TKBT) Tingkat 2 by KEMNAKER RI",
      category: "Konstruksi",
      method: "Online",
      location: "Yogyakarta",
      date: "02 - 03 Oktober 2026",
      feeInfo: "Sertifikat Pelatihan Internal",
      image: nonCertImages[0],
      link: "pelatihan.html?id=non-tkbt-workshop",
    },
    {
      id: "non-ak3-workshop",
      type: "non-sertifikasi",
      title: "Pelatihan Ahli K3 Umum Sertifikasi KEMNAKER RI",
      category: "K3 & Safety",
      method: "Online",
      location: "Bandung",
      date: "08 - 10 Oktober 2026",
      feeInfo: "Sertifikat Pelatihan Internal",
      image: nonCertImages[1],
      link: "pelatihan.html?id=non-ak3-workshop",
    },
    {
      id: "non-p3k-workshop",
      type: "non-sertifikasi",
      title: "Pelatihan dan Sertifikasi Petugas P3K di Tempat Kerja",
      category: "Lingkungan",
      method: "Offline",
      location: "Yogyakarta",
      date: "14 - 15 Oktober 2026",
      feeInfo: "Sertifikat Pelatihan Internal",
      image: nonCertImages[2],
      link: "pelatihan.html?id=non-p3k-workshop",
    },
  ];

  // Penjelasannya sama
  const SHARED_TRAINING_DETAIL = {
    about:
      "Bekerja di lingkungan industri maupun proyek berisiko tinggi menuntut kompetensi keselamatan dan kesehatan kerja (K3) yang terstandar. Melalui program ini, PT Fresh Galang Mandiri membekali peserta dengan pemahaman regulasi nasional, identifikasi potensi bahaya, pengendalian risiko, serta praktik prosedur kerja aman sesuai standar industri terkini sehingga peserta siap menerapkan budaya keselamatan secara profesional di tempat kerja.",
    modules: [
      {
        group: "Kelompok Dasar",
        items: [
          "Peraturan Perundang-undangan K3 & Kebijakan Keselamatan Kerja Nasional (2 JP)",
        ],
      },
      {
        group: "Kelompok Inti",
        items: [
          "Identifikasi Bahaya, Penilaian Risiko & Pengendalian (HIRADC / JSA) (4 JP)",
          "Alat Pelindung Diri (APD), Peralatan Keselamatan & Inspeksi Berkala (4 JP)",
          "Prosedur Kerja Aman, Izin Kerja & Manajemen Risiko Lapangan (4 JP)",
          "Teori & Praktik Penanganan Kondisi Darurat dan Evakuasi Kerja (6 JP)",
          "Studi Kasus Kecelakaan Kerja & Investigasi Akar Masalah (4 JP)",
        ],
      },
      {
        group: "Kelompok Penunjang",
        items: [
          "Teori & Praktik Evaluasi Kompetensi dan Simulasi Lapangan (4 JP)",
        ],
      },
    ],
    requirements: [
      "Berpendidikan minimal SMA/SMK/Sederajat",
      "Berbadan sehat jasmani dan rohani",
      "Berkelakuan baik dan berkomitmen mengikuti seluruh sesi",
      "Melampirkan salinan identitas diri (KTP) yang masih berlaku",
    ],
    facilities: [
      "Training Kit",
      "Sertifikat Pelatihan",
      "Modul Materi Lengkap",
      "2x Makan Siang & 2x Coffee Break (untuk kelas tatap muka)",
      "Souvenir Eksklusif",
    ],
    methods: [
      "Pre Test",
      "Presentation",
      "Discussion",
      "Case Study",
      "Post Test",
      "Evaluation",
    ],
    schedule: {
      tempat: "Pusat Pelatihan PT Fresh Galang Mandiri / Online Zoom",
    },
  };

  // mencegah XSS
  function sanitizeText(raw, maxLen = 150) {
    return String(raw || "")
      .replace(/[\u0000-\u001F\u007F<>]/g, "")
      .trim()
      .slice(0, maxLen);
  }

  function safeImagePath(path) {
    if (typeof path === "string" && SAFE_IMG_REGEX.test(path)) {
      return path;
    }
    return "assets/images/thumb-team.svg";
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email || "").trim());
  }

  function isValidPhone(phone) {
    const digits = String(phone || "").replace(/\D/g, "");
    return digits.length >= 9 && digits.length <= 15;
  }

  function buildCalendarIcon() {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "13");
    svg.setAttribute("height", "13");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("aria-hidden", "true");

    const rect = document.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", "3");
    rect.setAttribute("y", "4");
    rect.setAttribute("width", "18");
    rect.setAttribute("height", "18");
    rect.setAttribute("rx", "2");

    const l1 = document.createElementNS(SVG_NS, "line");
    l1.setAttribute("x1", "16");
    l1.setAttribute("y1", "2");
    l1.setAttribute("x2", "16");
    l1.setAttribute("y2", "6");

    const l2 = document.createElementNS(SVG_NS, "line");
    l2.setAttribute("x1", "8");
    l2.setAttribute("y1", "2");
    l2.setAttribute("x2", "8");
    l2.setAttribute("y2", "6");

    const l3 = document.createElementNS(SVG_NS, "line");
    l3.setAttribute("x1", "3");
    l3.setAttribute("y1", "10");
    l3.setAttribute("x2", "21");
    l3.setAttribute("y2", "10");

    svg.append(rect, l1, l2, l3);
    return svg;
  }

  
  function createProgramCard(program) {
    const link = document.createElement("a");
    link.className = "program-card";
    link.href = `pelatihan.html?id=${encodeURIComponent(program.id)}`;
    link.setAttribute("aria-label", program.title);

    const media = document.createElement("div");
    media.className = "program-card__media";

    const img = document.createElement("img");
    img.className = "program-card__img";
    img.src = safeImagePath(program.image);
    img.alt = program.title;
    img.width = 96;
    img.height = 84;
    img.loading = "lazy";

    const badge = document.createElement("span");
    badge.className =
      program.method === "Offline"
        ? "program-badge badge-offline"
        : program.method === "Hybrid"
          ? "program-badge badge-hybrid"
          : "program-badge badge-online";
    badge.textContent = program.method;

    media.append(img, badge);

    const body = document.createElement("div");
    body.className = "program-card__body";

    const title = document.createElement("h3");
    title.className = "program-card__title";
    title.textContent = program.title;

    const meta = document.createElement("p");
    meta.className = "program-card__meta";
    const catNode = document.createTextNode(`${program.category} `);
    const sep = document.createElement("span");
    sep.className = "meta-sep";
    sep.textContent = "|";
    const locNode = document.createTextNode(` ${program.location}`);
    meta.append(catNode, sep, locNode);

    const dateP = document.createElement("p");
    dateP.className = "program-card__date";
    const dateSpan = document.createElement("span");
    dateSpan.textContent = program.date;
    dateP.append(buildCalendarIcon(), dateSpan);

    body.append(title, meta, dateP);
    link.append(media, body);
    return link;
  }

  // Pop-up Notifikasi Sukses yang interaktif & aman (tanpa innerHTML)
  function showPopupNotification({ title, message, homeHref = "index.html" }) {
    const existing = document.getElementById("fgm-popup-notif");
    if (existing) existing.remove();

    const backdrop = document.createElement("div");
    backdrop.id = "fgm-popup-notif";
    backdrop.className = "popup-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");

    const card = document.createElement("div");
    card.className = "popup-card";

    const iconWrap = document.createElement("div");
    iconWrap.className = "popup-icon-wrap";
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("width", "34");
    svg.setAttribute("height", "34");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.8");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("class", "popup-check-path");
    path.setAttribute("d", "M5 13l4 4L19 7");
    svg.appendChild(path);
    iconWrap.appendChild(svg);

    const h3 = document.createElement("h3");
    h3.className = "popup-title";
    h3.textContent = title || "Data Berhasil Dikirim!";

    const p = document.createElement("p");
    p.className = "popup-message";
    p.textContent = message || "";

    const actions = document.createElement("div");
    actions.className = "popup-actions";

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn btn-pill-outline";
    closeBtn.textContent = "Tutup";

    const homeLink = document.createElement("a");
    homeLink.href = homeHref;
    homeLink.className = "btn btn-pill-primary";
    homeLink.textContent = "Kembali ke Beranda";

    const closePopup = () => {
      backdrop.remove();
      document.removeEventListener("keydown", onEsc);
    };
    const onEsc = (e) => {
      if (e.key === "Escape") closePopup();
    };

    closeBtn.addEventListener("click", closePopup);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closePopup();
    });
    document.addEventListener("keydown", onEsc);

    actions.append(closeBtn, homeLink);
    card.append(iconWrap, h3, p, actions);
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);
    closeBtn.focus();
  }

  // Inisialisasi animasi global: header scroll, dropdown klik, efek klik mengambang, scroll reveal & transisi halaman
  function initGlobalInteractions() {
    const header = document.getElementById("site-header");
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 18);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    // Dropdown menu interaktif (klik + hover)
    document.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
      const trigger = dropdown.querySelector("button, .nav-link");
      if (!trigger) return;
      trigger.addEventListener("click", (e) => {
        if (trigger.tagName === "BUTTON") {
          e.preventDefault();
          const willOpen = !dropdown.classList.contains("is-open");
          dropdown.classList.toggle("is-open", willOpen);
          trigger.setAttribute("aria-expanded", String(willOpen));
        }
      });
    });

    document.addEventListener("click", (e) => {
      document.querySelectorAll(".nav-dropdown.is-open").forEach((dd) => {
        if (!dd.contains(e.target)) {
          dd.classList.remove("is-open");
          dd.querySelector("button")?.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Efek klik mengambang pada tombol & elemen aksesibel
    document.addEventListener("click", (e) => {
      const target = e.target.closest(".btn, .icon-circle-btn, .page-btn, .social-link, .program-card");
      if (!target) return;
      target.classList.remove("is-clicked");
      void target.offsetWidth;
      target.classList.add("is-clicked");
      window.setTimeout(() => target.classList.remove("is-clicked"), 260);
    });

    // Transisi fade-out halus saat berpindah halaman internal (.html)
    document.addEventListener("click", (e) => {
      const link = e.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        link.target === "_blank"
      ) {
        return;
      }
      if (href.includes(".html")) {
        e.preventDefault();
        document.body.classList.add("is-leaving");
        window.setTimeout(() => {
          window.location.href = link.href;
        }, 190);
      }
    });

    window.addEventListener("pageshow", () => {
      document.body.classList.remove("is-leaving");
    });

    // Scroll reveal untuk tulisan & blok konten
    const revealTargets = document.querySelectorAll(
      ".section-header, .detail-block, .info-strip-item, .footer-grid > div"
    );
    if ("IntersectionObserver" in window && revealTargets.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealTargets.forEach((el) => {
        el.classList.add("reveal-on-scroll");
        observer.observe(el);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", initGlobalInteractions);

  window.FGM_DATA = {
    PROGRAMS,
    SHARED_TRAINING_DETAIL,
    sanitizeText,
    safeImagePath,
    isValidEmail,
    isValidPhone,
    createProgramCard,
    showPopupNotification,
  };
})();

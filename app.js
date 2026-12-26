const WHATSAPP_NUMBER = '6285942895812';
const ALL_CATEGORY = 'Semua';
const THEME_STORAGE_KEY = 'kansolab-theme';

const PROJECTS = [
  {
    title: 'Binaqu Academy',
    category: 'Edukasi & Ibadah',
    description:
      "Platform web produksi untuk kursus tahsin & belajar membaca Al-Qur'an online privat 1-on-1 dengan sistem placement test dan jadwal fleksibel — dibangun penuh secara mandiri.",
    highlights: [
      'Website produksi aktif dengan 4.000+ alumni peserta tahsin online.',
      'Alur pendaftaran trial gratis, pilihan paket belajar, dan dashboard terstruktur.',
      'Dikerjakan end-to-end secara mandiri mulai dari UI/UX hingga rilis produksi.',
    ],
    stack: ['Web Production', 'UI/UX', 'Solo Built'],
    liveUrl: 'https://binaqu.com/',
    repoUrl: '',
    caseStudyAnchor: '#featured',
  },
  {
    title: 'Iqro Play',
    category: 'Edukasi & Ibadah',
    description:
      'Aplikasi belajar Iqro & huruf Hijaiyah interaktif untuk anak dengan audio pelafalan native dan latihan membaca bertahap.',
    highlights: [
      'Audio pelafalan native untuk setiap huruf dan suku kata.',
      'Tampilan visual ramah anak dengan latihan membaca bertahap.',
      'Ringan dan langsung bisa dibuka dari browser HP tanpa instalasi.',
    ],
    stack: ['JavaScript', 'Web Audio'],
    liveUrl: 'https://iqro-play.kansolab.dev/',
    repoUrl: 'https://github.com/YuukiYeager/iqro-play',
  },
  {
    title: 'Nahwu Lab',
    category: 'Edukasi & Ibadah',
    description:
      "Modul web Ilmu Nahwu interaktif dengan bedah i'rab per kata yang bisa diklik, bagan kaidah visual, pengaturan harakat, dan latihan soal.",
    highlights: [
      "Bedah i'rab interaktif per kata yang bisa diklik langsung.",
      'Bagan kaidah visual dan kontrol tampilan harakat.',
      'Latihan soal bertahap untuk menguji pemahaman tata bahasa Arab.',
    ],
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://nahwu.kansolab.dev/',
    repoUrl: 'https://github.com/YuukiYeager/nahwu-lab',
  },
  {
    title: 'Manasik Kit',
    category: 'Edukasi & Ibadah',
    description:
      'Kumpulan alat bantu digital dan panduan praktis manasik untuk mendampingi jamaah haji.',
    highlights: [
      'Panduan rangkaian manasik terstruktur dan mudah dibaca di lapangan.',
      'Alat bantu praktis pendukung aktivitas ibadah jamaah.',
      'Antarmuka bersih dengan fokus keterbacaan tinggi di layar seluler.',
    ],
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://manasik-kit.kansolab.dev/',
    repoUrl: 'https://github.com/YuukiYeager/manasik-kit',
  },
  {
    title: 'Poly Type',
    category: 'Produktivitas & Utilitas',
    description:
      'Aplikasi web minimalis untuk melatih kecepatan dan akurasi mengetik lintas bahasa dan tata letak keyboard.',
    highlights: [
      'Mendukung latihan mengetik multibahasa dan ragam layout keyboard.',
      'Pelacakan kecepatan (WPM) dan tingkat akurasi secara real-time.',
      'Desain bebas distraksi untuk fokus penuh pada ritme mengetik.',
    ],
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://poly-type.kansolab.dev/',
    repoUrl: 'https://github.com/YuukiYeager/poly-type',
  },
  {
    title: 'My Tool Hub',
    category: 'Produktivitas & Utilitas',
    description:
      'Hub utilitas serbaguna untuk pengolahan file PDF (gabung, kompres, perbaikan) serta pengunduhan dan konversi media.',
    highlights: [
      'Pengolahan PDF lengkap: gabung, kompres, perbaikan, dan izin dokumen.',
      'Utilitas unduh dan konversi media berbasis FFmpeg.',
      'Backend API cepat dengan FastAPI & Python.',
    ],
    stack: ['JavaScript', 'FastAPI', 'Python', 'FFmpeg'],
    liveUrl: 'https://api.kansolab.dev/#dashboard',
    repoUrl: 'https://github.com/YuukiYeager/my-tool-',
  },
  {
    title: 'Edit Stash',
    category: 'Kreatif & Media',
    description:
      'Hub terpusat untuk mengumpulkan, meninjau, dan mengelola aset editing video dan foto (B-roll, overlay, SFX, LUT, font, tekstur).',
    highlights: [
      'Pengelompokan aset rapi: B-roll, overlay, SFX, LUT, font, dan tekstur.',
      'Pratinjau cepat untuk mempercepat alur kerja editor video & foto.',
      'Struktur katalog bersih agar aset mudah ditemukan kembali.',
    ],
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://edit-stash.kansolab.dev/',
    repoUrl: 'https://github.com/YuukiYeager/edit-stash',
  },
];

const ROADMAP = [
  {
    title: 'Murajaah Drill',
    category: 'Edukasi & Ibadah',
    description:
      "Tes hafalan Al-Qur'an (muraja'ah & tasmi') interaktif dengan sambung ayat acak, kuis mutasyabihat, dan filter per juz atau surah.",
    repoUrl: 'https://github.com/YuukiYeager/murajaah-drill',
  },
  {
    title: 'Voice Lens',
    category: 'Aksesibilitas',
    description:
      'Perangkat web berbasis suara untuk tunanetra: pembaca teks/gambar otomatis (OCR/AI), pengenal objek serta nominal uang, ramah screen reader.',
    repoUrl: 'https://github.com/YuukiYeager/voice-lens',
  },
  {
    title: 'Neuro Kit',
    category: 'Aksesibilitas',
    description:
      'Alat bantu web untuk penyandang autisme: papan komunikasi visual (AAC), jadwal rutinitas bergambar, timer visual, dan regulasi sensorik.',
    repoUrl: 'https://github.com/YuukiYeager/neuro-kit',
  },
  {
    title: 'Key Beat',
    category: 'Kreatif & Media',
    description:
      'Piano digital web ramah HP yang mengubah lagu pilihan menjadi panduan tuts menyala dan notasi ketukan interaktif.',
    repoUrl: 'https://github.com/YuukiYeager/key-beat',
  },
];

const SERVICES = [
  {
    number: '01',
    title: 'Website Lembaga & Landing Page',
    description:
      'Cocok untuk akademi, kursus online, UMKM, atau personal brand — seperti Binaqu Academy.',
    points: [
      'Desain editorial bersih, cepat, & mobile-first',
      'Struktur copy & alur pendaftaran WhatsApp',
      'SEO dasar, Open Graph, & siap rilis produksi',
    ],
    waText: 'Halo Hush (KansoLab), saya tertarik membuat Website Lembaga / Landing Page.',
  },
  {
    number: '02',
    title: 'Aplikasi Web Interaktif & Kustom',
    description:
      'Pengembangan aplikasi belajar, modul interaktif, alat bantu ibadah, atau utilitas bisnis ringan.',
    points: [
      'Arsitektur modular dengan JavaScript / TypeScript',
      'Integrasi API atau backend Python / FastAPI',
      'Fokus kecepatan muat dan kemudahan penggunaan',
    ],
    waText: 'Halo Hush (KansoLab), saya ingin mendiskusikan pembuatan Aplikasi Web Kustom.',
  },
  {
    number: '03',
    title: 'Optimasi UI/UX & Redesign Web',
    description:
      'Merapikan tampilan website lama agar lebih profesional, responsif di HP, dan nyaman dibaca.',
    points: [
      'Audit keterbacaan, kontras, & tata letak mobile',
      'Implementasi Dark/Light mode & sistem desain',
      'Perbaikan performa muat halaman tanpa bloat',
    ],
    waText: 'Halo Hush (KansoLab), saya ingin konsultasi Optimasi UI/UX & Redesign Website.',
  },
];

const FAQS = [
  {
    question: 'Apakah semua aplikasi web di KansoLab bisa digunakan gratis?',
    answer:
      'Ya, seluruh aplikasi utilitas dan belajar di etalase Aplikasi Aktif (Iqro Play, Nahwu Lab, Manasik Kit, Poly Type, My Tool Hub, dan Edit Stash) dapat langsung dibuka lewat browser tanpa biaya.',
  },
  {
    question: 'Apakah website Binaqu Academy benar-benar dibangun sendiri?',
    answer:
      'Betul. Meskipun operasional pengajarannya dijalankan oleh tim Binaqu Academy, seluruh desain antarmuka, arsitektur halaman, hingga pengembangan website binaqu.com dikerjakan penuh secara mandiri.',
  },
  {
    question: 'Bisakah saya mengajukan request aplikasi atau website khusus?',
    answer:
      'Tentu. Kamu bisa memilih opsi "Request Ide Aplikasi" atau "+ Isi Sendiri" di formulir bagian Kontak, lalu tuliskan apa yang kamu butuhkan — pesan akan langsung masuk ke WhatsApp untuk dibahas.',
  },
  {
    question: 'Di mana saya bisa melihat dan membeli produk digital KansoLab?',
    answer:
      'Seluruh template produktivitas, digital planner ibadah & belajar, serta panduan praktis tersedia resmi melalui etalase Toko Mayar di mayar.to/kansolab.',
  },
];

let toastTimer = null;

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function buildWaUrl(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyToClipboard(text, successMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    showToast(successMsg);
  } catch {
    showToast('Gagal menyalin otomatis. Silakan salin manual.');
  }
}

function createProjectCard(project, onOpenDetail) {
  const card = createElement('article', 'project-card');

  const topRow = createElement('div', 'project-card-top');
  const badge = createElement('span', 'project-badge');
  const liveDot = createElement('span', 'live-dot');
  liveDot.setAttribute('aria-hidden', 'true');
  badge.append(liveDot, document.createTextNode(project.category));

  const detailBtn = createElement('button', 'detail-trigger', 'Detail');
  detailBtn.type = 'button';
  detailBtn.setAttribute('aria-label', `Lihat detail ${project.title}`);
  detailBtn.addEventListener('click', () => onOpenDetail(project));
  topRow.append(badge, detailBtn);

  const title = createElement('h3', 'project-title', project.title);
  const desc = createElement('p', 'project-desc', project.description);

  const tagList = createElement('ul', 'tag-list');
  tagList.setAttribute('aria-label', `Teknologi ${project.title}`);
  for (const tech of project.stack) {
    tagList.appendChild(createElement('li', 'tag-item', tech));
  }

  const actions = createElement('div', 'project-actions');

  const liveLink = createElement(
    'a',
    'btn btn-primary btn-sm',
    project.repoUrl ? 'Buka App \u2197' : 'Buka Web \u2197'
  );
  liveLink.href = project.liveUrl;
  liveLink.target = '_blank';
  liveLink.rel = 'noopener noreferrer';

  let secondaryAction;
  if (project.repoUrl) {
    secondaryAction = createElement('a', 'btn btn-ghost btn-sm', 'GitHub');
    secondaryAction.href = project.repoUrl;
    secondaryAction.target = '_blank';
    secondaryAction.rel = 'noopener noreferrer';
  } else {
    secondaryAction = createElement('a', 'btn btn-ghost btn-sm', 'Studi Kasus');
    secondaryAction.href = project.caseStudyAnchor || '#featured';
  }

  actions.append(liveLink, secondaryAction);
  card.append(topRow, title, desc, tagList, actions);
  return card;
}

function initProjectsSection(onOpenDetail) {
  const grid = document.getElementById('projects-grid');
  const filterBar = document.getElementById('filter-bar');
  const searchInput = document.getElementById('project-search');
  const emptyState = document.getElementById('projects-empty');
  if (!grid || !filterBar) return;

  const categories = [ALL_CATEGORY, ...new Set(PROJECTS.map((project) => project.category))];
  let activeCategory = ALL_CATEGORY;
  let searchQuery = '';

  const render = () => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = PROJECTS.filter((project) => {
      const matchCategory = activeCategory === ALL_CATEGORY || project.category === activeCategory;
      if (!matchCategory) return false;
      if (!q) return true;
      const haystack =
        `${project.title} ${project.category} ${project.description} ${project.stack.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });

    const fragment = document.createDocumentFragment();
    for (const project of filtered) {
      fragment.appendChild(createProjectCard(project, onOpenDetail));
    }
    grid.replaceChildren(fragment);
    if (emptyState) emptyState.hidden = filtered.length > 0;
  };

  const buttons = categories.map((category) => {
    const count =
      category === ALL_CATEGORY
        ? PROJECTS.length
        : PROJECTS.filter((project) => project.category === category).length;

    const btn = createElement('button', 'filter-btn', `${category} (${count})`);
    btn.type = 'button';
    btn.dataset.category = category;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(category === activeCategory));
    if (category === activeCategory) btn.classList.add('is-active');

    btn.addEventListener('click', () => {
      if (category === activeCategory) return;
      activeCategory = category;

      for (const item of buttons) {
        const isMatch = item.dataset.category === activeCategory;
        item.classList.toggle('is-active', isMatch);
        item.setAttribute('aria-selected', String(isMatch));
      }

      render();
    });

    return btn;
  });

  filterBar.replaceChildren(...buttons);

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      searchQuery = event.target.value;
      render();
    });

    document.addEventListener('keydown', (event) => {
      const tag = document.activeElement ? document.activeElement.tagName : '';
      if (event.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        event.preventDefault();
        searchInput.focus();
      }
    });
  }

  render();
}

function initRoadmap() {
  const grid = document.getElementById('roadmap-grid');
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  for (const item of ROADMAP) {
    const card = createElement('article', 'roadmap-card reveal');

    const head = createElement('div', 'roadmap-head');
    const status = createElement('span', 'roadmap-status');
    const dot = createElement('span', 'dot-wip');
    dot.setAttribute('aria-hidden', 'true');
    status.append(dot, document.createTextNode('In Progress'));

    head.append(createElement('span', 'project-badge', item.category), status);

    const title = createElement('h3', 'roadmap-title', item.title);
    const desc = createElement('p', 'roadmap-desc', item.description);

    const link = createElement('a', 'roadmap-link', 'Lihat Repo GitHub \u2197');
    link.href = item.repoUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    card.append(head, title, desc, link);
    fragment.appendChild(card);
  }
  grid.replaceChildren(fragment);
}

function initServices() {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  for (const service of SERVICES) {
    const card = createElement('article', 'service-card reveal');
    const num = createElement('span', 'service-num', service.number);
    const title = createElement('h3', 'service-title', service.title);
    const desc = createElement('p', 'service-desc', service.description);

    const list = createElement('ul', 'service-points');
    for (const point of service.points) {
      list.appendChild(createElement('li', '', point));
    }

    const cta = createElement('a', 'btn btn-secondary btn-sm btn-full', 'Konsultasi via WhatsApp');
    cta.href = buildWaUrl(service.waText);
    cta.target = '_blank';
    cta.rel = 'noopener noreferrer';

    card.append(num, title, desc, list, cta);
    fragment.appendChild(card);
  }
  grid.replaceChildren(fragment);
}

function initFaq() {
  const container = document.getElementById('faq-list');
  if (!container) return;

  const fragment = document.createDocumentFragment();
  FAQS.forEach((item, index) => {
    const details = createElement('details', 'faq-item');
    if (index === 0) details.open = true;

    const summary = createElement('summary', '', item.question);
    const answer = createElement('p', 'faq-answer', item.answer);
    details.append(summary, answer);
    fragment.appendChild(details);
  });
  container.replaceChildren(fragment);
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const categoryEl = document.getElementById('modal-category');
  const titleEl = document.getElementById('modal-title');
  const descEl = document.getElementById('modal-desc');
  const highlightsEl = document.getElementById('modal-highlights');
  const tagsEl = document.getElementById('modal-tags');
  const liveEl = document.getElementById('modal-live');
  const repoEl = document.getElementById('modal-repo');
  const copyBtn = document.getElementById('modal-copy');

  if (!modal) return () => {};

  let currentProject = null;

  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  const open = (project) => {
    currentProject = project;
    categoryEl.textContent = project.category;
    titleEl.textContent = project.title;
    descEl.textContent = project.description;

    highlightsEl.replaceChildren(
      ...project.highlights.map((point) => createElement('li', '', point))
    );
    tagsEl.replaceChildren(...project.stack.map((tech) => createElement('li', 'tag-item', tech)));

    liveEl.href = project.liveUrl;
    if (project.repoUrl) {
      repoEl.href = project.repoUrl;
      repoEl.hidden = false;
    } else {
      repoEl.hidden = true;
    }

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  };

  if (closeBtn) closeBtn.addEventListener('click', close);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) close();
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      if (currentProject) {
        copyToClipboard(currentProject.liveUrl, `Link ${currentProject.title} disalin`);
      }
    });
  }

  return open;
}

function initContactActions() {
  const copyWaBtn = document.getElementById('copy-wa-btn');
  if (copyWaBtn) {
    copyWaBtn.addEventListener('click', () => {
      const value = copyWaBtn.dataset.copy || '085942895812';
      copyToClipboard(value, 'Nomor WhatsApp 085942895812 disalin');
    });
  }

  const chipsContainer = document.getElementById('topic-chips');
  const customGroup = document.getElementById('custom-topic-group');
  const customInput = document.getElementById('wa-custom-topic');
  let selectedTopic = 'Pembuatan Website / Landing Page';

  if (chipsContainer) {
    const chips = Array.from(chipsContainer.querySelectorAll('.topic-chip'));
    for (const chip of chips) {
      chip.addEventListener('click', () => {
        selectedTopic = chip.dataset.topic;
        for (const item of chips) {
          const active = item === chip;
          item.classList.toggle('is-selected', active);
          item.setAttribute('aria-pressed', String(active));
        }

        const isCustom = selectedTopic === 'custom';
        if (customGroup) customGroup.hidden = !isCustom;
        if (customInput) {
          customInput.required = isCustom;
          if (isCustom) customInput.focus();
        }
      });
    }
  }

  const waForm = document.getElementById('wa-form');
  if (waForm) {
    waForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('wa-name').value.trim();
      const message = document.getElementById('wa-message').value.trim();
      const customTopic = customInput ? customInput.value.trim() : '';
      const finalTopic = selectedTopic === 'custom' ? customTopic || 'Request Khusus' : selectedTopic;

      if (!name || !message) return;

      const composed = `Halo Hush (KansoLab),\nNama: ${name}\nKebutuhan: ${finalTopic}\nPesan: ${message}`;
      window.open(buildWaUrl(composed), '_blank', 'noopener,noreferrer');
      showToast('Membuka WhatsApp...');
    });
  }
}

function initMobileMenu() {
  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  };

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('is-open', !expanded);
  });

  for (const link of nav.querySelectorAll('a')) {
    link.addEventListener('click', closeMenu);
  }
}

function initThemeToggle() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const root = document.documentElement;
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const applyTheme = (theme) => {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    const label = theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap';
    toggle.setAttribute('aria-label', label);
    toggle.setAttribute('title', label);
  };

  const getCurrentTheme = () => (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  applyTheme(getCurrentTheme());

  toggle.addEventListener('click', () => {
    const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    applyTheme(nextTheme);
  });

  mediaQuery.addEventListener('change', (event) => {
    if (!localStorage.getItem(THEME_STORAGE_KEY)) {
      applyTheme(event.matches ? 'dark' : 'light');
    }
  });
}

function initScrollEnhancements() {
  const progress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = Array.from(document.querySelectorAll('.site-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    const scrollTop = window.scrollY;
    const viewportHeight = window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    const maxScroll = docHeight - viewportHeight;
    if (progress && maxScroll > 0) {
      progress.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollTop > 420);
    }

    let currentId = '';
    if (sections.length > 0 && scrollTop + viewportHeight >= docHeight - 60) {
      currentId = `#${sections[sections.length - 1].id}`;
    } else {
      for (const section of sections) {
        if (scrollTop >= section.offsetTop - 160) {
          currentId = `#${section.id}`;
        }
      }
    }
    for (const link of navLinks) {
      link.classList.toggle('is-active', link.getAttribute('href') === currentId);
    }
  };

  for (const link of navLinks) {
    link.addEventListener('click', () => {
      for (const item of navLinks) {
        item.classList.toggle('is-active', item === link);
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 }
    );
    for (const el of revealTargets) observer.observe(el);
  } else {
    for (const el of revealTargets) el.classList.add('is-visible');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const countEl = document.getElementById('project-count');
  const roadmapCountEl = document.getElementById('roadmap-count');
  if (countEl) countEl.textContent = String(PROJECTS.length);
  if (roadmapCountEl) roadmapCountEl.textContent = String(ROADMAP.length);

  const openModal = initProjectModal();
  initProjectsSection(openModal);
  initRoadmap();
  initServices();
  initFaq();
  initContactActions();
  initMobileMenu();
  initThemeToggle();
  initScrollEnhancements();
});

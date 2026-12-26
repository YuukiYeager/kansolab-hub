const PROJECTS = [
  {
    title: 'Iqro Play',
    category: 'Edukasi & Ibadah',
    description:
      'Aplikasi belajar Iqro & huruf Hijaiyah interaktif untuk anak dengan audio pelafalan native dan latihan membaca bertahap.',
    stack: ['JavaScript', 'Web Audio'],
    liveUrl: 'https://iqro-play.vercel.app',
    repoUrl: 'https://github.com/YuukiYeager/iqro-play',
  },
  {
    title: 'Nahwu Lab',
    category: 'Edukasi & Ibadah',
    description:
      "Modul web Ilmu Nahwu interaktif dengan bedah i'rab per kata yang bisa diklik, bagan kaidah visual, pengaturan harakat, dan latihan soal.",
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://nahwu-lab.vercel.app',
    repoUrl: 'https://github.com/YuukiYeager/nahwu-lab',
  },
  {
    title: 'Manasik Kit',
    category: 'Edukasi & Ibadah',
    description:
      'Kumpulan alat bantu digital dan panduan praktis manasik untuk mendampingi jamaah haji.',
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://manasik-kit.vercel.app',
    repoUrl: 'https://github.com/YuukiYeager/manasik-kit',
  },
  {
    title: 'Poly Type',
    category: 'Produktivitas & Utilitas',
    description:
      'Aplikasi web minimalis untuk melatih kecepatan dan akurasi mengetik lintas bahasa dan tata letak keyboard.',
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://poly-type-delta.vercel.app',
    repoUrl: 'https://github.com/YuukiYeager/poly-type',
  },
  {
    title: 'My Tool Hub',
    category: 'Produktivitas & Utilitas',
    description:
      'Hub utilitas serbaguna untuk pengolahan file PDF (gabung, kompres, perbaikan) serta pengunduhan dan konversi media.',
    stack: ['JavaScript', 'FastAPI', 'Python', 'FFmpeg'],
    liveUrl: 'https://my-tool-pink.vercel.app',
    repoUrl: 'https://github.com/YuukiYeager/my-tool-',
  },
  {
    title: 'Edit Stash',
    category: 'Kreatif & Media',
    description:
      'Hub terpusat untuk mengumpulkan, meninjau, dan mengelola aset editing video dan foto (B-roll, overlay, SFX, LUT, font, tekstur).',
    stack: ['TypeScript', 'Web App'],
    liveUrl: 'https://edit-stash.vercel.app',
    repoUrl: 'https://github.com/YuukiYeager/edit-stash',
  },
];

const ALL_CATEGORY = 'Semua';

function createElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}

function createProjectCard(project) {
  const card = createElement('article', 'project-card');

  const badge = createElement('span', 'project-badge', project.category);
  const title = createElement('h3', 'project-title', project.title);
  const desc = createElement('p', 'project-desc', project.description);

  const tagList = createElement('ul', 'tag-list');
  tagList.setAttribute('aria-label', `Teknologi ${project.title}`);
  for (const tech of project.stack) {
    tagList.appendChild(createElement('li', 'tag-item', tech));
  }

  const actions = createElement('div', 'project-actions');

  const liveLink = createElement('a', 'btn btn-primary btn-sm', 'Buka App');
  liveLink.href = project.liveUrl;
  liveLink.target = '_blank';
  liveLink.rel = 'noopener noreferrer';

  const repoLink = createElement('a', 'btn btn-ghost btn-sm', 'GitHub');
  repoLink.href = project.repoUrl;
  repoLink.target = '_blank';
  repoLink.rel = 'noopener noreferrer';

  actions.append(liveLink, repoLink);
  card.append(badge, title, desc, tagList, actions);
  return card;
}

function renderProjects(grid, category) {
  const filtered =
    category === ALL_CATEGORY
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === category);

  const fragment = document.createDocumentFragment();
  for (const project of filtered) {
    fragment.appendChild(createProjectCard(project));
  }
  grid.replaceChildren(fragment);
}

function initFilters(filterBar, grid) {
  const categories = [ALL_CATEGORY, ...new Set(PROJECTS.map((project) => project.category))];
  let activeCategory = ALL_CATEGORY;

  const buttons = categories.map((category) => {
    const btn = createElement('button', 'filter-btn', category);
    btn.type = 'button';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', String(category === activeCategory));
    if (category === activeCategory) btn.classList.add('is-active');

    btn.addEventListener('click', () => {
      if (category === activeCategory) return;
      activeCategory = category;

      for (const item of buttons) {
        const isMatch = item.textContent === activeCategory;
        item.classList.toggle('is-active', isMatch);
        item.setAttribute('aria-selected', String(isMatch));
      }

      renderProjects(grid, activeCategory);
    });

    return btn;
  });

  filterBar.replaceChildren(...buttons);
  renderProjects(grid, activeCategory);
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

const THEME_STORAGE_KEY = 'kansolab-theme';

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

document.addEventListener('DOMContentLoaded', () => {
  const countEl = document.getElementById('project-count');
  const grid = document.getElementById('projects-grid');
  const filterBar = document.getElementById('filter-bar');

  if (countEl) countEl.textContent = String(PROJECTS.length);
  if (grid && filterBar) initFilters(filterBar, grid);
  initMobileMenu();
  initThemeToggle();
});

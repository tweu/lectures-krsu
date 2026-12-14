const TG_GROUP_URL = 'https://t.me/+1MELxgEPJOUxNDAy';
const TG_GROUP_NAME = 'Telegram «База данных и РКП»';
const TG_INTERNAL_CHAT = '3467313279';
const ARCHIVE_SOURCE = 'Архив лекций КРСУ';

const SUBJECT_GROUPS = [
  {
    subject: 'БД и SQL',
    topics: [
      { topic: 'Лекции БД', label: 'Лекции' },
      { topic: 'Условия лаб', label: 'Условия лабораторных' },
      { topic: '1 лаба', label: '1 лаба' },
      { topic: '2 лаба', label: '2 лаба' },
      { topic: '3 лаба', label: '3 лаба' },
      { topic: '4 лаба', label: '4 лаба' },
      { topic: '5 лаба', label: '5 лаба' },
      { topic: '6 лаба', label: '6 лаба' },
      { topic: '7 лаба', label: '7 лаба' },
      { topic: '8 лаба', label: '8 лаба' },
      { topic: '9 лаба', label: '9 лаба' },
      { topic: '10 лаба', label: '10 лаба' },
      { topic: '11 лаба', label: '11 лаба' },
      { topic: '12 лаба', label: '12 лаба' },
      { topic: '13 лаба', label: '13 лаба' },
      { topic: 'Курсоры', label: 'Курсоры' },
      { topic: 'SQL-Инъекции', label: 'SQL-инъекции' },
      { topic: 'Современные типы БД', label: 'Современные типы БД' },
      { topic: 'General', label: 'Общее (БД)' },
    ],
  },
  {
    subject: 'РКП',
    topics: [
      { topic: 'Лекции по РКП', label: 'Лекции по РКП' },
      { topic: 'Теория по экзамену РКП', label: 'Теория к экзамену РКП' },
      { topic: '1 и 3 лаба РКП', label: '1 и 3 лаба РКП' },
      { topic: '2 лаба РКП', label: '2 лаба РКП' },
      { topic: 'General', label: 'Общее (РКП)' },
    ],
  },
  {
    subject: 'ООП и C#',
    topics: [
      { topic: 'Теория ООП', label: 'Теория ООП и C#' },
      { topic: 'Теория по экзамену РКП', label: 'Учебник C# (Троелсен)' },
    ],
  },
  {
    subject: 'Английский',
    topics: [
      { topic: 'Компьютерный английский', label: 'Компьютерный английский' },
    ],
  },
  {
    subject: 'Архитектура программных систем',
    topics: [{ topic: 'Лекции', label: 'Лекции' }],
  },
  {
    subject: 'Технология разработки ПО',
    topics: [
      { topic: 'Структурный анализ', label: 'Структурный анализ' },
      { topic: 'UML-моделирование', label: 'UML-моделирование' },
      { topic: 'Архитектура и метрология ПО', label: 'Архитектура и метрология ПО' },
    ],
  },
  {
    subject: 'Программирование на C/C++',
    topics: [
      { topic: 'Лекции по основам программирования', label: 'Лекции по основам программирования' },
      { topic: 'Лекции по структурному программированию', label: 'Лекции по структурному программированию' },
      { topic: 'Основы C/C++', label: 'Основы C/C++' },
      { topic: 'Массивы', label: 'Массивы' },
      { topic: 'Указатели', label: 'Указатели' },
      { topic: 'Функции', label: 'Функции' },
      { topic: 'Строки и char', label: 'Строки и char' },
      { topic: 'Структуры, перечисления, объединения', label: 'Структуры, перечисления, объединения' },
      { topic: 'Файлы', label: 'Файлы' },
      { topic: 'Классы и ООП в C++', label: 'Классы и ООП в C++' },
    ],
  },
  {
    subject: 'Python',
    topics: [{ topic: 'Основы Python', label: 'Основы Python' }],
  },
  {
    subject: 'MATLAB',
    topics: [{ topic: 'Лекции по MATLAB', label: 'Лекции по MATLAB' }],
  },
  {
    subject: 'Архитектура компьютера',
    topics: [{ topic: 'Лекции', label: 'Лекции' }],
  },
  {
    subject: 'Вычислительная техника и сети',
    topics: [
      { topic: 'Лекции по сетям', label: 'Лекции по сетям' },
      { topic: 'Устройство компьютера', label: 'Устройство компьютера' },
      { topic: 'IP-адреса и сетевые утилиты', label: 'IP-адреса и сетевые утилиты' },
    ],
  },
  {
    subject: 'Информационная безопасность',
    topics: [{ topic: 'Лекции', label: 'Лекции' }],
  },
  {
    subject: 'Информатика',
    topics: [
      { topic: 'Системы счисления', label: 'Системы счисления' },
      { topic: 'Основы логики', label: 'Основы логики' },
      { topic: 'Windows и файловые менеджеры', label: 'Windows и файловые менеджеры' },
      { topic: 'MS Office', label: 'MS Office' },
    ],
  },
  {
    subject: 'Теоретическая информатика',
    topics: [{ topic: 'Лекции', label: 'Лекции' }],
  },
  {
    subject: 'Цифровой практикум',
    topics: [
      { topic: 'Аппаратная часть и ПО', label: 'Аппаратная часть и ПО' },
      { topic: 'Word', label: 'Word' },
      { topic: 'Excel', label: 'Excel' },
      { topic: 'Ментальные карты и поиск информации', label: 'Ментальные карты и поиск информации' },
    ],
  },
  {
    subject: 'Математическая логика',
    topics: [{ topic: 'Теория', label: 'Теория' }],
  },
  {
    subject: 'Теория принятия решений',
    topics: [{ topic: 'Методичка', label: 'Методичка по практическим работам' }],
  },
  {
    subject: 'Организационное',
    topics: [
      { topic: 'General', label: 'Практика, курсовые и сессия' },
    ],
  },
];

const TOPIC_RANK = new Map();
{
  let rank = 1;
  for (const g of SUBJECT_GROUPS) {
    for (const t of g.topics) {
      TOPIC_RANK.set(`${g.subject}||${t.topic}`, rank++);
    }
  }
}

const TOOLS = [
  {
    formats: '.sql',
    name: 'SQL Server 2022 Developer и SSMS',
    purpose: 'Выполнение скриптов, курсоров, триггеров и процедур по БД и SQL',
    url: 'https://learn.microsoft.com/ru-ru/sql/ssms/download-sql-server-management-studio-ssms',
    source: 'Microsoft Learn',
  },
  {
    formats: '.mdb',
    name: 'Microsoft Access или Access Database Engine',
    purpose: 'Работа с учебными базами storage.mdb из 4 лабораторной работы',
    url: 'https://www.microsoft.com/en-us/download/details.aspx?id=54920',
    source: 'Microsoft Download',
  },
  {
    formats: '.rar, .sln, .cs',
    name: 'Visual Studio 2022 Community (.NET 4.8)',
    purpose: 'Сборка и запуск проектов CookBookMVP, CookBookWPF и MusicPlayerApp',
    url: 'https://visualstudio.microsoft.com/ru/vs/community/',
    source: 'Visual Studio',
  },
  {
    formats: '.ppt, .pptx, .doc, .docx, .xlsx',
    name: 'LibreOffice или Microsoft Office',
    purpose: 'Редактирование презентаций и отчётов по лабораторным работам',
    url: 'https://www.libreoffice.org/download/download-libreoffice/',
    source: 'LibreOffice',
  },
  {
    formats: '.sql, .txt',
    name: 'Visual Studio Code',
    purpose: 'Редактирование SQL-скриптов и текстовых заметок',
    url: 'https://code.visualstudio.com/',
    source: 'Visual Studio Code',
  },
  {
    formats: '.rar, .zip',
    name: '7-Zip',
    purpose: 'Распаковка архивов с проектами и заданиями',
    url: 'https://www.7-zip.org/',
    source: '7-Zip',
  },
];

const FILES_PAGE_SIZE = 50;
const PHOTOS_PAGE_SIZE = 30;

const state = {
  items: [],
  report: null,
  previewsIndex: {},
  conspects: [],
  photoOcr: {},
  view: 'all',
  subject: 'all',
  topic: 'all',
  cat: 'all',
  sort: 'order',
  q: '',
  filesLimit: FILES_PAGE_SIZE,
  photosLimit: PHOTOS_PAGE_SIZE,
  viewerMode: null,
  viewerPhotos: [],
  viewerPhotoIndex: -1,
  photoZoomed: false,
  slidePreview: null,
  slideIndex: 0,
  showAllSlides: false,
  collapsedSubjects: new Set(),
};

const els = {
  sidebar: document.getElementById('sidebar'),
  sidebarClose: document.getElementById('sidebar-close'),
  sidebarBackdrop: document.getElementById('sidebar-backdrop'),
  mobileMenuBtn: document.getElementById('mobile-menu-btn'),
  sidebarTotal: document.getElementById('sidebar-total'),
  navCountAll: document.getElementById('nav-count-all'),
  navCountConspects: document.getElementById('nav-count-conspects'),
  navCountPrograms: document.getElementById('nav-count-programs'),
  navCountDupes: document.getElementById('nav-count-dupes'),
  navQuick: document.getElementById('nav-quick'),
  navSubjects: document.getElementById('nav-subjects'),
  searchForm: document.getElementById('search-form'),
  searchInput: document.getElementById('search-input'),
  themeSelect: document.getElementById('theme-select'),
  viewTitle: document.getElementById('view-title'),
  viewSubtitle: document.getElementById('view-subtitle'),
  contentControls: document.getElementById('content-controls'),
  sortSelect: document.getElementById('sort-select'),
  resetBtn: document.getElementById('reset-filters-btn'),
  catPills: document.getElementById('cat-pills'),
  loadingBox: document.getElementById('state-loading'),
  errorBox: document.getElementById('state-error'),
  retryBtn: document.getElementById('retry-btn'),
  emptyBox: document.getElementById('state-empty'),
  emptyReason: document.getElementById('empty-reason'),
  emptyResetBtn: document.getElementById('empty-reset-btn'),
  viewBrowse: document.getElementById('view-browse'),
  conspectsSection: document.getElementById('conspects-section'),
  conspectsCount: document.getElementById('conspects-count'),
  conspectsList: document.getElementById('conspects-list'),
  filesSection: document.getElementById('files-section'),
  filesCount: document.getElementById('files-count'),
  itemList: document.getElementById('item-list'),
  filesPager: document.getElementById('files-pager'),
  filesPagerInfo: document.getElementById('files-pager-info'),
  filesMoreBtn: document.getElementById('files-more-btn'),
  notesSection: document.getElementById('notes-section'),
  notesCount: document.getElementById('notes-count'),
  notesList: document.getElementById('notes-list'),
  photosSection: document.getElementById('photos-section'),
  photosCount: document.getElementById('photos-count'),
  photoGroups: document.getElementById('photo-groups'),
  photosPager: document.getElementById('photos-pager'),
  photosPagerInfo: document.getElementById('photos-pager-info'),
  photosMoreBtn: document.getElementById('photos-more-btn'),
  viewConspects: document.getElementById('view-conspects'),
  allConspectsCount: document.getElementById('all-conspects-count'),
  conspectsLead: document.getElementById('conspects-lead'),
  conspectsGroups: document.getElementById('conspects-groups'),
  viewPrograms: document.getElementById('view-programs'),
  progCardsCount: document.getElementById('prog-cards-count'),
  programCards: document.getElementById('program-cards'),
  toolsBody: document.getElementById('tools-body'),
  viewDuplicates: document.getElementById('view-duplicates'),
  dupesSummaryText: document.getElementById('dupes-summary-text'),
  versionsBody: document.getElementById('versions-body'),
  dupesTableCount: document.getElementById('dupes-table-count'),
  dupesBody: document.getElementById('dupes-body'),
  dialog: document.getElementById('viewer-dialog'),
  dialogBadge: document.getElementById('dialog-badge'),
  dialogTitle: document.getElementById('dialog-title'),
  dialogZoom: document.getElementById('dialog-zoom'),
  dialogSourceLink: document.getElementById('dialog-source-link'),
  dialogOpenTab: document.getElementById('dialog-open-tab'),
  dialogDownload: document.getElementById('dialog-download'),
  dialogClose: document.getElementById('dialog-close'),
  dialogBody: document.getElementById('dialog-body'),
  dialogMeta: document.getElementById('dialog-meta'),
  dialogNav: document.getElementById('dialog-nav'),
  dialogToggleMode: document.getElementById('dialog-toggle-mode'),
  dialogPrev: document.getElementById('dialog-prev'),
  dialogCounter: document.getElementById('dialog-counter'),
  dialogNext: document.getElementById('dialog-next'),
};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function formatSize(bytes) {
  if (!bytes) return '';
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)}\u00a0МБ`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)}\u00a0КБ`;
  return `${bytes}\u00a0Б`;
}

function fileUrl(item, download = false) {
  if (item.externalUrl) return item.externalUrl;
  if (!item.file) return '#';
  const base = `/files/${encodeURIComponent(item.file.savedAs)}`;
  if (!download) return base;
  return `${base}?download=1&name=${encodeURIComponent(item.file.name)}`;
}

function telegramMsgUrl(msgId) {
  if (!msgId) return TG_GROUP_URL;
  return `https://t.me/c/${TG_INTERNAL_CHAT}/${msgId}`;
}

function extractDomain(url) {
  try {
    return new URL(url).hostname;
  } catch {
    return '';
  }
}

function getFileExt(item) {
  if (!item.file) return '';
  const m = item.file.name.toLowerCase().match(/\.([a-z0-9]+)$/);
  return m ? m[1] : '';
}

function getBadgeLabel(item) {
  if (item.category === 'link') return 'ССЫЛКА';
  if (item.category === 'note') return 'ЗАМЕТКА';
  if (item.isGif) return 'GIF';
  const ext = getFileExt(item);
  return ext ? ext.toUpperCase() : 'ФАЙЛ';
}

function getDisplayTitle(item) {
  if (item.file?.name) return item.file.name;
  if (item.category === 'link') return item.text || item.links?.[0] || 'Внешняя ссылка';
  const line = (item.text || '').split('\n')[0].trim();
  return line.length > 90 ? `${line.slice(0, 87)}...` : (line || 'Заметка');
}

function hasInlineViewer(item) {
  if (item.category === 'note') return true;
  if (!item.file) return false;
  const ext = getFileExt(item);
  if (['pdf', 'sql', 'txt', 'jpg', 'jpeg', 'png', 'mp4', 'm4a', 'mdb'].includes(ext)) return true;
  return Boolean(state.previewsIndex[String(item.id)]);
}

function getTopicLabel(subject, topic) {
  const group = SUBJECT_GROUPS.find((g) => g.subject === subject);
  const found = group?.topics.find((t) => t.topic === topic);
  return found ? found.label : topic;
}

function getTopicRank(item) {
  const t = (item.topics && item.topics[0]) || 'General';
  return TOPIC_RANK.get(`${item.subject}||${t}`) || 999;
}

function buildSourceLine(item) {
  const topicRaw = (item.topics && item.topics[0]) || 'General';
  const topicLabel = getTopicLabel(item.subject, topicRaw);
  const wrap = el('div', 'item-source');

  const sourceText = el('span', '', `Источник: ${item.source || TG_GROUP_NAME}, тема «${topicLabel}»`);
  wrap.appendChild(sourceText);

  if (item.sender) {
    wrap.appendChild(el('span', '', `автор: ${item.sender}`));
  }

  if (item.date) {
    wrap.appendChild(el('span', 'code', item.date));
  }

  if (item.msgId) {
    const a = el('a', 'source-link code', `#msg${item.msgId}`);
    a.href = telegramMsgUrl(item.msgId);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.title = 'Открыть исходное сообщение в Telegram';
    wrap.appendChild(a);
  } else if (item.category === 'link' && item.links?.[0]) {
    const host = extractDomain(item.links[0]);
    if (host) wrap.appendChild(el('span', 'code', host));
  }

  return wrap;
}

function subjectSource() {
  return state.items.find((i) => i.subject === state.subject)?.source || TG_GROUP_NAME;
}

function formatSourceSummary(item) {
  const tName = (item.topics && item.topics[0]) || 'General';
  const parts = [`Источник: ${item.source || TG_GROUP_NAME}`, `${item.subject}: ${getTopicLabel(item.subject, tName)}`];
  if (item.sender) parts.push(`автор: ${item.sender}`);
  if (item.date) parts.push(item.date);
  if (item.file?.size) parts.push(formatSize(item.file.size));
  return parts.join(' | ');
}

function readUrlState() {
  const p = new URLSearchParams(window.location.search);
  const view = p.get('view');
  state.view = ['all', 'conspects', 'programs', 'duplicates'].includes(view) ? view : 'all';
  state.subject = p.get('subject') || 'all';
  state.topic = p.get('topic') || 'all';
  const cat = p.get('cat');
  state.cat = ['all', 'conspects', 'lecture', 'lab', 'program', 'photo', 'notes'].includes(cat) ? cat : 'all';
  const sort = p.get('sort');
  state.sort = ['order', 'newest', 'name', 'size'].includes(sort) ? sort : 'order';
  state.q = p.get('q') || '';
}

function writeUrlState() {
  const p = new URLSearchParams();
  if (state.view !== 'all') p.set('view', state.view);
  if (state.subject !== 'all') p.set('subject', state.subject);
  if (state.topic !== 'all') p.set('topic', state.topic);
  if (state.cat !== 'all') p.set('cat', state.cat);
  if (state.sort !== 'order') p.set('sort', state.sort);
  if (state.q.trim()) p.set('q', state.q.trim());
  const qs = p.toString();
  history.replaceState(null, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
}

const VALID_THEMES = ['light', 'sepia', 'dark', 'dim'];
const THEME_STORAGE_KEY = 'study-hub-theme';
const COLLAPSED_STORAGE_KEY = 'study-hub-collapsed-subjects';

function loadCollapsedSubjects() {
  try {
    const raw = localStorage.getItem(COLLAPSED_STORAGE_KEY);
    if (raw !== null) {
      const arr = JSON.parse(raw);
      return new Set(Array.isArray(arr) ? arr : []);
    }
  } catch {
    // ignore storage errors
  }
  return new Set(['БД и SQL']);
}

function saveCollapsedSubjects() {
  try {
    localStorage.setItem(COLLAPSED_STORAGE_KEY, JSON.stringify([...state.collapsedSubjects]));
  } catch {
    // ignore storage errors
  }
}

function applyTheme(rawTheme) {
  const theme = VALID_THEMES.includes(rawTheme) ? rawTheme : 'light';
  document.documentElement.dataset.theme = theme;
  if (els.themeSelect) els.themeSelect.value = theme;
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // ignore storage errors in private browsing
  }
}

function initTheme() {
  let saved = 'light';
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (VALID_THEMES.includes(raw)) saved = raw;
  } catch {
    saved = 'light';
  }
  applyTheme(saved);
}

function closeSidebar() {
  els.sidebar.classList.remove('is-open');
  els.sidebarBackdrop.hidden = true;
  document.body.classList.remove('sidebar-open');
  els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

function openSidebar() {
  els.sidebar.scrollTop = 0;
  els.sidebar.classList.add('is-open');
  els.sidebarBackdrop.hidden = false;
  document.body.classList.add('sidebar-open');
  els.mobileMenuBtn.setAttribute('aria-expanded', 'true');
}

function buildSidebar() {
  els.sidebarTotal.textContent = String(state.items.length);
  els.navCountAll.textContent = String(state.items.length);
  els.navCountConspects.textContent = String(state.conspects.length);
  els.navCountPrograms.textContent = String(state.items.filter((i) => i.category === 'program').length);
  els.navCountDupes.textContent = String(state.report?.summary?.exactBinaryCopiesRemoved || 0);

  state.collapsedSubjects = loadCollapsedSubjects();
  if (state.subject !== 'all' && state.topic !== 'all') {
    state.collapsedSubjects.delete(state.subject);
  }

  const frag = document.createDocumentFragment();
  for (const group of SUBJECT_GROUPS) {
    const subItems = state.items.filter((it) => it.subject === group.subject);
    if (!subItems.length) continue;

    const sec = el('div', 'nav-group');
    const isCollapsible = group.topics.length > 1;
    const isCollapsed = isCollapsible && state.collapsedSubjects.has(group.subject);
    if (isCollapsed) sec.classList.add('is-collapsed');

    const headRow = el('div', 'nav-group__head');
    if (isCollapsible) {
      const toggleBtn = el('button', 'nav-group__toggle', isCollapsed ? '▸' : '▾');
      toggleBtn.type = 'button';
      toggleBtn.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
      toggleBtn.setAttribute('aria-label', `${isCollapsed ? 'Развернуть' : 'Свернуть'} ${group.subject}`);
      toggleBtn.title = isCollapsed ? 'Развернуть темы' : 'Свернуть темы';
      toggleBtn.addEventListener('click', () => {
        const nextCollapsed = !sec.classList.contains('is-collapsed');
        sec.classList.toggle('is-collapsed', nextCollapsed);
        if (nextCollapsed) {
          state.collapsedSubjects.add(group.subject);
        } else {
          state.collapsedSubjects.delete(group.subject);
        }
        toggleBtn.textContent = nextCollapsed ? '▸' : '▾';
        toggleBtn.setAttribute('aria-expanded', nextCollapsed ? 'false' : 'true');
        toggleBtn.setAttribute('aria-label', `${nextCollapsed ? 'Развернуть' : 'Свернуть'} ${group.subject}`);
        toggleBtn.title = nextCollapsed ? 'Развернуть темы' : 'Свернуть темы';
        saveCollapsedSubjects();
      });
      headRow.appendChild(toggleBtn);
    }

    const headBtn = el('button', 'nav-group__title');
    headBtn.type = 'button';
    headBtn.dataset.subject = group.subject;
    headBtn.dataset.topic = 'all';
    headBtn.appendChild(el('span', '', group.subject));
    headBtn.appendChild(el('span', 'nav-item__count code', String(subItems.length)));
    headBtn.addEventListener('click', () => {
      state.view = 'all';
      state.subject = group.subject;
      state.topic = 'all';
      state.filesLimit = FILES_PAGE_SIZE;
      state.photosLimit = PHOTOS_PAGE_SIZE;
      closeSidebar();
      render();
    });
    headRow.appendChild(headBtn);
    sec.appendChild(headRow);

    const itemsWrap = el('div', 'nav-group__items');
    const seenTopics = new Set();
    for (const tDef of group.topics) {
      const count = subItems.filter((it) => (it.topics || []).includes(tDef.topic)).length;
      if (!count) continue;
      seenTopics.add(tDef.topic);
      const btn = el('button', 'nav-item');
      btn.type = 'button';
      btn.dataset.subject = group.subject;
      btn.dataset.topic = tDef.topic;
      btn.appendChild(el('span', '', tDef.label));
      btn.appendChild(el('span', 'nav-item__count code', String(count)));
      btn.addEventListener('click', () => {
        state.view = 'all';
        state.subject = group.subject;
        state.topic = tDef.topic;
        state.filesLimit = FILES_PAGE_SIZE;
        state.photosLimit = PHOTOS_PAGE_SIZE;
        closeSidebar();
        render();
      });
      itemsWrap.appendChild(btn);
    }

    const extraTopics = [...new Set(subItems.flatMap((it) => it.topics || []))].filter((t) => !seenTopics.has(t));
    for (const t of extraTopics) {
      const count = subItems.filter((it) => (it.topics || []).includes(t)).length;
      const btn = el('button', 'nav-item');
      btn.type = 'button';
      btn.dataset.subject = group.subject;
      btn.dataset.topic = t;
      btn.appendChild(el('span', '', t));
      btn.appendChild(el('span', 'nav-item__count code', String(count)));
      btn.addEventListener('click', () => {
        state.view = 'all';
        state.subject = group.subject;
        state.topic = t;
        closeSidebar();
        render();
      });
      itemsWrap.appendChild(btn);
    }

    sec.appendChild(itemsWrap);
    frag.appendChild(sec);
  }
  els.navSubjects.replaceChildren(frag);
}

function syncSidebarActive() {
  for (const btn of els.navQuick.querySelectorAll('.nav-item')) {
    const nav = btn.dataset.nav;
    const isAll = nav === 'all' && state.view === 'all' && state.subject === 'all' && state.topic === 'all';
    const isCon = nav === 'conspects' && state.view === 'conspects';
    const isProg = nav === 'programs' && state.view === 'programs';
    const isDup = nav === 'duplicates' && state.view === 'duplicates';
    btn.classList.toggle('is-active', isAll || isCon || isProg || isDup);
  }

  for (const btn of els.navSubjects.querySelectorAll('.nav-group__title, .nav-item')) {
    const match =
      state.view === 'all' &&
      btn.dataset.subject === state.subject &&
      btn.dataset.topic === state.topic;
    btn.classList.toggle('is-active', match);
  }
}

function matchesSearchAndScope(item) {
  if (state.subject !== 'all' && item.subject !== state.subject) return false;
  if (state.topic !== 'all' && !(item.topics || []).includes(state.topic)) return false;
  const q = state.q.trim().toLowerCase();
  if (!q) return true;
  const ocrText = state.photoOcr[String(item.id)]?.text || '';
  const hay = [
    item.file?.name || '',
    item.subject || '',
    (item.topics || []).join(' '),
    item.sender || '',
    item.text || '',
    ocrText,
    (item.links || []).join(' '),
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

function matchesCat(item) {
  if (state.cat === 'all') return true;
  if (state.cat === 'notes') return item.category === 'note' || item.category === 'link';
  return item.category === state.cat;
}

function compareByTopicAndChronology(a, b) {
  const ra = getTopicRank(a);
  const rb = getTopicRank(b);
  if (ra !== rb) return ra - rb;

  if (a.category === 'photo' && b.category === 'photo') {
    const ma = a.msgId || 0;
    const mb = b.msgId || 0;
    if (ma !== mb) return ma - mb;
    const da = a.date || '';
    const db = b.date || '';
    if (da !== db) return da.localeCompare(db);
    return a.id - b.id;
  }

  if ((a.category === 'note' || a.category === 'link') && (b.category === 'note' || b.category === 'link')) {
    if (a.category !== b.category) return a.category === 'note' ? -1 : 1;
    const da = a.date || '';
    const db = b.date || '';
    if (da !== db) return da.localeCompare(db);
    return a.id - b.id;
  }

  return getDisplayTitle(a).localeCompare(getDisplayTitle(b), 'ru', { numeric: true });
}

function sortItems(list) {
  const copy = [...list];
  if (state.sort === 'newest') {
    copy.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.msgId || 0) - (a.msgId || 0) || a.id - b.id);
  } else if (state.sort === 'name') {
    copy.sort((a, b) => getDisplayTitle(a).localeCompare(getDisplayTitle(b), 'ru', { numeric: true }));
  } else if (state.sort === 'size') {
    copy.sort((a, b) => (b.file?.size || 0) - (a.file?.size || 0));
  } else {
    copy.sort(compareByTopicAndChronology);
  }
  return copy;
}

function conspectMatchesQuery(c, rawQ) {
  const q = rawQ.trim().toLowerCase();
  if (!q) return true;
  if ([c.subject, c.topic, c.topicLabel, c.title, c.summary, ...(c.sources || [])].join(' ').toLowerCase().includes(q)) {
    return true;
  }
  for (const sec of c.sections || []) {
    if ((sec.heading || '').toLowerCase().includes(q)) return true;
    for (const ent of sec.entries || []) {
      if ((ent.title || '').toLowerCase().includes(q) || (ent.text || '').toLowerCase().includes(q)) {
        return true;
      }
    }
  }
  return false;
}

function getScopedConspects(includeQuery = true) {
  return state.conspects.filter((c) => {
    if (state.subject !== 'all' && c.subject !== state.subject) return false;
    if (state.topic !== 'all' && c.topic !== state.topic) return false;
    if (includeQuery && !conspectMatchesQuery(c, state.q)) return false;
    return true;
  });
}

function updateCategoryPills(scopedItems) {
  const scopedConspects = getScopedConspects(true);
  const counts = {
    all: scopedItems.length,
    conspects: scopedConspects.length,
    lecture: scopedItems.filter((i) => i.category === 'lecture').length,
    lab: scopedItems.filter((i) => i.category === 'lab').length,
    program: scopedItems.filter((i) => i.category === 'program').length,
    photo: scopedItems.filter((i) => i.category === 'photo').length,
    notes: scopedItems.filter((i) => i.category === 'note' || i.category === 'link').length,
  };

  for (const pill of els.catPills.querySelectorAll('.pill')) {
    const c = pill.dataset.cat;
    const span = pill.querySelector('[data-cat-count]');
    if (span) span.textContent = String(counts[c] ?? 0);
    const active = c === state.cat;
    pill.classList.toggle('is-active', active);
    pill.setAttribute('aria-selected', active ? 'true' : 'false');
    pill.tabIndex = active ? 0 : -1;
  }
}

function hideAllMain() {
  els.loadingBox.hidden = true;
  els.errorBox.hidden = true;
  els.emptyBox.hidden = true;
  els.viewBrowse.hidden = true;
  els.viewConspects.hidden = true;
  els.viewPrograms.hidden = true;
  els.viewDuplicates.hidden = true;
}

function updateHeader() {
  const hasFilters = state.subject !== 'all' || state.topic !== 'all' || state.cat !== 'all' || Boolean(state.q.trim());
  els.resetBtn.hidden = state.view === 'conspects' ? !state.q.trim() : (!hasFilters || state.view !== 'all');
  els.contentControls.hidden = state.view !== 'all';
  els.catPills.hidden = state.view !== 'all';
  els.sortSelect.value = state.sort;
  els.searchInput.value = state.q;

  if (state.view === 'conspects') {
    els.viewTitle.textContent = 'Конспекты по темам и лабам';
    els.viewSubtitle.textContent = 'Текст всех 255 слайдов лекций по БД и распознанный текст скриншотов из чата.';
    return;
  }
  if (state.view === 'programs') {
    els.viewTitle.textContent = 'Программы и софт';
    els.viewSubtitle.textContent = 'Учебные проекты из чата и инструменты для работы с файлами курса.';
    return;
  }
  if (state.view === 'duplicates') {
    els.viewTitle.textContent = 'Отчёт о повторах';
    els.viewSubtitle.textContent = 'Сверка по SHA-256 и сохранённые различающиеся версии.';
    return;
  }
  if (state.topic !== 'all') {
    els.viewTitle.textContent = getTopicLabel(state.subject, state.topic);
    els.viewSubtitle.textContent = `Предмет: ${state.subject} | Источник: ${subjectSource()}`;
    return;
  }
  if (state.subject !== 'all') {
    els.viewTitle.textContent = state.subject;
    els.viewSubtitle.textContent = `Все темы предмета по порядку | Источник: ${subjectSource()}`;
    return;
  }
  els.viewTitle.textContent = 'Все материалы';
  els.viewSubtitle.textContent = `Упорядочено по ${TOPIC_RANK.size} темам | Источники: ${TG_GROUP_NAME}, ${ARCHIVE_SOURCE}`;
}

function renderFileList(docRows) {
  if (!docRows.length) {
    els.filesSection.hidden = true;
    return;
  }

  els.filesSection.hidden = false;
  els.filesCount.textContent = String(docRows.length);
  const slice = docRows.slice(0, state.filesLimit);
  const frag = document.createDocumentFragment();

  for (const item of slice) {
    const li = el('li', 'item-row');
    const badge = el('span', 'type-badge code', getBadgeLabel(item));
    if (item.category === 'program' || getFileExt(item) === 'sql') {
      badge.classList.add('type-badge--accent');
    }
    li.appendChild(badge);

    const main = el('div', 'item-main');
    const titleBtn = el('button', 'item-title-btn', getDisplayTitle(item));
    titleBtn.type = 'button';
    titleBtn.addEventListener('click', () => openItemViewer(item));
    main.appendChild(titleBtn);

    const meta = el('div', 'item-meta');
    meta.appendChild(el('span', '', item.subject));
    if (item.file?.size) meta.appendChild(el('span', 'code', formatSize(item.file.size)));
    main.appendChild(meta);
    main.appendChild(buildSourceLine(item));
    li.appendChild(main);

    const actions = el('div', 'item-actions');
    if (hasInlineViewer(item)) {
      const openBtn = el('button', 'btn btn--secondary', 'Просмотр');
      openBtn.type = 'button';
      openBtn.addEventListener('click', () => openItemViewer(item));
      actions.appendChild(openBtn);
    }
    const dl = el('a', 'btn btn--ghost', 'Скачать');
    dl.href = fileUrl(item, true);
    dl.download = item.file?.name || '';
    actions.appendChild(dl);

    li.appendChild(actions);
    frag.appendChild(li);
  }

  els.itemList.replaceChildren(frag);
  if (docRows.length > slice.length) {
    els.filesPager.hidden = false;
    els.filesPagerInfo.textContent = `Показано ${slice.length} из ${docRows.length}`;
  } else {
    els.filesPager.hidden = true;
  }
}

function renderNotesAndLinks(noteLinkRows) {
  if (!noteLinkRows.length) {
    els.notesSection.hidden = true;
    return;
  }

  els.notesSection.hidden = false;
  els.notesCount.textContent = String(noteLinkRows.length);
  const frag = document.createDocumentFragment();

  for (const item of noteLinkRows) {
    const card = el('article', 'note-card');
    const head = el('div', 'note-card__head');
    const tags = el('div', 'note-card__tags');
    tags.appendChild(el('span', 'type-badge code', getBadgeLabel(item)));
    const tName = (item.topics && item.topics[0]) || 'General';
    tags.appendChild(el('span', '', `${item.subject} | ${getTopicLabel(item.subject, tName)}`));
    head.appendChild(tags);

    const actions = el('div', 'item-actions');
    if (item.category === 'link' && item.links?.[0]) {
      const ext = el('a', 'btn btn--secondary btn--sm', 'Открыть ссылку');
      ext.href = item.links[0];
      ext.target = '_blank';
      ext.rel = 'noopener noreferrer';
      actions.appendChild(ext);
    } else {
      const readBtn = el('button', 'btn btn--secondary btn--sm', 'Открыть');
      readBtn.type = 'button';
      readBtn.addEventListener('click', () => openItemViewer(item));
      actions.appendChild(readBtn);
      const copyBtn = el('button', 'btn btn--ghost btn--sm', 'Копировать');
      copyBtn.type = 'button';
      copyBtn.addEventListener('click', () => copyText(item.text, copyBtn));
      actions.appendChild(copyBtn);
    }
    head.appendChild(actions);
    card.appendChild(head);

    if (item.category === 'link' && item.links?.[0]) {
      const p = el('p', 'note-card__body');
      const a = el('a', 'item-link', item.text || item.links[0]);
      a.href = item.links[0];
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      p.appendChild(a);
      card.appendChild(p);
    } else {
      card.appendChild(el('p', 'note-card__body', item.text));
    }

    card.appendChild(buildSourceLine(item));
    frag.appendChild(card);
  }

  els.notesList.replaceChildren(frag);
}

function buildPhotoCard(item, lightboxIndex) {
  const card = el('figure', 'photo-card');
  if (item.isGif) {
    const video = document.createElement('video');
    video.className = 'photo-card__media';
    video.src = fileUrl(item, false);
    video.controls = true;
    video.preload = 'metadata';
    video.width = 400;
    video.height = 300;
    card.appendChild(video);
  } else {
    const btn = el('button', 'photo-card__btn');
    btn.type = 'button';
    btn.setAttribute('aria-label', `Открыть фотографию: ${getTopicLabel(item.subject, (item.topics || [])[0] || 'General')}`);
    const img = document.createElement('img');
    img.className = 'photo-card__media';
    img.src = fileUrl(item, false);
    img.alt = item.text || `Фото из темы ${(item.topics || []).join(', ')}`;
    img.loading = 'lazy';
    img.width = 400;
    img.height = 300;
    btn.appendChild(img);
    btn.addEventListener('click', () => openPhotoLightbox(lightboxIndex));
    card.appendChild(btn);
  }

  const cap = el('figcaption', 'photo-card__cap');
  const topInfo = document.createElement('div');
  const tName = (item.topics && item.topics[0]) || 'General';
  topInfo.appendChild(el('div', 'photo-card__topic', getTopicLabel(item.subject, tName)));
  if (item.text) {
    topInfo.appendChild(el('div', 'photo-card__note', item.text));
  }
  const ocr = state.photoOcr[String(item.id)]?.text;
  if (ocr) {
    const snippet = ocr.replace(/\s+/g, ' ').trim();
    topInfo.appendChild(el('div', 'photo-card__ocr', snippet));
  }

  const srcRow = el('div', 'photo-card__src');
  srcRow.appendChild(el('span', '', item.source || TG_GROUP_NAME));
  if (item.sender) srcRow.appendChild(el('span', '', `автор: ${item.sender}`));
  if (item.date) srcRow.appendChild(el('span', 'code', item.date));
  if (item.msgId) {
    const postLink = el('a', 'source-link code', `#msg${item.msgId}`);
    postLink.href = telegramMsgUrl(item.msgId);
    postLink.target = '_blank';
    postLink.rel = 'noopener noreferrer';
    srcRow.appendChild(postLink);
  }
  topInfo.appendChild(srcRow);
  cap.appendChild(topInfo);

  const foot = el('div', 'photo-card__foot');
  if (!item.isGif) {
    const openBtn = el('button', 'btn btn--secondary btn--sm', 'Открыть');
    openBtn.type = 'button';
    openBtn.addEventListener('click', () => openPhotoLightbox(lightboxIndex));
    foot.appendChild(openBtn);
  }
  const dl = el('a', 'btn btn--ghost btn--sm', 'Скачать');
  dl.href = fileUrl(item, true);
  dl.download = item.file?.name || '';
  foot.appendChild(dl);
  cap.appendChild(foot);

  card.appendChild(cap);
  return card;
}

function renderPhotos(photoRows) {
  if (!photoRows.length) {
    els.photosSection.hidden = true;
    return;
  }

  els.photosSection.hidden = false;
  els.photosCount.textContent = String(photoRows.length);
  const slice = photoRows.slice(0, state.photosLimit);
  state.viewerPhotos = slice;

  const groupKeys = new Set(slice.map((p) => `${p.subject}||${(p.topics && p.topics[0]) || 'General'}`));
  const useGroups = state.sort === 'order' && groupKeys.size > 1;
  const frag = document.createDocumentFragment();

  if (useGroups) {
    let currentKey = null;
    let currentGrid = null;
    let currentGroupItems = [];
    let currentCountBadge = null;

    const flushCount = () => {
      if (currentCountBadge) currentCountBadge.textContent = String(currentGroupItems.length);
    };

    slice.forEach((item, index) => {
      const tName = (item.topics && item.topics[0]) || 'General';
      const key = `${item.subject}||${tName}`;
      if (key !== currentKey) {
        flushCount();
        currentKey = key;
        currentGroupItems = [];

        const section = el('section', 'photo-group');
        const head = el('div', 'photo-group__head');
        head.appendChild(el('h3', 'photo-group__title', `${item.subject}: ${getTopicLabel(item.subject, tName)}`));
        currentCountBadge = el('span', 'photo-group__count code', '0');
        head.appendChild(currentCountBadge);
        section.appendChild(head);

        currentGrid = el('div', 'photo-grid');
        section.appendChild(currentGrid);
        frag.appendChild(section);
      }
      currentGroupItems.push(item);
      currentGrid.appendChild(buildPhotoCard(item, index));
    });
    flushCount();
  } else {
    const grid = el('div', 'photo-grid');
    slice.forEach((item, index) => {
      grid.appendChild(buildPhotoCard(item, index));
    });
    frag.appendChild(grid);
  }

  els.photoGroups.replaceChildren(frag);

  if (photoRows.length > slice.length) {
    els.photosPager.hidden = false;
    els.photosPagerInfo.textContent = `Показано ${slice.length} из ${photoRows.length}`;
  } else {
    els.photosPager.hidden = true;
  }
}

const SQL_LINE_RE = /^\s*(SELECT|CREATE|ALTER|DROP|INSERT|UPDATE|DELETE|TRUNCATE|DECLARE|SET|BEGIN|END|IF|ELSE|WHILE|WITH|FROM|WHERE|GROUP BY|HAVING|ORDER BY|JOIN|INNER JOIN|LEFT JOIN|RIGHT JOIN|FULL JOIN|CROSS JOIN|UNION|INTERSECT|EXCEPT|EXEC|EXECUTE|RETURN|GO|PRINT|USE|GRANT|REVOKE|VIEW|PROC|PROCEDURE|FUNCTION|TRIGGER|COMMIT|ROLLBACK|SAVE|TRY|CATCH)\b/i;

function conspectPlainText(conspect) {
  const parts = [conspect.title];
  if (conspect.summary) parts.push(conspect.summary);
  if ((conspect.sources || []).length) parts.push(`Источники: ${conspect.sources.join('; ')}`);
  for (const sec of conspect.sections || []) {
    parts.push(`\n=== ${sec.heading} (${sec.badge}) ===`);
    for (const ent of sec.entries || []) {
      parts.push(`\n[${ent.label}] ${ent.title}\n${ent.text}`);
    }
  }
  return parts.join('\n');
}

function buildFormattedEntryBody(text) {
  const wrap = document.createElement('div');
  wrap.className = 'conspect-entry__body';
  const lines = String(text || '').split('\n');
  let proseBuf = [];
  let codeBuf = [];

  const flushProse = () => {
    if (!proseBuf.length) return;
    const p = el('p', 'conspect-entry__text', proseBuf.join('\n'));
    wrap.appendChild(p);
    proseBuf = [];
  };

  const flushCode = () => {
    if (!codeBuf.length) return;
    wrap.appendChild(el('pre', 'conspect-entry__code', codeBuf.join('\n')));
    codeBuf = [];
  };

  for (const ln of lines) {
    if (SQL_LINE_RE.test(ln) || (codeBuf.length && /^\s*(--|@|FROM|WHERE|AND|OR|ON|VALUES|INTO|AS\b|\)|\()/i.test(ln))) {
      flushProse();
      codeBuf.push(ln);
    } else {
      flushCode();
      proseBuf.push(ln);
    }
  }
  flushCode();
  flushProse();
  return wrap;
}

function openItemById(itemId) {
  const found = state.items.find((it) => Number(it.id) === Number(itemId));
  if (!found) return;
  if (found.category === 'photo' && !found.isGif) {
    state.viewerPhotos = [found];
    openPhotoLightbox(0);
    return;
  }
  openItemViewer(found);
}

function buildConspectEntryElement(entry) {
  const card = el('article', 'conspect-entry');
  const head = el('div', 'conspect-entry__head');
  const left = el('div', 'conspect-entry__title-row');
  left.appendChild(el('span', 'type-badge code', entry.label));
  left.appendChild(el('h4', 'conspect-entry__title', entry.title));
  head.appendChild(left);

  const actions = el('div', 'item-actions');
  if (entry.sourceType === 'photo' && entry.itemId) {
    const photoBtn = el('button', 'btn btn--ghost btn--sm', 'Оригинал фото');
    photoBtn.type = 'button';
    photoBtn.addEventListener('click', () => openItemById(entry.itemId));
    actions.appendChild(photoBtn);
  } else if (entry.sourceType === 'pdf' && entry.itemId) {
    const pdfBtn = el('button', 'btn btn--ghost btn--sm', `PDF стр. ${entry.page}`);
    pdfBtn.type = 'button';
    pdfBtn.addEventListener('click', () => openItemById(entry.itemId));
    actions.appendChild(pdfBtn);
  }
  head.appendChild(actions);
  card.appendChild(head);
  card.appendChild(buildFormattedEntryBody(entry.text));
  return card;
}

function buildConspectCard(conspect, options = {}) {
  const { expanded = false, compact = false } = options;
  const card = el('article', 'conspect-card');

  const head = el('div', 'conspect-card__head');
  const metaWrap = el('div', 'conspect-card__info');
  const tags = el('div', 'conspect-card__tags');
  tags.appendChild(el('span', 'type-badge type-badge--accent code', 'КОНСПЕКТ'));
  tags.appendChild(el('span', '', `${conspect.subject} | ${conspect.topicLabel || conspect.topic}`));
  if (conspect.slideCount) tags.appendChild(el('span', 'code', `слайдов: ${conspect.slideCount}`));
  if (conspect.photoEntryCount) tags.appendChild(el('span', 'code', `скриншотов OCR: ${conspect.photoEntryCount}`));
  metaWrap.appendChild(tags);

  metaWrap.appendChild(el('h3', 'conspect-card__title', conspect.title));
  if (conspect.summary) {
    metaWrap.appendChild(el('p', 'conspect-card__summary', conspect.summary));
  }
  if ((conspect.sources || []).length) {
    metaWrap.appendChild(el('div', 'conspect-sources', `Источники: ${conspect.sources.join(' | ')}`));
  }
  head.appendChild(metaWrap);

  const actions = el('div', 'item-actions');
  const openBtn = el('button', 'btn btn--primary btn--sm', 'Читать полностью');
  openBtn.type = 'button';
  openBtn.addEventListener('click', () => openConspectViewer(conspect));
  actions.appendChild(openBtn);

  const topicBtn = el('button', 'btn btn--secondary btn--sm', 'Файлы и фото темы');
  topicBtn.type = 'button';
  topicBtn.addEventListener('click', () => {
    state.view = 'all';
    state.subject = conspect.subject;
    state.topic = conspect.topic;
    state.cat = 'all';
    state.filesLimit = FILES_PAGE_SIZE;
    state.photosLimit = PHOTOS_PAGE_SIZE;
    render();
  });
  if (state.view === 'conspects' || state.topic === 'all') {
    actions.appendChild(topicBtn);
  }

  const copyBtn = el('button', 'btn btn--ghost btn--sm', 'Копировать');
  copyBtn.type = 'button';
  copyBtn.addEventListener('click', () => copyText(conspectPlainText(conspect), copyBtn));
  actions.appendChild(copyBtn);
  head.appendChild(actions);
  card.appendChild(head);

  if (!compact) {
    const secWrap = el('div', 'conspect-sections');
    (conspect.sections || []).forEach((sec, idx) => {
      const det = document.createElement('details');
      det.className = 'conspect-section';
      if (expanded && idx === 0) det.open = true;

      const sum = document.createElement('summary');
      sum.className = 'conspect-section__sum';
      sum.appendChild(el('span', 'conspect-section__heading', sec.heading));
      sum.appendChild(el('span', 'type-badge code', sec.badge));
      det.appendChild(sum);

      const list = el('div', 'conspect-entries');
      for (const ent of sec.entries || []) {
        list.appendChild(buildConspectEntryElement(ent));
      }
      det.appendChild(list);
      secWrap.appendChild(det);
    });
    card.appendChild(secWrap);
  }

  return card;
}

function openConspectViewer(conspect) {
  state.viewerMode = 'conspect';
  state.viewerPhotoIndex = -1;
  state.photoZoomed = false;
  state.slidePreview = null;
  els.dialogNav.hidden = true;
  els.dialogToggleMode.hidden = true;
  els.dialogZoom.hidden = true;
  els.dialogSourceLink.hidden = true;
  els.dialogDownload.hidden = true;
  els.dialogOpenTab.hidden = true;

  els.dialogBadge.textContent = 'КОНСПЕКТ';
  els.dialogTitle.textContent = conspect.title;
  els.dialogMeta.textContent = `${conspect.subject}: ${conspect.topicLabel || conspect.topic} | ${(conspect.sources || []).join(' | ')}`;

  const wrap = el('div', 'conspect-reader');
  const bar = el('div', 'code-toolbar');
  const copyBtn = el('button', 'btn btn--secondary', 'Копировать весь конспект');
  copyBtn.type = 'button';
  copyBtn.addEventListener('click', () => copyText(conspectPlainText(conspect), copyBtn));
  bar.appendChild(copyBtn);
  wrap.appendChild(bar);

  if ((conspect.sections || []).length > 1) {
    const toc = el('nav', 'conspect-toc');
    toc.setAttribute('aria-label', 'Оглавление конспекта');
    for (const sec of conspect.sections) {
      const a = el('a', 'pill', `${sec.heading} (${sec.entries.length})`);
      a.href = `#reader-${sec.id}`;
      toc.appendChild(a);
    }
    wrap.appendChild(toc);
  }

  for (const sec of conspect.sections || []) {
    const secEl = el('section', 'conspect-reader__sec');
    secEl.id = `reader-${sec.id}`;
    const secHead = el('div', 'section-bar');
    secHead.appendChild(el('h3', '', sec.heading));
    secHead.appendChild(el('span', 'type-badge code', sec.badge));
    secEl.appendChild(secHead);
    const list = el('div', 'conspect-entries');
    for (const ent of sec.entries || []) {
      list.appendChild(buildConspectEntryElement(ent));
    }
    secEl.appendChild(list);
    wrap.appendChild(secEl);
  }

  els.dialogBody.replaceChildren(wrap);
  if (!els.dialog.open) els.dialog.showModal();
}

function renderTopicConspects(conspectRows) {
  if (!conspectRows.length) {
    els.conspectsSection.hidden = true;
    return;
  }

  els.conspectsSection.hidden = false;
  els.conspectsCount.textContent = String(conspectRows.length);
  const compact = state.topic === 'all' && state.cat !== 'conspects' && !state.q.trim();
  const expanded = state.topic !== 'all' || conspectRows.length === 1;

  const frag = document.createDocumentFragment();
  for (const c of conspectRows) {
    frag.appendChild(buildConspectCard(c, { compact, expanded }));
  }
  els.conspectsList.replaceChildren(frag);
}

function renderConspectsView() {
  hideAllMain();
  const matching = getScopedConspects(true);
  if (!matching.length) {
    els.emptyReason.textContent = state.q.trim()
      ? `По запросу "${state.q.trim()}" конспекты не найдены.`
      : 'Конспекты ещё не сформированы.';
    els.emptyBox.hidden = false;
    return;
  }

  els.viewConspects.hidden = false;
  els.allConspectsCount.textContent = String(matching.length);

  const frag = document.createDocumentFragment();
  let curSubject = null;
  let curWrap = null;
  for (const c of matching) {
    if (c.subject !== curSubject) {
      curSubject = c.subject;
      const groupSec = el('section', 'conspect-group');
      groupSec.appendChild(el('h3', 'conspect-group__title', curSubject));
      curWrap = el('div', 'conspect-list');
      groupSec.appendChild(curWrap);
      frag.appendChild(groupSec);
    }
    curWrap.appendChild(buildConspectCard(c, { compact: false, expanded: matching.length === 1 }));
  }
  els.conspectsGroups.replaceChildren(frag);
}

function renderBrowse() {
  const scoped = state.items.filter(matchesSearchAndScope);
  updateCategoryPills(scoped);
  const filtered = sortItems(scoped.filter(matchesCat));

  const conspectRows =
    state.cat === 'all' || state.cat === 'conspects' ? getScopedConspects(true) : [];
  const docRows =
    state.cat === 'conspects'
      ? []
      : filtered.filter((it) => it.category !== 'photo' && it.category !== 'note' && it.category !== 'link');
  const noteLinkRows =
    state.cat === 'conspects'
      ? []
      : filtered.filter((it) => it.category === 'note' || it.category === 'link');
  const photoRows =
    state.cat === 'conspects' ? [] : filtered.filter((it) => it.category === 'photo');

  if (!conspectRows.length && !docRows.length && !noteLinkRows.length && !photoRows.length) {
    hideAllMain();
    els.emptyReason.textContent = state.q.trim()
      ? `По запросу "${state.q.trim()}" в этом разделе ничего не найдено.`
      : 'В выбранной категории нет записей для этой темы.';
    els.emptyBox.hidden = false;
    return;
  }

  hideAllMain();
  els.viewBrowse.hidden = false;

  renderTopicConspects(conspectRows);
  renderFileList(docRows);
  renderNotesAndLinks(noteLinkRows);
  renderPhotos(photoRows);
}

function renderPrograms() {
  hideAllMain();
  els.viewPrograms.hidden = false;
  const progs = state.items.filter((it) => it.category === 'program');
  els.progCardsCount.textContent = String(progs.length);

  const cardsFrag = document.createDocumentFragment();
  for (const item of progs) {
    const card = el('article', 'prog-card');
    const top = el('div', 'prog-card__meta');
    top.appendChild(el('span', 'type-badge code', getBadgeLabel(item)));
    top.appendChild(el('span', 'code', formatSize(item.file?.size || 0)));
    card.appendChild(top);

    card.appendChild(el('h3', 'prog-card__title', item.file?.name || 'Проект'));
    card.appendChild(buildSourceLine(item));

    const actions = el('div', 'prog-card__actions');
    const inspectBtn = el('button', 'btn btn--secondary', 'Состав архива');
    inspectBtn.type = 'button';
    inspectBtn.addEventListener('click', () => openItemViewer(item));
    actions.appendChild(inspectBtn);

    const dl = el('a', 'btn btn--primary', 'Скачать');
    dl.href = fileUrl(item, true);
    dl.download = item.file?.name || '';
    actions.appendChild(dl);
    card.appendChild(actions);
    cardsFrag.appendChild(card);
  }
  els.programCards.replaceChildren(cardsFrag);

  const toolsFrag = document.createDocumentFragment();
  for (const tool of TOOLS) {
    const tr = document.createElement('tr');
    tr.appendChild(el('td', 'code', tool.formats));
    tr.appendChild(el('td', '', tool.name));
    tr.appendChild(el('td', '', tool.purpose));
    const td = document.createElement('td');
    const a = el('a', 'item-link', tool.source);
    a.href = tool.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    td.appendChild(a);
    tr.appendChild(td);
    toolsFrag.appendChild(tr);
  }
  els.toolsBody.replaceChildren(toolsFrag);
}

function renderDuplicates() {
  hideAllMain();
  const r = state.report;
  if (!r) {
    els.emptyReason.textContent = 'Отчёт о дубликатах ещё не загружен.';
    els.emptyBox.hidden = false;
    return;
  }

  els.viewDuplicates.hidden = false;
  const s = r.summary;
  els.dupesSummaryText.textContent =
    `Проверено ${s.totalScannedDiskFiles} файлов из ${TG_GROUP_NAME}. Оставлено ${s.uniqueItemsTotal} уникальных записей, исключено ${s.exactBinaryCopiesRemoved} точных копий по SHA-256, сохранены ${s.sameNameDifferentContentCount} пары различающихся версий.`;

  const verFrag = document.createDocumentFragment();
  for (const grp of r.sameNameDifferentContent || []) {
    const tr = document.createElement('tr');
    tr.appendChild(el('td', '', grp.baseName));
    tr.appendChild(el('td', 'code', String(grp.variants.length)));
    const detail = grp.variants
      .map((v) => `${v.topicName || 'General'} (${formatSize(v.size)}, ${v.date || 'без даты'})`)
      .join('; ');
    tr.appendChild(el('td', '', detail));
    verFrag.appendChild(tr);
  }
  els.versionsBody.replaceChildren(verFrag);

  let dupRows = 0;
  const dupFrag = document.createDocumentFragment();
  for (const grp of r.exactBinaryDuplicates || []) {
    for (const rem of grp.removed || []) {
      dupRows++;
      const tr = document.createElement('tr');
      tr.appendChild(el('td', '', grp.kept.title));
      tr.appendChild(el('td', '', rem.title));
      tr.appendChild(el('td', '', grp.kept.topicName || 'General'));
      tr.appendChild(el('td', '', rem.topicName || 'General'));
      tr.appendChild(el('td', 'code', formatSize(grp.size)));
      tr.appendChild(el('td', 'code', grp.sha256.slice(0, 12)));
      dupFrag.appendChild(tr);
    }
  }
  els.dupesTableCount.textContent = String(dupRows);
  els.dupesBody.replaceChildren(dupFrag);
}

function render() {
  syncSidebarActive();
  updateHeader();
  writeUrlState();

  if (state.view === 'conspects') {
    renderConspectsView();
    return;
  }
  if (state.view === 'programs') {
    renderPrograms();
    return;
  }
  if (state.view === 'duplicates') {
    renderDuplicates();
    return;
  }
  renderBrowse();
}

async function copyText(text, btn) {
  if (!navigator.clipboard) return;
  const orig = btn.textContent;
  try {
    await navigator.clipboard.writeText(text || '');
    btn.textContent = 'Скопировано';
  } catch {
    btn.textContent = 'Ошибка';
  }
  setTimeout(() => {
    btn.textContent = orig;
  }, 1500);
}

function buildTableElement(rows) {
  const wrap = el('div', 'viewer-table-wrap');
  const table = el('table', 'viewer-table');
  const tbody = document.createElement('tbody');
  rows.forEach((row, rIdx) => {
    const tr = document.createElement('tr');
    for (const cell of row) {
      const td = document.createElement(rIdx === 0 ? 'th' : 'td');
      td.textContent = String(cell ?? '');
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  wrap.appendChild(table);
  return wrap;
}

function renderSlideCard(slide, itemId) {
  const card = el('article', 'slide-card');
  card.appendChild(el('div', 'slide-card__num code', `Слайд ${slide.number}`));
  if (slide.title) {
    card.appendChild(el('h3', 'slide-card__title', slide.title));
  }
  for (const blk of slide.blocks || []) {
    if (blk.type === 'table') {
      card.appendChild(buildTableElement(blk.rows));
    } else if (blk.text) {
      const lvlClass = blk.level >= 2 ? 'slide-card__text--lvl2' : (blk.level === 1 ? 'slide-card__text--lvl1' : '');
      card.appendChild(el('p', `slide-card__text ${lvlClass}`.trim(), blk.text));
    }
  }
  if (slide.images?.length) {
    const imgGrid = el('div', 'slide-card__images');
    for (const imgName of slide.images) {
      const mediaUrl = `/preview-media/${itemId}/${encodeURIComponent(imgName)}`;
      const a = document.createElement('a');
      a.href = mediaUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.title = 'Открыть изображение слайда в полном размере';
      const img = document.createElement('img');
      img.src = mediaUrl;
      img.alt = slide.title || `Иллюстрация слайда ${slide.number}`;
      img.loading = 'lazy';
      a.appendChild(img);
      imgGrid.appendChild(a);
    }
    card.appendChild(imgGrid);
  }
  if (!slide.title && !(slide.blocks || []).length && !(slide.images || []).length) {
    card.appendChild(el('p', 'slide-card__text', 'Пустой или графический слайд.'));
  }
  return card;
}

function renderActiveSlideDeck(itemId) {
  const data = state.slidePreview;
  if (!data) return;
  const slides = data.slides || [];
  const deck = el('div', 'slide-deck');

  if (data.note) {
    deck.appendChild(el('div', 'viewer-note-banner', data.note));
  }

  if (!slides.length) {
    deck.appendChild(el('div', 'archive-box', 'В презентации не найдено текстовых слайдов.'));
    els.dialogBody.replaceChildren(deck);
    els.dialogNav.hidden = true;
    return;
  }

  if (state.showAllSlides) {
    for (const s of slides) {
      deck.appendChild(renderSlideCard(s, itemId));
    }
    els.dialogCounter.textContent = `Всего слайдов: ${slides.length}`;
    els.dialogPrev.disabled = true;
    els.dialogNext.disabled = true;
    els.dialogToggleMode.textContent = 'По одному слайду';
  } else {
    const cur = Math.max(0, Math.min(state.slideIndex, slides.length - 1));
    state.slideIndex = cur;
    deck.appendChild(renderSlideCard(slides[cur], itemId));
    els.dialogCounter.textContent = `${cur + 1} / ${slides.length}`;
    els.dialogPrev.disabled = cur <= 0;
    els.dialogNext.disabled = cur >= slides.length - 1;
    els.dialogToggleMode.textContent = 'Все слайды списком';
  }

  els.dialogNav.hidden = false;
  els.dialogToggleMode.hidden = false;
  els.dialogBody.replaceChildren(deck);
}

function renderDocumentPreview(data, itemId) {
  const wrap = document.createElement('div');
  if (data.note) {
    wrap.appendChild(el('div', 'viewer-note-banner', data.note));
  }
  const paper = el('article', 'doc-paper');
  const blocks = data.blocks || [];
  if (!blocks.length) {
    paper.appendChild(el('p', '', 'Текст документа не распознан. Скачайте файл, чтобы открыть его локально.'));
  } else {
    for (const b of blocks) {
      if (b.type === 'heading') {
        paper.appendChild(el(b.level === 2 ? 'h3' : 'h4', '', b.text));
      } else if (b.type === 'li') {
        paper.appendChild(el('p', 'doc-paper__li', b.text));
      } else if (b.type === 'table') {
        paper.appendChild(buildTableElement(b.rows));
      } else if (b.type === 'image') {
        const mediaUrl = `/preview-media/${itemId}/${encodeURIComponent(b.src)}`;
        const a = document.createElement('a');
        a.href = mediaUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        const img = document.createElement('img');
        img.className = 'doc-paper__img';
        img.src = mediaUrl;
        img.alt = 'Иллюстрация из документа';
        img.loading = 'lazy';
        a.appendChild(img);
        paper.appendChild(a);
      } else if (b.text) {
        paper.appendChild(el('p', '', b.text));
      }
    }
  }
  wrap.appendChild(paper);
  els.dialogBody.replaceChildren(wrap);
}

function renderSpreadsheetPreview(data) {
  const sheets = data.sheets || [];
  if (!sheets.length) {
    els.dialogBody.replaceChildren(el('div', 'archive-box', 'В таблице нет заполненных листов.'));
    return;
  }

  let activeIdx = 0;
  const wrap = document.createElement('div');
  const tabs = el('div', 'sheet-tabs');
  const gridContainer = document.createElement('div');

  const drawSheet = () => {
    for (let i = 0; i < tabs.children.length; i++) {
      tabs.children[i].classList.toggle('is-active', i === activeIdx);
    }
    gridContainer.replaceChildren(buildTableElement(sheets[activeIdx].rows));
  };

  sheets.forEach((sh, idx) => {
    const b = el('button', 'pill', sh.name);
    b.type = 'button';
    b.addEventListener('click', () => {
      activeIdx = idx;
      drawSheet();
    });
    tabs.appendChild(b);
  });

  wrap.appendChild(tabs);
  wrap.appendChild(gridContainer);
  drawSheet();
  els.dialogBody.replaceChildren(wrap);
}

function renderArchivePreview(data) {
  const box = el('div', 'archive-box');
  box.appendChild(el('p', '', `Всего файлов в архиве (без служебных папок .vs/bin/obj): ${data.totalFiles}`));
  const ul = el('ul', 'archive-list');
  for (const entry of data.entries || []) {
    const li = document.createElement('li');
    li.appendChild(el('span', '', entry.path));
    if (typeof entry.size === 'number') {
      li.appendChild(el('span', '', formatSize(entry.size)));
    }
    ul.appendChild(li);
  }
  if (data.totalFiles > (data.entries || []).length) {
    box.appendChild(el('p', 'photo-card__note', `Показаны первые ${data.entries.length} записей из ${data.totalFiles}.`));
  }
  box.appendChild(ul);
  els.dialogBody.replaceChildren(box);
}

function setDialogSourceControls(item) {
  if (item.msgId) {
    els.dialogSourceLink.hidden = false;
    els.dialogSourceLink.href = telegramMsgUrl(item.msgId);
    els.dialogSourceLink.textContent = `Сообщение #${item.msgId}`;
  } else {
    els.dialogSourceLink.hidden = true;
  }

  if (item.file) {
    els.dialogDownload.hidden = false;
    els.dialogDownload.href = fileUrl(item, true);
    els.dialogDownload.download = item.file.name;
    els.dialogOpenTab.hidden = false;
    els.dialogOpenTab.href = fileUrl(item, false);
  } else {
    els.dialogDownload.hidden = true;
    els.dialogOpenTab.hidden = true;
  }
}

async function openItemViewer(item) {
  state.viewerMode = null;
  state.viewerPhotoIndex = -1;
  state.photoZoomed = false;
  state.slidePreview = null;
  els.dialogNav.hidden = true;
  els.dialogToggleMode.hidden = true;
  els.dialogZoom.hidden = true;

  els.dialogBadge.textContent = getBadgeLabel(item);
  els.dialogTitle.textContent = getDisplayTitle(item);
  els.dialogMeta.textContent = formatSourceSummary(item);
  setDialogSourceControls(item);

  if (item.category === 'note') {
    const wrap = document.createElement('div');
    const bar = el('div', 'code-toolbar');
    const copyBtn = el('button', 'btn btn--secondary', 'Копировать заметку');
    copyBtn.type = 'button';
    copyBtn.addEventListener('click', () => copyText(item.text, copyBtn));
    bar.appendChild(copyBtn);
    const paper = el('article', 'doc-paper');
    for (const para of (item.text || '').split('\n')) {
      if (para.trim()) paper.appendChild(el('p', '', para));
    }
    wrap.appendChild(bar);
    wrap.appendChild(paper);
    els.dialogBody.replaceChildren(wrap);
    if (!els.dialog.open) els.dialog.showModal();
    return;
  }

  const ext = getFileExt(item);

  if (ext === 'pdf') {
    if (item.externalUrl) {
      const box = el('div', 'archive-box');
      box.appendChild(el('p', '', `Крупный PDF-файл (${formatSize(item.file.size)}) размещён на внешнем файловом сервере GitHub Releases.`));
      box.appendChild(el('p', '', 'Нажмите «Открыть оригинал» или «Скачать» в верхней панели, чтобы открыть книгу.'));
      els.dialogBody.replaceChildren(box);
      if (!els.dialog.open) els.dialog.showModal();
      return;
    }
    const iframe = document.createElement('iframe');
    iframe.className = 'viewer-pdf';
    iframe.src = fileUrl(item, false);
    iframe.title = item.file.name;
    els.dialogBody.replaceChildren(iframe);
    if (!els.dialog.open) els.dialog.showModal();
    return;
  }

  if (['jpg', 'jpeg', 'png'].includes(ext)) {
    const idx = state.viewerPhotos.findIndex((p) => p.id === item.id);
    if (idx >= 0) {
      openPhotoLightbox(idx);
      return;
    }
    const img = el('img', 'viewer-photo');
    img.src = fileUrl(item, false);
    img.alt = item.text || getDisplayTitle(item);
    els.dialogZoom.hidden = false;
    els.dialogZoom.textContent = 'Увеличить';
    img.addEventListener('click', () => togglePhotoZoom(img));
    els.dialogBody.replaceChildren(img);
    if (!els.dialog.open) els.dialog.showModal();
    return;
  }

  if (ext === 'mp4') {
    const video = el('video', 'viewer-media');
    video.src = fileUrl(item, false);
    video.controls = true;
    els.dialogBody.replaceChildren(video);
    if (!els.dialog.open) els.dialog.showModal();
    return;
  }

  if (ext === 'm4a') {
    const audio = el('audio', 'viewer-media');
    audio.src = fileUrl(item, false);
    audio.controls = true;
    els.dialogBody.replaceChildren(audio);
    if (!els.dialog.open) els.dialog.showModal();
    return;
  }

  if (ext === 'mdb') {
    const box = el('div', 'archive-box');
    box.appendChild(el('p', '', 'Бинарная база данных Microsoft Access (.mdb). Браузеры не открывают таблицы .mdb напрямую.'));
    box.appendChild(el('p', '', `Размер файла: ${formatSize(item.file.size)}. Используйте Microsoft Access или Access Database Engine после скачивания.`));
    els.dialogBody.replaceChildren(box);
    if (!els.dialog.open) els.dialog.showModal();
    return;
  }

  els.dialogBody.replaceChildren(el('p', '', 'Загрузка предпросмотра...'));
  if (!els.dialog.open) els.dialog.showModal();

  try {
    if (ext === 'sql' || ext === 'txt') {
      const res = await fetch(fileUrl(item, false));
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      const wrap = document.createElement('div');
      const bar = el('div', 'code-toolbar');
      const copyBtn = el('button', 'btn btn--secondary', 'Копировать код');
      copyBtn.type = 'button';
      copyBtn.addEventListener('click', () => copyText(text, copyBtn));
      bar.appendChild(copyBtn);
      wrap.appendChild(bar);
      wrap.appendChild(el('pre', 'code-viewer', text));
      els.dialogBody.replaceChildren(wrap);
      return;
    }

    if (state.previewsIndex[String(item.id)]) {
      const res = await fetch(`/api/preview/${item.id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const preview = await res.json();
      if (preview.type === 'slides') {
        state.viewerMode = 'slides';
        state.slidePreview = preview;
        state.slidePreview.itemId = item.id;
        state.slideIndex = 0;
        state.showAllSlides = false;
        renderActiveSlideDeck(item.id);
      } else if (preview.type === 'document') {
        renderDocumentPreview(preview, item.id);
      } else if (preview.type === 'spreadsheet') {
        renderSpreadsheetPreview(preview);
      } else if (preview.type === 'archive') {
        renderArchivePreview(preview);
      }
      return;
    }

    els.dialogBody.replaceChildren(el('div', 'archive-box', 'Предпросмотр для этого формата недоступен. Скачайте файл кнопкой выше.'));
  } catch (err) {
    els.dialogBody.replaceChildren(el('div', 'archive-box', `Не удалось загрузить содержимое: ${err.message}`));
  }
}

function togglePhotoZoom(imgEl) {
  const target = imgEl || els.dialogBody.querySelector('.viewer-photo');
  if (!target) return;
  state.photoZoomed = !state.photoZoomed;
  target.classList.toggle('is-zoomed', state.photoZoomed);
  els.dialogZoom.textContent = state.photoZoomed ? 'По экрану' : 'Увеличить';
}

function openPhotoLightbox(index) {
  const list = state.viewerPhotos;
  if (index < 0 || index >= list.length) return;
  const item = list[index];
  if (item.isGif) {
    openItemViewer(item);
    return;
  }

  state.viewerMode = 'photo';
  state.viewerPhotoIndex = index;
  state.photoZoomed = false;
  els.dialogNav.hidden = false;
  els.dialogToggleMode.hidden = true;
  els.dialogZoom.hidden = false;
  els.dialogZoom.textContent = 'Увеличить';

  els.dialogPrev.disabled = index <= 0;
  els.dialogNext.disabled = index >= list.length - 1;
  els.dialogCounter.textContent = `${index + 1} / ${list.length}`;

  els.dialogBadge.textContent = 'ФОТО';
  const tName = (item.topics && item.topics[0]) || 'General';
  els.dialogTitle.textContent = `${item.subject}: ${getTopicLabel(item.subject, tName)}`;
  const captionPrefix = item.text ? `${item.text} | ` : '';
  els.dialogMeta.textContent = `${captionPrefix}${formatSourceSummary(item)}`;
  setDialogSourceControls(item);

  const wrap = document.createElement('div');
  const img = el('img', 'viewer-photo');
  img.src = fileUrl(item, false);
  img.alt = item.text || `Фото ${index + 1}`;
  img.addEventListener('click', () => togglePhotoZoom(img));
  wrap.appendChild(img);

  const ocrText = state.photoOcr[String(item.id)]?.text;
  if (ocrText) {
    const det = document.createElement('details');
    det.className = 'photo-ocr-box';
    const sum = document.createElement('summary');
    sum.className = 'photo-ocr-box__sum';
    sum.appendChild(el('span', '', 'Распознанный текст с фото'));
    const copyBtn = el('button', 'btn btn--ghost btn--sm', 'Копировать текст');
    copyBtn.type = 'button';
    copyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      copyText(ocrText, copyBtn);
    });
    sum.appendChild(copyBtn);
    det.appendChild(sum);
    det.appendChild(buildFormattedEntryBody(ocrText));
    wrap.appendChild(det);
  }

  els.dialogBody.replaceChildren(wrap);

  if (!els.dialog.open) els.dialog.showModal();
}

function resetFilters() {
  state.view = 'all';
  state.subject = 'all';
  state.topic = 'all';
  state.cat = 'all';
  state.q = '';
  state.filesLimit = FILES_PAGE_SIZE;
  state.photosLimit = PHOTOS_PAGE_SIZE;
  render();
}

function bindEvents() {
  els.mobileMenuBtn.addEventListener('click', openSidebar);
  els.sidebarClose.addEventListener('click', closeSidebar);
  els.sidebarBackdrop.addEventListener('click', closeSidebar);
  els.themeSelect.addEventListener('change', () => applyTheme(els.themeSelect.value));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && els.sidebar.classList.contains('is-open')) {
      closeSidebar();
    }
  });

  els.navQuick.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-nav]');
    if (!btn) return;
    const target = btn.dataset.nav;
    state.view = target;
    if (target === 'all' || target === 'conspects') {
      state.subject = 'all';
      state.topic = 'all';
    }
    state.filesLimit = FILES_PAGE_SIZE;
    state.photosLimit = PHOTOS_PAGE_SIZE;
    closeSidebar();
    render();
  });

  els.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.view !== 'conspects') state.view = 'all';
    state.q = els.searchInput.value;
    state.filesLimit = FILES_PAGE_SIZE;
    state.photosLimit = PHOTOS_PAGE_SIZE;
    render();
  });

  els.searchInput.addEventListener('input', () => {
    if (state.view !== 'conspects') state.view = 'all';
    state.q = els.searchInput.value;
    state.filesLimit = FILES_PAGE_SIZE;
    state.photosLimit = PHOTOS_PAGE_SIZE;
    render();
  });

  els.catPills.addEventListener('click', (e) => {
    const pill = e.target.closest('[data-cat]');
    if (!pill) return;
    state.cat = pill.dataset.cat;
    state.filesLimit = FILES_PAGE_SIZE;
    state.photosLimit = PHOTOS_PAGE_SIZE;
    render();
  });

  els.catPills.addEventListener('keydown', (e) => {
    const pills = [...els.catPills.querySelectorAll('[role="tab"]')];
    const current = pills.indexOf(document.activeElement);
    if (current < 0) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = (current + 1) % pills.length;
    else if (e.key === 'ArrowLeft') next = (current - 1 + pills.length) % pills.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = pills.length - 1;
    if (next >= 0) {
      e.preventDefault();
      pills[next].focus();
      state.cat = pills[next].dataset.cat;
      state.filesLimit = FILES_PAGE_SIZE;
      state.photosLimit = PHOTOS_PAGE_SIZE;
      render();
    }
  });

  els.sortSelect.addEventListener('change', () => {
    state.sort = els.sortSelect.value;
    render();
  });

  els.resetBtn.addEventListener('click', resetFilters);
  els.emptyResetBtn.addEventListener('click', resetFilters);
  els.retryBtn.addEventListener('click', loadData);

  els.filesMoreBtn.addEventListener('click', () => {
    state.filesLimit += FILES_PAGE_SIZE;
    render();
  });

  els.photosMoreBtn.addEventListener('click', () => {
    state.photosLimit += PHOTOS_PAGE_SIZE;
    render();
  });

  els.dialogClose.addEventListener('click', () => els.dialog.close());
  els.dialogZoom.addEventListener('click', () => togglePhotoZoom());
  els.dialog.addEventListener('click', (e) => {
    if (e.target === els.dialog) els.dialog.close();
  });

  els.dialogToggleMode.addEventListener('click', () => {
    if (state.viewerMode !== 'slides' || !state.slidePreview) return;
    state.showAllSlides = !state.showAllSlides;
    renderActiveSlideDeck(state.slidePreview.itemId);
  });

  els.dialogPrev.addEventListener('click', () => {
    if (state.viewerMode === 'photo' && state.viewerPhotoIndex > 0) {
      openPhotoLightbox(state.viewerPhotoIndex - 1);
    } else if (state.viewerMode === 'slides' && state.slideIndex > 0) {
      state.slideIndex -= 1;
      renderActiveSlideDeck(state.slidePreview.itemId);
    }
  });

  els.dialogNext.addEventListener('click', () => {
    if (state.viewerMode === 'photo' && state.viewerPhotoIndex < state.viewerPhotos.length - 1) {
      openPhotoLightbox(state.viewerPhotoIndex + 1);
    } else if (state.viewerMode === 'slides' && state.slideIndex < (state.slidePreview?.slides?.length || 0) - 1) {
      state.slideIndex += 1;
      renderActiveSlideDeck(state.slidePreview.itemId);
    }
  });

  els.dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      if (state.viewerMode === 'photo' && state.viewerPhotoIndex > 0) {
        openPhotoLightbox(state.viewerPhotoIndex - 1);
      } else if (state.viewerMode === 'slides' && !state.showAllSlides && state.slideIndex > 0) {
        state.slideIndex -= 1;
        renderActiveSlideDeck(state.slidePreview.itemId);
      }
    } else if (e.key === 'ArrowRight') {
      if (state.viewerMode === 'photo' && state.viewerPhotoIndex >= 0 && state.viewerPhotoIndex < state.viewerPhotos.length - 1) {
        openPhotoLightbox(state.viewerPhotoIndex + 1);
      } else if (state.viewerMode === 'slides' && !state.showAllSlides && state.slideIndex < (state.slidePreview?.slides?.length || 0) - 1) {
        state.slideIndex += 1;
        renderActiveSlideDeck(state.slidePreview.itemId);
      }
    }
  });
}

async function loadData() {
  hideAllMain();
  els.loadingBox.hidden = false;

  try {
    const [itemsRes, dupesRes, prevRes, consRes] = await Promise.all([
      fetch('/api/items'),
      fetch('/api/duplicates'),
      fetch('/api/previews'),
      fetch('/api/conspects'),
    ]);
    if (!itemsRes.ok || !dupesRes.ok) {
      throw new Error('Ошибка чтения каталога');
    }
    state.items = await itemsRes.json();
    state.report = await dupesRes.json();
    state.previewsIndex = prevRes.ok ? await prevRes.json() : {};
    const consPayload = consRes.ok ? await consRes.json() : { conspects: [], photoOcr: {} };
    state.conspects = consPayload.conspects || [];
    state.photoOcr = consPayload.photoOcr || {};
    buildSidebar();
    render();
  } catch {
    hideAllMain();
    els.errorBox.hidden = false;
  }
}

initTheme();
readUrlState();
bindEvents();
loadData();

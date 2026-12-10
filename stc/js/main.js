const SUPPORTED_LANGS = ['zh', 'en', 'ja'];
const STORAGE_KEY = 'stc-lang';

const TRANSLATIONS = {
  zh: {
    'nav.products': '产品陈列',
    'nav.about': '关于',
    'nav.contact': '联系',
    'hero.title': '把想法，<br /><em>做成产品。</em>',
    'hero.lede': '华勤技术软件与评测中心（STC）的自研项目陈列——每一件作品，都从团队自己的工位上诞生。',
    'hero.explore': '浏览自研项目',
    'metrics.products': '自研作品',
    'metrics.langs': '三语陈列',
    'metrics.origin': '全程自研',
    'hero.branding': '华勤技术 STC · 自主研发',
    'projects.title': '自研产品，<br /><em>陈列于此。</em>',
    'projects.lede': '从工位上长出来的作品，每一件都可以点进去体验。',
    'projects.p1Name': '小Q 智能萌宠',
    'projects.p1Desc': '会听、会看、会记、也会陪你玩的桌面智能萌宠。',
    'projects.p1Link': '进入体验 →',
    'projects.p2Name': '全录智伴',
    'projects.p2Desc': '端云协同的轻量化 AI 办公终端，开口即对话、入会即纪要。',
    'projects.p2Link': '进入体验 →',
    'about.title': '一个把想法<br /><em>做进产品的团队。</em>',
    'about.body': 'STC（华勤技术软件与评测中心）负责终端软件研发与质量工程。这里陈列的是团队从想法出发、独立完成设计开发与验证的自研作品——从嵌入式智能终端、语音交互到具身智能。',
    'contact.title': '对作品感兴趣？',
    'contact.body': '团队联系方式将随后补充，暂请通过内部渠道联系。',
    'footer.backTop': '回到顶部 ↑',
  },
  en: {
    'nav.products': 'Projects',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'hero.title': 'From ideas,<br /><em>into products.</em>',
    'hero.lede': 'The self-developed projects showcase of STC (Software & Test Center), Huaqin Technology — every piece here was born on our own desks.',
    'hero.explore': 'Browse the projects',
    'metrics.products': 'In-house works',
    'metrics.langs': 'Trilingual site',
    'metrics.origin': 'Fully self-developed',
    'hero.branding': 'Developed in-house by Huaqin STC',
    'projects.title': 'Self-developed,<br /><em>on display.</em>',
    'projects.lede': 'Works that grew from our desks — every one of them is a click away to explore.',
    'projects.p1Name': 'Small Q · AI Companion',
    'projects.p1Desc': 'A desktop smart pet that listens, sees, remembers, and plays with you.',
    'projects.p1Link': 'Explore →',
    'projects.p2Name': 'AI Office Assistant',
    'projects.p2Desc': 'A lightweight cloud-edge AI office terminal — just speak, and meetings take notes.',
    'projects.p2Link': 'Explore →',
    'about.title': 'A team that turns<br /><em>ideas into products.</em>',
    'about.body': 'STC (Software & Test Center) at Huaqin Technology covers terminal software engineering and quality assurance. Displayed here are works independently designed, built, and verified by the team — from embedded smart devices and voice interaction to embodied intelligence.',
    'contact.title': 'Interested in our work?',
    'contact.body': 'Contact details will be added later. For now, please reach out via internal channels.',
    'footer.backTop': 'Back to top ↑',
  },
  ja: {
    'nav.products': 'プロジェクト',
    'nav.about': 'について',
    'nav.contact': 'お問い合わせ',
    'hero.title': 'アイデアを、<br /><em>製品へと。</em>',
    'hero.lede': '華勤技術ソフトウェア・テストセンター（STC）の自社開発プロジェクト展示——どの作品も、私たちの作業現場から生まれたものです。',
    'hero.explore': 'プロジェクトを見る',
    'metrics.products': '自社開発作品',
    'metrics.langs': '三言語対応',
    'metrics.origin': '完全自社開発',
    'hero.branding': '華勤技術 STC · 自社開発',
    'projects.title': '自社開発、<br /><em>ここに展示。</em>',
    'projects.lede': '作業現場から育った作品——どれもワンクリックで体験できます。',
    'projects.p1Name': '小Q（シャオキュー）· AIコンパニオン',
    'projects.p1Desc': '聞いて、見て、覚えて、一緒に遊ぶデスクトップ知能ペット。',
    'projects.p1Link': '体験する →',
    'projects.p2Name': 'AIオフィスアシスタント',
    'projects.p2Desc': 'クラウド・エッジ協調の軽量AIオフィス端末——話しかければ会議が議事録に。',
    'projects.p2Link': '体験する →',
    'about.title': 'アイデアを製品に<br /><em>組み込むチーム。</em>',
    'about.body': 'STC（華勤技術ソフトウェア・テストセンター）は端末ソフトウェア開発と品質工学を担当しています。ここに展示されているのは、チームがアイデアから出発し、設計・開発・検証まで独立して完成させた自社開発作品です——組込み型スマート端末、音声対話から身体性知能まで。',
    'contact.title': '作品にご興味が？',
    'contact.body': '連絡先は後日追加します。現時点では社内チャネルにてお願いします。',
    'footer.backTop': 'トップへ ↑',
  },
};

const root = document.documentElement;
const languageButtons = [...document.querySelectorAll('[data-lang]')];

function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const dict = TRANSLATIONS[lang];
    if (dict && dict[key]) {
      el.textContent = dict[key];
    }
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    const dict = TRANSLATIONS[lang];
    if (dict && dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  root.setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang);
  document.title = {
    zh: 'STC · 自研项目陈列 | 华勤技术',
    en: 'STC · Self-Developed Projects | Huaqin Technology',
    ja: 'STC · 自社開発プロジェクト | 華勤技術',
  }[lang];
}

function setLanguage(lang, persist = true) {
  applyTranslations(lang);
  languageButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });
  if (persist) {
    localStorage.setItem(STORAGE_KEY, lang);
  }
}

const savedLang = localStorage.getItem(STORAGE_KEY);
const browserLang = (navigator.language || '').toLowerCase();
const initialLang =
  savedLang && SUPPORTED_LANGS.includes(savedLang)
    ? savedLang
    : SUPPORTED_LANGS.find((lang) => browserLang.startsWith(lang)) || 'zh';

languageButtons.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

setLanguage(initialLang, false);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => {
  revealObserver.observe(el);
});
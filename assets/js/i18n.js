const I18N = {
  zh: {
    meta: { title: '刘一翀的个人主页', desc: '华勤技术具身算法工程师，专注于 AIoT 创新硬件产品的开发。' },
    nav: { about: '关于我', experience: '经历', projects: '项目', education: '教育', contact: '联系方式' },
    hero: {
      greeting: '你好，我是',
      name: '刘一翀。',
      typing: ['具身算法工程师', 'AIoT 产品开发者', '保持好奇心的开拓者'],
      education: 'UIUC 计算机科学硕士 | UMass Amherst 计算机科学学士'
    },
    buttons: { read: '了解更多', contact: '联系我' },
    about: {
      intro: '2025 年 12 月毕业于伊利诺伊大学厄巴纳-香槟分校（UIUC），获计算机科学硕士学位，本科毕业于马萨诸塞大学阿默斯特分校，获计算机科学学士学位。现任华勤技术具身算法工程师，从事 AIoT 创新硬件产品开发。',
      stackTitle: '技术栈',
      stack: [
        { label: '编程语言', items: 'C, Java, C++, JavaScript, HTML/CSS, SQL, Python, MATLAB' },
        { label: '数据库', items: 'MySQL, PostgreSQL, MongoDB, Redis' },
        { label: '库', items: 'NumPy, Pandas, Matplotlib' },
        { label: '框架', items: 'React.js, Node.js, Next.js, Bootstrap, Spring Boot, PyTorch' },
        { label: '工具与技术', items: 'Git, Docker, Maven, Postman, VS Code, Linux' }
      ],
    },
    experience: [
      {
        org: '华勤技术',
        url: '',
        role: '具身算法工程师',
        points: [
          '负责 AI 设备产品线从概念到交付的完整流程，包括市场调研、产品定义、硬件选型、软件应用与软硬件集成。',
          '将 AI 助手拓展至更多类型的 AI 设备，落地 AI 办公助手产品。',
          '推进业务拓展与新客户开发（含海外客户），并通过技术展会、行业活动及合作伙伴对接积累行业资源。'
        ],
        skills: 'C, Linux, AIoT',
        date: '2026.03 – 至今 | 中国陕西西安'
      },
      {
        org: '马萨诸塞大学阿默斯特分校 Manning CICS（计算机学院）',
        url: 'https://www.cics.umass.edu/',
        role: '本科课程助教',
        points: [
          '每周两次主持答疑，帮助 200 余名学生理解操作系统核心概念，解决课程项目与 C/C++ 编程问题。',
          '负责作业评分，在线上及每周线下实验课答疑。'
        ],
        skills: '操作系统, C/C++, Linux, VS Code',
        date: '2022.09 – 2023.05 | 美国马萨诸塞州阿默斯特'
      },
      {
        org: 'SciQuel',
        url: 'https://www.sciquel.org/',
        role: '网页开发实习生',
        points: [
          '基于 Next.js 和 React.js 开发 SciQuel 官网，完成首页与文章页的设计与适配。',
          '使用 Git 和 GitHub 管理代码仓库与 Pull Request，负责网站在 Heroku 和 Vercel 上的部署。'
        ],
        skills: 'HTML, CSS, JavaScript, React.js, Next.js, Git, Heroku, Vercel',
        date: '2022.06 – 2022.08 | 美国马萨诸塞州剑桥'
      }
    ],
    projects: [
      {
        group: 'work',
        name: '全录智伴',
        url: 'openvela/',
        desc: '基于 OpenVela 的 AI 办公助手，负责核心功能开发，包括 AI 对话、会议转录和图片智能解析。'
      },
      {
        group: 'personal',
        name: 'Word Scrabble',
        url: 'wordScrabble/',
        desc: '基于 HTML、CSS 和 JavaScript 的拼字游戏。',
        tags: ['HTML', 'CSS', 'JavaScript']
      },
      {
        group: 'personal',
        name: 'WikiTwinkie',
        url: 'https://github.com/YiChong-Liu/Wikitwinkie',
        desc: '基于 TypeScript 和 React 的迷你维基百科，采用微服务架构，支持注册登录、文章编辑和关键词搜索。',
        tags: ['TypeScript', 'React', 'Docker']
      },
      {
        group: 'personal',
        name: 'Rentern',
        url: 'https://github.com/YiChong-Liu/cs326-final-ctrlelite',
        desc: '根据偏好帮助用户寻找室友的全栈网站。',
        tags: ['HTML', 'CSS', 'JavaScript', 'PostgreSQL', 'Heroku']
      },
      {
        group: 'personal',
        name: 'LeetCode',
        url: 'https://github.com/YiChong-Liu/Leetcode',
        desc: '我的 LeetCode 题解合集。',
        tags: ['Java']
      }
    ],
    labels: { degree: '学位', duration: '时间', coursework: '相关课程', cs: '计算机课程', math: '数学课程', accomplishments: '项目详情', skills: '技能与工具' },
    listSep: '：',
    groups: { work: '华勤技术 · 自研项目', personal: '个人项目' },
    contact: { email: '邮箱', github: 'GitHub', linkedin: 'LinkedIn' },
    toggle: 'English',
    education: [
      {
        school: '伊利诺伊大学厄巴纳-香槟分校',
        url: 'https://cs.illinois.edu/',
        degree: '计算机科学硕士',
        date: '2024.08 – 2025.12',
        location: '美国伊利诺伊州厄巴纳',
        cs: '生物信息学导论、社交与信息网络、自然语言处理、Web 编程艺术、文本信息系统、软件工程中的 LLM、云端数据管理',
        math: ''
      },
      {
        school: '马萨诸塞大学阿默斯特分校',
        url: 'https://www.umass.edu/',
        degree: '计算机科学学士',
        date: '2020 – 2023',
        location: '美国马萨诸塞州阿默斯特',
        cs: 'Java 与 C 程序设计、数据结构、算法、程序设计基础、计算机组成原理、数据库原理、Web 程序设计、操作系统、大规模 Web 系统、计算机网络、机器学习、信息系统、搜索引擎、计算机图形学、安卓应用开发',
        math: '微积分、多元微积分、离散数学、线性代数、抽象代数、概率论、常微分方程'
      }
    ]
  },
  en: {
    meta: { title: "Yichong Liu's Homepage", desc: 'Embodied AI Algorithm Engineer at Huaqin Technology, focused on innovative AIoT hardware products.' },
    nav: { about: 'About', experience: 'Experience', projects: 'Projects', education: 'Education', contact: 'Contact' },
    hero: {
      greeting: "Hi, I'm",
      name: 'Yichong Liu.',
      typing: ['Embodied AI Algorithm Engineer', 'AIoT Product Developer', 'Curious Pioneer'],
      education: 'M.S. in Computer Science @UIUC | B.S. in Computer Science @UMass Amherst'
    },
    buttons: { read: 'Read More', contact: 'Contact Me' },
    about: {
      intro: "I received my Master of Computer Science from the University of Illinois Urbana-Champaign (UIUC) in December 2025, and hold a Bachelor of Science in Computer Science from the University of Massachusetts Amherst. I now work as an Embodied AI Algorithm Engineer at Huaqin Technology, developing innovative AIoT hardware products.",
      stackTitle: 'Tech Stack',
      stack: [
        { label: 'Languages:', items: 'C, Java, C++, JavaScript, HTML/CSS, SQL, Python, MATLAB' },
        { label: 'Databases:', items: 'MySQL, PostgreSQL, MongoDB, Redis' },
        { label: 'Libraries:', items: 'NumPy, Pandas, Matplotlib' },
        { label: 'Frameworks:', items: 'React.js, Node.js, Next.js, Bootstrap, Spring Boot, PyTorch' },
        { label: 'Tools & Technologies:', items: 'Git, Docker, Maven, Postman, VS Code, Linux' }
      ]
    },
    experience: [
      {
        org: 'Huaqin Technology',
        url: '',
        role: 'Embodied AI Algorithm Engineer',
        points: [
          'Build an AI device product line from concept to delivery, covering market research, product definition, hardware sourcing, software application and software-hardware integration.',
          'Extend the AI assistant into a broader family of AI devices, with an AI office assistant brought to market.',
          'Drive business development and new client acquisition (including overseas), and build industry connections through technology exhibitions, industry events and partner engagements.'
        ],
        skills: 'C, Linux, AIoT',
        date: 'Mar 2026 – Present | Xi\'an, Shaanxi, China'
      },
      {
        org: 'Manning CICS, UMass Amherst',
        url: 'https://www.cics.umass.edu/',
        role: 'Undergraduate Course Assistant',
        points: [
          'Held office hours twice a week to help 200+ students with core operating system concepts, course projects and coding questions in C/C++.',
          'Graded assignments and answered questions both online and during weekly in-person labs.'
        ],
        skills: 'Operating System, C/C++, Linux, VS Code',
        date: 'Sep 2022 – May 2023 | Amherst, MA, USA'
      },
      {
        org: 'SciQuel',
        url: 'https://www.sciquel.org/',
        role: 'Web Developer Intern',
        points: [
          'Developed the SciQuel website with Next.js and React.js, including the design and responsive layout of the homepage and article pages.',
          'Managed the code repository and pull requests with Git and GitHub, and deployed the site on Heroku and Vercel.'
        ],
        skills: 'HTML, CSS, JavaScript, React.js, Next.js, Git, Heroku, Vercel',
        date: 'Jun 2022 – Aug 2022 | Cambridge, MA, USA'
      }
    ],
    projects: [
      {
        group: 'work',
        name: 'Quanlu Zhiban',
        url: 'openvela/',
        desc: 'An AI office assistant based on OpenVela. Developed its core features, including AI chat, meeting transcription and image analysis.'
      },
      {
        group: 'personal',
        name: 'Word Scrabble',
        url: 'wordScrabble/',
        desc: 'A word game built with vanilla HTML, CSS and JavaScript.',
        tags: ['HTML', 'CSS', 'JavaScript']
      },
      {
        group: 'personal',
        name: 'WikiTwinkie',
        url: 'https://github.com/YiChong-Liu/Wikitwinkie',
        desc: 'A mini Wikipedia web app built with TypeScript and React in a microservice architecture, with user accounts, article editing and keyword search.',
        tags: ['TypeScript', 'React', 'Docker']
      },
      {
        group: 'personal',
        name: 'Rentern',
        url: 'https://github.com/YiChong-Liu/cs326-final-ctrlelite',
        desc: 'A full-stack website that helps people find ideal roommates based on their preferences.',
        tags: ['HTML', 'CSS', 'JavaScript', 'PostgreSQL', 'Heroku']
      },
      {
        group: 'personal',
        name: 'LeetCode',
        url: 'https://github.com/YiChong-Liu/Leetcode',
        desc: 'A collection of my solutions to LeetCode algorithm problems.',
        tags: ['Java']
      }
    ],
    labels: { degree: 'Degree', duration: 'Duration', coursework: 'Relevant Courseworks', cs: 'CS Courses', math: 'Math Courses', accomplishments: 'Accomplishments', skills: 'Skills & Tools' },
    listSep: ': ',
    groups: { work: 'Huaqin Technology · Work Projects', personal: 'Personal Projects' },
    contact: { email: 'Email', github: 'GitHub', linkedin: 'LinkedIn' },
    toggle: '中文',
    education: [
      {
        school: 'University of Illinois Urbana-Champaign',
        url: 'https://cs.illinois.edu/',
        degree: 'Master of Computer Science',
        date: 'Aug 2024 – Dec 2025',
        location: 'Urbana, IL, USA',
        cs: 'Introduction to Bioinformatics, Social and Information Network, Natural Language Processing, The Art of Web Programming, Text Information System, LLM in Software Engineering, Data Management in the Cloud',
        math: ''
      },
      {
        school: 'University of Massachusetts Amherst',
        url: 'https://www.umass.edu/',
        degree: 'Bachelor of Science in Computer Science',
        date: '2020 – 2023',
        location: 'Amherst, MA, USA',
        cs: 'Programming in Java and C, Data Structures, Algorithms, Programming Methodology, Computer System Principles, Database Management, Web Programming, Operating System, Scalable Web Systems, Computer Network, Machine Learning, Information System, Search Engines, Computer Graphics, Mobile Application Development (Android)',
        math: 'Calculus, Multivariate Calculus, Discrete Math, Linear Algebra (and its applications), Abstract Algebra, Probability theory, Ordinary Differential Equations'
      }
    ]
  }
};

const STORAGE_KEY = 'home-language';
const TOGGLE_TEXT = { zh: 'English', en: '中文' };

function get(dict, path) {
  return path.split('.').reduce((obj, key) => (obj ? obj[key] : undefined), dict);
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function link(text, href, className) {
  const node = el(href ? 'a' : 'span', className, text);
  if (href) {
    node.href = href;
    if (/^https?:/.test(href)) {
      node.target = '_blank';
      node.rel = 'noopener';
    }
  }
  return node;
}

function labeled(tag, label, text) {
  const node = el(tag);
  node.appendChild(el('b', '', label));
  node.appendChild(document.createTextNode(text));
  return node;
}

const renderers = {
  stack(dict, target) {
    dict.about.stack.forEach(item => {
      const li = document.createElement('li');
      const b = document.createElement('b');
      b.textContent = item.label + dict.listSep;
      li.appendChild(b);
      li.appendChild(document.createTextNode(item.items));
      target.appendChild(li);
    });
  },
  experience(dict, target) {
    dict.experience.forEach(item => {
      const card = el('div', 'card');
      const content = el('div', 'card-content');
      const head = el('p');
      head.appendChild(link(item.org, item.url, 'teal-text hoverline'));
      content.appendChild(head);
      content.appendChild(el('div', 'role brown-text text-darken-2', item.role));
      const list = el('ul');
      item.points.forEach(text => list.appendChild(el('li', '', text)));
      list.appendChild(labeled('li', dict.labels.skills + ': ', item.skills));
      content.appendChild(list);
      card.appendChild(content);
      const action = el('div', 'card-action');
      action.appendChild(el('span', '', item.date));
      card.appendChild(action);
      target.appendChild(card);
    });
  },
  projects(dict, target) {
    const row = el('div', 'row project-row');
    dict.projects.forEach(item => {
      const col = el('div', 'col s12 m6 l4 project-col');
      const card = el('div', 'card project-card');
      const content = el('div', 'card-content');
      content.appendChild(el('div', 'project-name'));
      content.lastChild.appendChild(link(item.name, item.url, 'teal-text hoverline'));
      content.appendChild(el('p', 'project-desc', item.desc));
      if (item.tags && item.tags.length) {
        content.appendChild(el('p', 'grey-text project-tags', item.tags.join(' · ')));
      }
      card.appendChild(content);
      col.appendChild(card);
      row.appendChild(col);
    });
    target.appendChild(row);
  },
  education(dict, target) {
    dict.education.forEach(item => {
      const col = el('div', 'col s12 m6 l6 education-col');
      const card = el('div', 'card education-card');
      const content = el('div', 'card-content');
      const head = el('div', 'education-head');
      const schoolRow = el('div', 'education-row');
      const school = el('span', 'education-school');
      school.appendChild(link(item.school, item.url, 'teal-text hoverline'));
      schoolRow.appendChild(school);
      schoolRow.appendChild(el('span', 'brown-text education-location', item.location));
      head.appendChild(schoolRow);
      const degreeRow = el('div', 'education-row');
      degreeRow.appendChild(el('span', 'education-degree', item.degree));
      degreeRow.appendChild(el('span', 'education-date', item.date));
      head.appendChild(degreeRow);
      content.appendChild(head);
      if (item.cs || item.math) {
        const wrap = el('div', 'education-coursework');
        wrap.appendChild(el('p', 'education-coursework-title', dict.labels.coursework));
        const addGroup = (label, text) => {
          if (!text) return;
          const group = el('div', 'education-group');
          group.appendChild(el('span', 'education-group-label', label));
          const list = el('div', 'education-course-list');
          text.split('、').join(',').split(',').forEach(course => {
            course = course.trim();
            if (course) list.appendChild(el('span', 'education-course', course));
          });
          group.appendChild(list);
          wrap.appendChild(group);
        };
        addGroup(dict.labels.cs, item.cs);
        addGroup(dict.labels.math, item.math);
        content.appendChild(wrap);
      }
      card.appendChild(content);
      col.appendChild(card);
      target.appendChild(col);
    });
  }
};

function detectLanguage() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (I18N[fromUrl]) return fromUrl;
  const saved = localStorage.getItem(STORAGE_KEY);
  if (I18N[saved]) return saved;
  const browser = (navigator.language || '').toLowerCase();
  return browser ? (browser.startsWith('zh') ? 'zh' : 'en') : 'zh';
}

let currentLang = 'zh';

function applyLanguage(lang) {
  const dict = I18N[lang];
  currentLang = lang;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = dict.meta.title;
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.content = dict.meta.desc;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const text = get(dict, node.dataset.i18n);
    if (text !== undefined) node.textContent = text;
  });
  document.querySelectorAll('[data-list]').forEach(node => {
    node.textContent = '';
    if (renderers[node.dataset.list]) renderers[node.dataset.list](dict, node);
  });
  if (typeof Typed !== 'undefined') startTyping(dict.hero.typing);
  document.querySelectorAll('.lang-toggle').forEach(button => {
    button.textContent = dict.toggle;
  });
  localStorage.setItem(STORAGE_KEY, lang);
}

let typedInstance = null;

function startTyping(words) {
  if (typedInstance) typedInstance.destroy();
  typedInstance = new Typed('[data-typing]', {
    strings: words,
    loop: true,
    typeSpeed: 80,
    backSpeed: 40
  });
}

function switchLanguage(lang) {
  applyLanguage(lang);
  try {
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  } catch (e) {
    return;
  }
}

applyLanguage(detectLanguage());

document.querySelectorAll('.lang-toggle').forEach(button => {
  button.addEventListener('click', () => {
    switchLanguage(currentLang === 'zh' ? 'en' : 'zh');
  });
});
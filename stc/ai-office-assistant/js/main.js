const SUPPORTED_LANGS = ['zh', 'en', 'ja'];
const STORAGE_KEY = 'aoa-lang';

const TRANSLATIONS = {
  zh: {
    'brand.name': '全录智伴',
    'nav.dialog': '对话',
    'nav.meeting': '会议',
    'nav.feishu': '飞书',
    'nav.capture': '智录',
    'nav.technology': '技术',
    'nav.specs': '规格',
    'hero.title': '开口，<br /><em>即办公。</em>',
    'hero.lede': '端云协同的轻量化 AI 办公终端——对话、纪要、拍照解析、飞书协同，装进口袋的完整办公能力。',
    'hero.explore': '探索办公能力',
    'metrics.response': '对话响应',
    'metrics.accuracy': '转录准确率',
    'metrics.languages': '六语全链路',
    'hero.branding': '华勤技术 STC · 自主研发',
    'dialog.title': '说一句，<br /><em>它接住。</em>',
    'dialog.body': '全双工流式交互，说、停、答一气呵成。单条 WebSocket 同时完成识别、对话与合成，空闲期连接常驻，唤醒即响应。',
    'dialog.f1': '三合一模型架构，避免多级调用累积延迟',
    'dialog.f2': 'TTS 按标点分段合成，边合成边播报',
    'dialog.f3': '智能省电调度，流畅与功耗兼顾',
    'meeting.title': '会开完，<br /><em>纪要已成。</em>',
    'meeting.body': '流式识别实时上屏，说话即见。会议结束自动归纳结构化纪要，经飞书 API 直接写入文档——散会即归档，会后零整理。',
    'meeting.f1': '断网纯本地录音，恢复后自动补传转录',
    'meeting.f2': '语种设备端配置，零代码切换六种语言',
    'meeting.f3': '弱网动态调整发送缓冲，内容不丢失',
    'meeting.s1': '「项目本周进入联调阶段……」',
    'meeting.s2': '「测试报告周五前同步给各组。」',
    'meeting.s3': '「预算部分下轮会议单独评审。」',
    'feishu.title': '飞书，<br /><em>读出来也存回去。</em>',
    'feishu.body': '办公信息的统一智能入口——文档说一句就播报，群聊要闻一句话归纳，纪要与解析结果自动归档，信息从采集到沉淀一条链路打通。',
    'feishu.c1': '文档语音播报',
    'feishu.c1d': 'OAuth2 拉取全文 · 要点提炼播报',
    'feishu.c2': '今日消息归纳',
    'feishu.c2d': '指定群聊当日要闻 · 摘要播报',
    'feishu.c3': '群聊机器人',
    'feishu.c3d': '长连接接入群聊 · AI 自动回复',
    'feishu.c4': '纪要与图文归档',
    'feishu.c4d': '会议纪要 · 拍照解析直写文档',
    'feishu.fastRoute': '意图快速路由',
    'feishu.fastRouteD': '本地关键词命中直连飞书 API——不经大模型，响应更快、token 更省',
    'capture.title': '拍一下，<br /><em>五秒得结论。</em>',
    'capture.body': '双板协同采集：主控下发指令，RK3568 驱动摄像头，SPI 高速通道回传。云端多模态分析输出结构化信息，白板要点、名片、纸质文档即刻数字化。',
    'capture.f1': '缩略图秒级预览，原图按需获取',
    'capture.f2': '多轮细节追问，而非一次性问答',
    'capture.f3': '解析结果一键归档飞书文档',
    'capture.n1': '双板采集',
    'capture.n2': '高速回传',
    'capture.n3': '多模态解析',
    'capability.talk': '对话',
    'capability.transcribe': '转录',
    'capability.sync': '协同',
    'capability.capture': '智录',
    'capability.call': '通话',
    'capability.fallback': '降级',
    'capability.title': '一块小屏，<br /><em>一套完整能力。</em>',
    'technology.title': '从说一句话，<br /><em>到办一件事。</em>',
    'technology.body': '本地唤醒、流式识别、云端大模型、流式合成与双板协同由设备端运行时统一编排，连接成一条完整链路。',
    'technology.wake': '自研唤醒模型 · 15KB · 99.1%',
    'technology.asr': '流式多语言识别',
    'technology.llm': '三合一语音对话',
    'technology.tts': '流式分段合成播报',
    'technology.vision': '多模态图文理解',
    'technology.os': '端侧运行时底座',
    'technology.hw': '双板协同架构',
    'specs.title': '小身材，<br /><em>完整规格。</em>',
    'specs.display': '屏幕',
    'specs.soc': '主控',
    'specs.coproc': '协控',
    'specs.wireless': '无线',
    'specs.audio': '音频',
    'specs.language': '语言',
    'specs.os': '系统',
    'outro.title': '办公的下一步，<br /><em>从开口开始。</em>',
    'outro.backTop': '再看一遍 ↑',
    'footer.portal': '返回门户 ←',
  },
  en: {
    'brand.name': 'AI Office Assistant',
    'nav.dialog': 'Dialog',
    'nav.meeting': 'Meeting',
    'nav.feishu': 'Feishu',
    'nav.capture': 'Capture',
    'nav.technology': 'Tech',
    'nav.specs': 'Specs',
    'hero.title': 'Just speak,<br /><em>and work.</em>',
    'hero.lede': 'A lightweight cloud-edge AI office terminal — dialog, minutes, capture analysis, and Feishu sync, all in one pocketable device.',
    'hero.explore': 'Explore the capabilities',
    'metrics.response': 'Dialog response',
    'metrics.accuracy': 'Transcription accuracy',
    'i18n.metrics.languages': 'Six languages',
    'metrics.languages': 'Six languages',
    'hero.branding': 'Developed in-house by Huaqin STC',
    'dialog.title': 'Say it,<br /><em>it catches.</em>',
    'dialog.body': 'Full-duplex streaming interaction — speak, pause, and get answers in one flow. A single WebSocket handles recognition, dialog, and synthesis; the connection stays warm, so it responds the moment you wake it.',
    'dialog.f1': 'Three-in-one model architecture eliminates cumulative latency',
    'dialog.f2': 'TTS synthesized and spoken segment by segment',
    'dialog.f3': 'Smart power scheduling balances fluency and battery',
    'meeting.title': 'Meeting ends,<br /><em>minutes done.</em>',
    'meeting.body': 'Streaming recognition displays in real time. When the meeting ends, structured minutes are generated and written into documents via Feishu API — archive on dismissal, zero post-meeting work.',
    'meeting.f1': 'Pure local recording offline; auto re-transcription when back online',
    'meeting.f2': 'Language configured on device — six languages, zero recompiling',
    'meeting.f3': 'Adaptive buffering under weak networks — nothing is lost',
    'meeting.s1': '"The project enters integration this week..."',
    'meeting.s2': '"Test reports go to each team by Friday."',
    'meeting.s3': '"The budget will be reviewed separately next meeting."',
    'feishu.title': 'Feishu:<br /><em>read out, and written back.</em>',
    'feishu.body': 'The unified intelligent entry for office information — docs read aloud on request, chat digests on demand, minutes and captures auto-archived. One chain from capture to storage.',
    'feishu.c1': 'Doc read-aloud',
    'feishu.c1d': 'OAuth2 full text · key-point briefing',
    'feishu.c2': 'Daily chat digest',
    'feishu.c2d': 'Today\'s highlights of any group chat',
    'feishu.c3': 'Group chat bot',
    'feashu.c3d': 'Long-connection group access · AI auto-reply',
    'feishu.c3d': 'Long-connection group access · AI auto-reply',
    'feishu.c4': 'Minutes & capture archive',
    'feishu.c4d': 'Meeting minutes · photo analysis straight to docs',
    'feishu.fastRoute': 'Intent fast-route',
    'feishu.fastRouteD': 'Local keyword hit goes straight to Feishu API — no LLM round-trip, faster response, fewer tokens',
    'capture.title': 'One shot,<br /><em>answers in five seconds.</em>',
    'capture.body': 'Dual-board capture: the main controller dispatches, RK3568 drives the camera, and images travel back over a 24MHz SPI channel. Cloud multimodal analysis returns structured info — whiteboards, business cards, paper documents, instantly digitized.',
    'capture.f1': 'Thumbnail preview in seconds; full image on demand',
    'capture.f2': 'Multi-round follow-up questions, not one-shot Q&A',
    'capture.f3': 'One-click archive into Feishu documents',
    'capture.n1': 'Dual-board capture',
    'capture.n2': 'Fast transfer',
    'capture.n3': 'Multimodal analysis',
    'capability.talk': 'Dialog',
    'capability.transcribe': 'Transcribe',
    'capability.sync': 'Sync',
    'capability.capture': 'Capture',
    'capability.call': 'Call',
    'capability.fallback': 'Fallback',
    'capability.title': 'One small screen,<br /><em>a full capability set.</em>',
    'technology.title': 'From a sentence,<br /><em>to a task done.</em>',
    'technology.body': 'Local wake-up, streaming recognition, cloud LLM, streaming synthesis, and dual-board capture — orchestrated by the on-device runtime into one complete chain.',
    'technology.wake': 'In-house wake model · 15KB · 99.1%',
    'technology.asr': 'Streaming multilingual recognition',
    'technology.llm': 'Three-in-one voice dialog',
    'technology.tts': 'Streaming segment-by-segment synthesis',
    'technology.vision': 'Multimodal image understanding',
    'technology.os': 'On-device runtime base',
    'technology.hw': 'Dual-board architecture',
    'specs.title': 'Small body,<br /><em>full specs.</em>',
    'specs.display': 'Display',
    'specs.soc': 'Main SoC',
    'specs.coproc': 'Coprocessor',
    'specs.wireless': 'Wireless',
    'specs.audio': 'Audio',
    'specs.language': 'Languages',
    'specs.os': 'OS',
    'outro.title': 'The next step of office work,<br /><em>starts with speaking.</em>',
    'outro.backTop': 'Watch again ↑',
    'footer.portal': '← Back to portal',
  },
  ja: {
    'brand.name': '全録智伴',
    'nav.dialog': '対話',
    'nav.meeting': '会議',
    'nav.feishu': 'Feishu',
    'nav.capture': 'キャプチャ',
    'nav.technology': '技術',
    'nav.specs': '仕様',
    'hero.title': '話しかける、<br /><em>それが仕事。</em>',
    'hero.lede': 'クラウド・エッジ協調の軽量AIオフィス端末——対話、議事録、撮影解析、Feishu連携。ポケットに入る完全なオフィス能力。',
    'hero.explore': '能力を見る',
    'metrics.response': '対話応答',
    'metrics.accuracy': '転写精度',
    'metrics.languages': '六言語対応',
    'hero.branding': '華勤技術 STC · 自社開発',
    'dialog.title': '言えば、<br /><em>受け止める。</em>',
    'dialog.body': '全二重ストリーミング対話——話す・止まる・答えるがひと続き。単一WebSocketで認識・対話・合成を同時にこなし、アイドル時も接続を保持、喚起即応答。',
    'dialog.f1': '三合一モデル構成で遅延の積み重ねを排除',
    'dialog.f2': 'TTSは句点ごとに分段合成・即時再生',
    'dialog.f3': 'スマート省電力スケジューリングで快適さと電池を両立',
    'meeting.title': '会議が終われば、<br /><em>議事録も完成。</em>',
    'meeting.body': 'ストリーミング認識がリアルタイム表示。会議終了後、構造化議事録を自動生成しFeishu APIで直接ドキュメントに書き込み——解散即アーカイブ、会後の整理ゼロ。',
    'meeting.f1': 'オフライン時は純ローカル録音、復帰後に自動再転写',
    'meeting.f2': '言語は端末側設定——六言語を再コンパイルせず切替',
    'meeting.f3': '弱ネット時は送信バッファを動的調整、内容は失われない',
    'meeting.s1': '「プロジェクトは今週結合テストへ……」',
    'meeting.s2': '「テスト報告は金曜までに各チームへ。」',
    'meeting.s3': '「予算は次回会議で別途審査。」',
    'feishu.title': 'Feishu、<br /><em>読み出しも書き戻しも。</em>',
    'feishu.body': 'オフィス情報の統合知的入口——ドキュメントは一言で読み上げ、チャット要約は一言で归纳、議事録と解析結果は自動アーカイブ。収集から蓄積まで一条の経路。',
    'feishu.c1': 'ドキュメント音声読み上げ',
    'feishu.c1d': 'OAuth2全文取得 · 要点抽出して読み上げ',
    'feishu.c2': '本日のメッセージ要約',
    'feishu.c2d': '指定チャットの当日要聞 · 要約読み上げ',
    'feishu.c3': 'グループチャットボット',
    'feishu.c3d': '長期接続でチャット参加 · AI自動返信',
    'feishu.c4': '議事録と画像アーカイブ',
    'feishu.c4d': '会議議事録 · 撮影解析を直接ドキュメント化',
    'feishu.fastRoute': '意図高速ルーティング',
    'feishu.fastRouteD': 'ローカルキーワード命中でFeishu APIへ直結——LLMを経由せず、応答が速くトークンも節約',
    'capture.title': '一枚撮れば、<br /><em>五秒で結論。</em>',
    'capture.body': 'デュアルボード協調キャプチャ：主制御が指令を発し、RK3568がカメラを駆動、SPI高速チャネルで返送。クラウドのマルチモーダル解析が構造化情報を返す——ホワイトボード、名刺、紙資料を即座にデジタル化。',
    'capture.f1': 'サムネイル秒速プレビュー、原画像は必要時に取得',
    'capture.f2': '一回きりでなく複数回の細部追及が可能',
    'capture.f3': '解析結果をワンクリックでFeishuドキュメントへ',
    'capture.n1': 'デュアルボード撮影',
    'capture.n2': '高速転送',
    'capture.n3': 'マルチモーダル解析',
    'capability.talk': '対話',
    'capability.transcribe': '転写',
    'capability.sync': '連携',
    'capability.capture': '撮影',
    'capability.call': '通話',
    'capability.fallback': 'フォールバック',
    'capability.title': '小さな画面に、<br /><em>完全な能力。</em>',
    'technology.title': '一言から、<br /><em>一件の仕事へ。</em>',
    'technology.body': 'ローカル喚起、ストリーミング認識、クラウドLLM、ストリーミング合成とデュアルボード協調——端末ランタイムが全体を統一編成し、一条の完全なチェーンを構成。',
    'technology.wake': '自社開発喚起モデル · 15KB · 99.1%',
    'technology.asr': 'ストリーミング多言語認識',
    'technology.llm': '三合一音声対話',
    'technology.tts': 'ストリーミング分段合成',
    'technology.vision': 'マルチモーダル画像理解',
    'technology.os': '端末ランタイム基盤',
    'technology.hw': 'デュアルボード協調構成',
    'specs.title': '小さな筐体、<br /><em>完全な仕様。</em>',
    'specs.display': '画面',
    'specs.soc': '主制御',
    'specs.coproc': '副制御',
    'specs.wireless': '無線',
    'specs.audio': '音声',
    'specs.language': '言語',
    'specs.os': 'システム',
    'outro.title': 'オフィスの次の一歩は、<br /><em>話しかけることから。</em>',
    'outro.backTop': 'もう一度 ↑',
    'footer.portal': '← ポータルへ戻る',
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
    zh: '全录智伴 · 开口即办公 | 华勤技术 STC',
    en: 'AI Office Assistant | Huaqin STC',
    ja: '全録智伴 · 話しかければ仕事 | 華勤技術 STC',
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
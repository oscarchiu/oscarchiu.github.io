// 中／EN toggle. Chinese lives in the HTML; English replaces it by data-i18n key.
(function () {
  var en = {
    'nav.services': 'Services',
    'nav.work': 'Work',
    'nav.notes': 'Experience',
    'nav.contact': 'Contact',
    'hero.title': 'I build apps,<br>and the web behind them.',
    'hero.lead': 'iOS developer since 2013, also building Flutter apps and Laravel websites and backends. At a health-tech company I take diagnostic apps, their backends and the company websites from first build to launch, and keep them running. My own app LaiSng I built end to end, from the backend to release on iOS and Android.',
    'cta.mail': 'Email me',
    'cta.line': 'Chat on LINE',
    'fact.skill.t': 'Focus',
    'fact.skill.d': 'iOS (Swift, SwiftUI)<br>Flutter, cross-platform<br>Laravel sites and backends',
    'fact.exp.t': 'Experience',
    'fact.exp.d': 'Building iOS since 2013<br>Apps and websites at a health-tech company',
    'fact.work.t': 'Working together',
    'fact.work.d': 'Technical partner for agencies and design studios<br>Taipei, mostly remote',
    'svc.title': 'What I can build for you',
    'svc.1.t': 'iOS apps',
    'svc.1.d': 'New builds, maintenance and redesigns in Swift, UIKit and SwiftUI, including legacy Objective-C codebases.',
    'svc.2.t': 'Flutter, cross-platform',
    'svc.2.d': 'One codebase for iOS and Android, with the same features and screens on both. LaiSng and LoiLiau are built this way.',
    'svc.3.t': 'Websites & backends',
    'svc.3.d': 'Laravel sites, admin panels and APIs for your app; WordPress marketing sites.',
    'svc.4.t': 'Release & maintenance',
    'svc.4.d': 'App Store and Google Play release and review, closed testing, push notifications and crash reporting, plus updates and troubleshooting after launch.',
    'apps.title': 'Work',
    'apps.lai.name': '',
    'apps.lai.d': 'A game library app: games and playtime from Steam, Nintendo, PlayStation and Xbox in one place, sale alerts, and game picks from the player’s own AI.',
    'apps.lai.appstore': '<img src="images/badges/app-store-en-us.svg" alt="Download on the App Store" height="36">',
    'apps.lai.web': 'Web app',
    'apps.lai.android': 'Android beta',
    'apps.lai.link': 'About LaiSng',
    'apps.loi.name': '',
    'apps.loi.d': 'A voice-call app for older people: big buttons, few steps, open it and call family.',
    'apps.loi.appstore': '<img src="images/badges/app-store-en-us.svg" alt="Download on the App Store" height="36">',
    'apps.loi.web': 'Web app',
    'apps.loi.android': 'Android beta',
    'apps.loi.link': 'About LoiLiau',
    'apps.ppe.d': 'A chest physiotherapy guide: illustrated steps and videos for postural drainage and percussion, with a calendar to log daily practice.',
    'apps.pet.name': '',
    'apps.pet.d': 'A LINE MINI App for a pet grooming salon: customers register pets and book inside LINE; the salon logs each visit with photos.',
    'apps.pet.link': 'Open the demo',
    'notes.title': 'Experience',
    'notes.intro': 'At a health-tech company I own several diagnostic apps and the company websites, from development to long-term maintenance.',
    'notes.1': 'Women’s health tracking app: reads ovulation test strips with the phone camera, with Apple Health and Apple Watch wrist temperature. Joined in 2016; sole maintainer since 2020.',
    'notes.2': 'Lipid management app, built from scratch for iPhone plus an iPad edition for clinics: Bluetooth sync with the test meter, an AI food-recognition integration, health reports, family sharing and paid membership.',
    'notes.3': 'Localized releases including Vietnamese, Russian and right-to-left layouts; familiar with App Review rules such as Sign in with Apple and account deletion.',
    'notes.4': 'Mixed Objective-C / Swift codebases: improved step by step, without a full rewrite.',
    'contact.label': 'SESSION — REMOTE FIRST',
    'contact.title': 'Let’s talk about your product.',
    'contact.lead': 'Agencies and design studios looking for an app or backend partner, or teams with a live app that needs someone to take it over: get in touch. We agree on the scope first, then I quote for it.',
    'contact.line': 'LINE'
  };
  var meta = {
    zh: { title: document.title, lang: 'zh-Hant-TW' },
    en: { title: 'Oscar Chiu | App & Web Developer', lang: 'en' }
  };
  var nodes = document.querySelectorAll('[data-i18n]');
  var zh = {};
  nodes.forEach(function (n) { zh[n.dataset.i18n] = n.innerHTML; });

  function apply(lang) {
    var dict = lang === 'en' ? en : zh;
    nodes.forEach(function (n) {
      var v = dict[n.dataset.i18n];
      if (v != null) n.innerHTML = v;
    });
    document.documentElement.lang = meta[lang].lang;
    document.title = meta[lang].title;
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
  }

  var stored = null;
  try { stored = localStorage.getItem('lang'); } catch (e) {}
  var param = new URLSearchParams(location.search).get('lang');
  var initial = param || stored || (/^zh/i.test(navigator.language) ? 'zh' : 'en');
  if (initial === 'en') apply('en');

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.lang);
      try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
    });
  });
})();

// Work shelf: one row that scrolls sideways; arrows appear only when there is more to see.
(function () {
  var shelf = document.querySelector('.shelf');
  var nav = document.querySelector('.shelf-nav');
  if (!shelf || !nav) return;
  var prev = nav.querySelector('.prev'), next = nav.querySelector('.next');
  function update() {
    var max = shelf.scrollWidth - shelf.clientWidth;
    nav.hidden = max <= 4;
    prev.disabled = shelf.scrollLeft <= 4;
    next.disabled = shelf.scrollLeft >= max - 4;
  }
  function go(dir) {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    shelf.scrollBy({ left: dir * shelf.clientWidth * 0.9, behavior: reduce ? 'auto' : 'smooth' });
  }
  prev.addEventListener('click', function () { go(-1); });
  next.addEventListener('click', function () { go(1); });
  shelf.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();

(function () {
  var PLAY_BASE_URL = 'https://play.google.com/store/apps/details?id=com.huseyinkara.curbhop';
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'anid'];

  var copy = {
    en: {
      title: 'Parkix: Bus Jam Traffic Puzzle',
      heroSub: 'Clear the bus jam, match passengers by color, and launch every bus in one smooth chain reaction across 1,000 vibrant 3D levels.',
      ctaPlay: 'Get it on Google Play',
      ctaPrivacy: 'Privacy Policy',
      featuresTitle: 'Highlights',
      f1Title: '1,000+ Clever Levels',
      f1Desc: 'Smooth coffee-break starters grow into brain-teasing jams with mystery vehicles, locks, and two-way tunnels.',
      f2Title: '7 Vibrant 3D Worlds',
      f2Desc: 'Journey from the Airport Hub and Coastal Marina to the Island Pier, Night Metropolis, Alpine Station, Autumn Boulevard, and Canyon Oasis.',
      f3Title: '4 Rescue Boosters',
      f3Desc: 'Airlift any blocked vehicle with the Helicopter, Shuffle colors, bring VIP passengers forward, or Undo your last move.',
      f4Title: 'Daily Rush Time & Offline Play',
      f4Desc: 'Race the clock on the daily verified leaderboard or relax offline anytime with one-hand controls and colorblind-friendly shapes.',
      support: 'Support: h.kara95@gmail.com',
      privacy: 'Privacy Policy',
      del: 'Data Deletion',
      copy: '© 2026 Parkix',
      redirecting: 'Opening Google Play… If nothing happens, tap the button below.'
    },
    tr: {
      title: 'Parkix: Otobüs Trafik Bulmaca',
      heroSub: 'Otobüs trafiğini aç, yolcuları renklerine göre eşle ve 1.000 canlı 3D bölümde bütün otobüsleri tek hamlede yola çıkar.',
      ctaPlay: "Google Play'de İndir",
      ctaPrivacy: 'Gizlilik Politikası',
      featuresTitle: 'Öne Çıkanlar',
      f1Title: '1.000+ Akıl Yoran Bölüm',
      f1Desc: 'Kahve molasında kolayca başla; ilerledikçe gizemli araçlar, kilitler ve çift yönlü tünellerle dolu bulmacaları çöz.',
      f2Title: '7 Canlı 3D Dünya',
      f2Desc: 'Modern Havalimanı ve Yat Marinasından Ada İskelesi, Gece Metropolü, Alpler Kış Garı, Sonbahar Bulvarı ve Kanyon Vahasına uzan.',
      f3Title: '4 Kurtarıcı Güçlendirici',
      f3Desc: 'Helikopterle istediğin aracı havadan perona indir, Karıştır ile renkleri yenile, VIP yolcuları öne çek ya da son hamleni Geri Al.',
      f4Title: 'Günlük Rush Time ve İnternetsiz Oyun',
      f4Desc: 'Günlük doğrulanmış sıralamada zamana karşı yarış ya da tek elle, renk körlüğü dostu şekillerle her yerde internetsiz oyna.',
      support: 'Destek: h.kara95@gmail.com',
      privacy: 'Gizlilik Politikası',
      del: 'Veri Silme',
      copy: '© 2026 Parkix',
      redirecting: 'Google Play açılıyor… Yönlendirme başlamazsa aşağıdaki butona dokun.'
    }
  };

  /**
   * Builds a Google Play Store URL that preserves campaign attribution
   * via Google Play's standard URL-encoded `referrer` parameter.
   */
  function buildAttributedPlayUrl(params) {
    var explicitReferrer = (params.get('referrer') || '').trim();
    if (explicitReferrer) {
      return PLAY_BASE_URL + '&referrer=' + encodeURIComponent(explicitReferrer);
    }

    var referrerParts = [];
    for (var i = 0; i < UTM_KEYS.length; i++) {
      var key = UTM_KEYS[i];
      var raw = params.get(key);
      if (raw && raw.trim()) {
        referrerParts.push(encodeURIComponent(key) + '=' + encodeURIComponent(raw.trim()));
      }
    }

    if (referrerParts.length === 0) {
      return PLAY_BASE_URL;
    }

    return PLAY_BASE_URL + '&referrer=' + encodeURIComponent(referrerParts.join('&'));
  }

  function applyLang(lang) {
    var c = copy[lang] || copy.en;
    document.documentElement.lang = lang;
    document.title = c.title;
    document.getElementById('hero-title').textContent = c.title;
    document.getElementById('hero-sub').textContent = c.heroSub;
    document.getElementById('cta-play').textContent = c.ctaPlay;
    document.getElementById('cta-privacy').textContent = c.ctaPrivacy;
    document.getElementById('features-title').textContent = c.featuresTitle;
    document.getElementById('f1-title').textContent = c.f1Title;
    document.getElementById('f1-desc').textContent = c.f1Desc;
    document.getElementById('f2-title').textContent = c.f2Title;
    document.getElementById('f2-desc').textContent = c.f2Desc;
    document.getElementById('f3-title').textContent = c.f3Title;
    document.getElementById('f3-desc').textContent = c.f3Desc;
    document.getElementById('f4-title').textContent = c.f4Title;
    document.getElementById('f4-desc').textContent = c.f4Desc;
    document.getElementById('link-support').textContent = c.support;
    document.getElementById('link-privacy').textContent = c.privacy;
    document.getElementById('link-delete').textContent = c.del;
    document.getElementById('copyright').textContent = c.copy;

    var redirectText = document.getElementById('redirect-text');
    if (redirectText) {
      redirectText.textContent = c.redirecting;
    }

    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    document.getElementById('btn-tr').classList.toggle('active', lang === 'tr');
  }

  var params = new URLSearchParams(window.location.search);
  var playUrl = buildAttributedPlayUrl(params);
  var playLink = document.getElementById('cta-play-link');
  if (playLink) {
    playLink.href = playUrl;
  }

  document.getElementById('btn-en').addEventListener('click', function () { applyLang('en'); });
  document.getElementById('btn-tr').addEventListener('click', function () { applyLang('tr'); });

  var forcedLang = (params.get('lang') || '').toLowerCase();
  var pageDefault = (document.body.getAttribute('data-default-lang') || 'auto').toLowerCase();
  var initialLang;
  if (forcedLang === 'tr' || forcedLang === 'en') {
    initialLang = forcedLang;
  } else if (pageDefault === 'tr') {
    initialLang = 'tr';
  } else {
    var browserLang = (navigator.language || 'en').toLowerCase();
    initialLang = browserLang.startsWith('tr') ? 'tr' : 'en';
  }
  applyLang(initialLang);

  // Instant Play Store redirect when `?go=play` (or `?go=1` / `?redirect=play`) is passed
  var goParam = (params.get('go') || '').toLowerCase();
  var redirectParam = (params.get('redirect') || '').toLowerCase();
  if (goParam === 'play' || goParam === '1' || redirectParam === 'play') {
    var banner = document.getElementById('redirect-banner');
    if (banner) {
      banner.classList.add('visible');
    }
    window.location.replace(playUrl);
  }
})();

// Picks the visitor's language and fills the language menu.
// Location comes from the device's time zone, so nothing is sent to anyone.
(function () {
  var SITE = 'https://protocolanomaly.github.io', OWN = {"en":"English","it":"Italiano","de":"Deutsch","es":"Español","fr":"Français","pt":"Português","nl":"Nederlands","pl":"Polski","tr":"Türkçe","ru":"Русский","ar":"العربية","id":"Bahasa Indonesia","vi":"Tiếng Việt","ja":"日本語","ko":"한국어","zh":"简体中文"}, MORE = {"af":"Afrikaans","az":"Azərbaycan","jw":"Basa Jawa","su":"Basa Sunda","bs":"Bosanski","ca":"Català","ceb":"Cebuano","cs":"Čeština","sn":"ChiShona","cy":"Cymraeg","da":"Dansk","yo":"Èdè Yorùbá","et":"Eesti","eo":"Esperanto","eu":"Euskara","tl":"Filipino","ga":"Gaeilge","sm":"Gagana Samoa","gd":"Gàidhlig","gl":"Galego","ha":"Hausa","hr":"Hrvatski","ig":"Igbo","rw":"Ikinyarwanda","xh":"IsiXhosa","zu":"IsiZulu","is":"Íslenska","sw":"Kiswahili","ku":"Kurdî","lv":"Latviešu","lb":"Lëtzebuergesch","lt":"Lietuvių","ln":"Lingála","hu":"Magyar","mg":"Malagasy","mt":"Malti","mi":"Māori","ms":"Melayu","no":"Norsk","uz":"O‘zbek","ro":"Română","sq":"Shqip","sk":"Slovenčina","sl":"Slovenščina","so":"Soomaali","fi":"Suomi","sv":"Svenska","tk":"Türkmen dili","el":"Ελληνικά","be":"Беларуская","bg":"Български","ky":"Кыргызча","kk":"Қазақ тілі","mk":"Македонски","mn":"Монгол","sr":"Српски","tt":"Татар","tg":"Тоҷикӣ","uk":"Українська","ka":"Ქართული","hy":"Հայերեն","yi":"ייִדיש","he":"עברית","ug":"ئۇيغۇرچە","ur":"اردو","ps":"پښتو","sd":"سنڌي","fa":"فارسی","ti":"ትግርኛ","am":"አማርኛ","ne":"नेपाली","mr":"मराठी","hi":"हिन्दी","as":"অসমীয়া","bn":"বাংলা","pa":"ਪੰਜਾਬੀ","gu":"ગુજરાતી","or":"ଓଡ଼ିଆ","ta":"தமிழ்","te":"తెలుగు","kn":"ಕನ್ನಡ","ml":"മലയാളം","si":"සිංහල","th":"ไทย","lo":"ລາວ","my":"မြန်မာ","km":"ខ្មែរ","zh-TW":"繁體中文"};
  // Languages spoken where each time zone is. Languages without a page of ours are only suggested.
  var ZONES = {
    'it,de': 'Europe/Rome', 'it': 'Europe/San_Marino Europe/Vatican',
    'de': 'Europe/Berlin Europe/Busingen Europe/Vienna Europe/Vaduz', 'de,fr,it': 'Europe/Zurich',
    'fr': 'Europe/Paris Europe/Monaco America/Martinique America/Guadeloupe America/Cayenne Indian/Reunion Pacific/Noumea Pacific/Tahiti Africa/Dakar Africa/Abidjan Africa/Bamako Africa/Ouagadougou Africa/Niamey Africa/Lome Africa/Porto-Novo Africa/Douala Africa/Libreville Africa/Brazzaville Africa/Kinshasa Africa/Lubumbashi Africa/Ndjamena Africa/Bangui',
    'fr,de': 'Europe/Luxembourg', 'nl,fr,de': 'Europe/Brussels', 'nl': 'Europe/Amsterdam America/Paramaribo',
    'es': 'Europe/Madrid Atlantic/Canary Africa/Ceuta America/Mexico_City America/Cancun America/Merida America/Monterrey America/Matamoros America/Chihuahua America/Ciudad_Juarez America/Ojinaga America/Mazatlan America/Bahia_Banderas America/Hermosillo America/Tijuana America/Bogota America/Lima America/Santiago America/Punta_Arenas America/Coyhaique Pacific/Easter America/Buenos_Aires America/Argentina/* America/Caracas America/La_Paz America/Guayaquil Pacific/Galapagos America/Montevideo America/Asuncion America/Costa_Rica America/Panama America/Guatemala America/El_Salvador America/Tegucigalpa America/Managua America/Havana America/Santo_Domingo America/Puerto_Rico',
    'pt': 'Europe/Lisbon Atlantic/Azores Atlantic/Madeira America/Sao_Paulo America/Manaus America/Fortaleza America/Recife America/Bahia America/Belem America/Cuiaba America/Campo_Grande America/Porto_Velho America/Rio_Branco America/Boa_Vista America/Maceio America/Araguaina America/Santarem America/Noronha America/Eirunepe Africa/Luanda Africa/Maputo Africa/Bissau Atlantic/Cape_Verde',
    'pl': 'Europe/Warsaw', 'tr': 'Europe/Istanbul Asia/Istanbul',
    'ru': 'Europe/Moscow Europe/Kaliningrad Europe/Samara Europe/Volgograd Europe/Saratov Europe/Astrakhan Europe/Ulyanovsk Europe/Kirov Europe/Minsk Asia/Yekaterinburg Asia/Omsk Asia/Novosibirsk Asia/Barnaul Asia/Tomsk Asia/Novokuznetsk Asia/Krasnoyarsk Asia/Irkutsk Asia/Chita Asia/Yakutsk Asia/Khandyga Asia/Vladivostok Asia/Ust-Nera Asia/Magadan Asia/Sakhalin Asia/Srednekolymsk Asia/Kamchatka Asia/Anadyr',
    'id': 'Asia/Jakarta Asia/Pontianak Asia/Makassar Asia/Jayapura', 'vi': 'Asia/Ho_Chi_Minh Asia/Saigon',
    'ja': 'Asia/Tokyo', 'ko': 'Asia/Seoul', 'zh': 'Asia/Shanghai Asia/Urumqi Asia/Chongqing Asia/Harbin', 'zh-TW,zh': 'Asia/Taipei Asia/Hong_Kong Asia/Macau',
    'ar': 'Asia/Riyadh Asia/Dubai Asia/Qatar Asia/Kuwait Asia/Bahrain Asia/Muscat Asia/Aden Asia/Baghdad Asia/Amman Asia/Beirut Asia/Damascus Asia/Gaza Asia/Hebron Africa/Cairo Africa/Tripoli Africa/Khartoum Africa/Nouakchott', 'ar,fr': 'Africa/Tunis Africa/Algiers Africa/Casablanca Africa/El_Aaiun',
    'sv': 'Europe/Stockholm', 'no': 'Europe/Oslo', 'da': 'Europe/Copenhagen', 'fi,sv': 'Europe/Helsinki', 'is': 'Atlantic/Reykjavik', 'et': 'Europe/Tallinn', 'lv': 'Europe/Riga', 'lt': 'Europe/Vilnius',
    'cs': 'Europe/Prague', 'sk': 'Europe/Bratislava', 'hu': 'Europe/Budapest', 'ro': 'Europe/Bucharest Europe/Chisinau', 'bg': 'Europe/Sofia', 'el': 'Europe/Athens Asia/Nicosia', 'hr': 'Europe/Zagreb', 'sr': 'Europe/Belgrade Europe/Podgorica', 'bs': 'Europe/Sarajevo', 'sl': 'Europe/Ljubljana', 'mk': 'Europe/Skopje', 'sq': 'Europe/Tirane', 'uk': 'Europe/Kiev Europe/Kyiv', 'mt': 'Europe/Malta',
    'he': 'Asia/Jerusalem', 'fa': 'Asia/Tehran', 'hi': 'Asia/Kolkata Asia/Calcutta', 'ur': 'Asia/Karachi', 'bn': 'Asia/Dhaka', 'ne': 'Asia/Kathmandu Asia/Katmandu', 'si': 'Asia/Colombo', 'th': 'Asia/Bangkok', 'ms': 'Asia/Kuala_Lumpur Asia/Kuching', 'tl': 'Asia/Manila', 'km': 'Asia/Phnom_Penh', 'my': 'Asia/Yangon Asia/Rangoon', 'lo': 'Asia/Vientiane', 'mn': 'Asia/Ulaanbaatar', 'kk': 'Asia/Almaty', 'uz': 'Asia/Tashkent Asia/Samarkand', 'ka': 'Asia/Tbilisi', 'hy': 'Asia/Yerevan', 'az': 'Asia/Baku', 'sw': 'Africa/Nairobi Africa/Dar_es_Salaam', 'am': 'Africa/Addis_Ababa'
  };
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var here = [];
  for (var k in ZONES) if (ZONES[k].split(' ').some(function (z) { return z === tz || (z.slice(-1) === '*' && tz.indexOf(z.slice(0, -1)) === 0); })) here = k.split(',');
  function norm(l) {
    if (/^zh/i.test(l)) return /tw|hk|mo|hant/i.test(l) ? 'zh-TW' : 'zh';
    l = l.toLowerCase().split('-')[0];
    return { nb: 'no', nn: 'no', iw: 'he', 'in': 'id', fil: 'tl' }[l] || l;
  }
  var browser = (navigator.languages && navigator.languages.length ? [].slice.call(navigator.languages) : [navigator.language || 'en']).map(norm);
  function own(l) { return OWN[l]; }
  function first(a, f) { for (var i = 0; i < a.length; i++) if (f(a[i])) return a[i]; }
  // Where they are decides. If several languages are spoken there, their browser breaks the tie.
  var best = first(browser, function (l) { return own(l) && here.indexOf(l) >= 0; }) || first(here, own) || first(browser, own) || 'en';
  var likely = [best].concat(here, browser, 'en').filter(function (l, i, a) { return (OWN[l] || MORE[l]) && a.indexOf(l) === i; });

  var saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  var root = document.documentElement, page = root.getAttribute('data-l'), proxied = /translate\.goog$/.test(location.hostname);
  var inside = document.referrer && document.referrer.indexOf(location.origin + '/') === 0;
  // Only the main address switches by itself. A link to one language always opens that language.
  if (page === 'en' && !proxied && !(inside && !saved)) {
    var go = own(saved) ? saved : best;
    if (go !== 'en') { location.replace(go + '/' + location.hash); return; }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var menu = document.querySelector('.langs');
    if (!menu) return;
    var base = proxied ? SITE + '/' : page === 'en' ? './' : '../';
    function link(l) {
      var a = document.createElement('a');
      a.textContent = OWN[l] || MORE[l]; a.lang = l; a.dir = 'auto';
      if (OWN[l]) { a.href = base + (l === 'en' ? '' : l + '/'); a.setAttribute('data-l', l); }
      else { a.href = 'https://' + SITE.replace(/^https?:\/\//, '').replace(/-/g, '--').replace(/\./g, '-') + '.translate.goog/?_x_tr_sl=en&_x_tr_tl=' + l + '&_x_tr_hl=' + l; a.rel = 'nofollow'; }
      return a;
    }
    if (proxied) [].forEach.call(menu.querySelectorAll('.own a'), function (a) { a.replaceWith(link(a.getAttribute('data-l'))); });
    var sug = menu.querySelector('.sug'), more = menu.querySelector('.more');
    likely.filter(function (l) { return l !== page; }).slice(0, 4).forEach(function (l) { sug.appendChild(link(l)); });
    if (sug.children.length) sug.parentNode.hidden = false;
    Object.keys(MORE).forEach(function (l) { more.appendChild(link(l)); });
    more.parentNode.hidden = false;
    menu.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-l]');
      if (a) try { localStorage.setItem('lang', a.getAttribute('data-l')); } catch (x) {}
    });
    document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });
  });
})();

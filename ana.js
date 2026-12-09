// ana.js — sayfanın giriş noktası.
// Klasik içerik (klasik.js, three.js bağımlılığı YOK) ve 3D hat (hat.js) PARALEL ve birbirinden bağımsız kurulur:
// biri takılsa ya da hata verse öteki çalışır. Sayfa hiçbir zaman kilitli kalmaz: açılış ekranı yalnız 3D
// açılacaksa gösterilir; 3D başarısız olur ya da süre aşımına uğrarsa hatsiz() kilidi kaldırır.
//
// URL: ?hat=0 → 3D'yi hiç yükleme (test / zayıf cihaz).  #/p/<slug>, #projeler vb. → açılış ekranı atlanır.

const $ = (s) => document.querySelector(s);
const URLP = new URLSearchParams(location.search);
const BOLUMLER = ['vakalar', 'projeler', 'yetkinlik', 'kariyer', 'iletisim', 'icerik', 'kimim'];
const derinBag = () => /^#\/p\//.test(location.hash) || BOLUMLER.includes(location.hash.slice(1));
const iz = (ad) => { window.HAT_IZ = window.HAT_IZ || []; window.HAT_IZ.push([ad, Math.round(performance.now())]); };
iz('ana');

function webglVar() {
  try {
    const c = document.createElement('canvas');
    const g = c.getContext('webgl2') || c.getContext('webgl');
    g?.getExtension('WEBGL_lose_context')?.loseContext();   // deneme bağlamını hemen bırak (bağlam sınırı)
    return !!g;
  } catch { return false; }
}

// ---------------------------------------------------------------- 3D kararı (ilk boyamadan önce)
const hatIstegi = URLP.get('hat') !== '0' && webglVar();
if (hatIstegi && !derinBag()) { $('#acilis').hidden = false; document.body.classList.add('kilitli'); }
if (hatIstegi) {   // 3D zinciri tek seferde, paralel indirilsin (yoksa import import'u bekler: şelale)
  for (const h of ['hat.js', '/assets/vendor/three/three.module.min.js', '/assets/vendor/three/three.core.min.js', '/fabrika/js/lib.js',
    '/fabrika/vendor/three/RoomEnvironment.js', '/fabrika/vendor/three/BufferGeometryUtils.js', '/fabrika/js/machines/pompatest.js']) {
    const l = document.createElement('link'); l.rel = 'modulepreload'; l.href = h; document.head.appendChild(l);
  }
}

// ---------------------------------------------------------------- her şeyden önce bağlanan arayüz
function icerigeGec() {
  window.HAT_ATLANDI = true;
  $('#acilis').hidden = true;
  document.body.classList.remove('kilitli');
  ($('#kimim') || $('#icerik'))?.scrollIntoView({ behavior: 'auto' });
  $('#icerik')?.focus({ preventScroll: true });   // odak gizlenen düğmede kalmasın
}
$('#atla')?.addEventListener('click', icerigeGec);

const menuAc = $('#menu-ac');
menuAc?.addEventListener('click', () => {
  const acik = document.body.classList.toggle('menu-acik');
  menuAc.setAttribute('aria-expanded', String(acik));
});
$('#menu')?.addEventListener('click', (e) => {
  if (e.target.closest('a')) { document.body.classList.remove('menu-acik'); menuAc?.setAttribute('aria-expanded', 'false'); }
});

// etkin bölüm + üst şerit görünümü (kaydırmada en çok kare başına bir kez ölçülür)
const menuLink = [...document.querySelectorAll('#menu a[data-bolum]')];
let etkinIstek = 0;
function etkinBolum() {
  etkinIstek = 0;
  const y = innerHeight * 0.35;
  let ad = null;
  for (const a of menuLink) {
    const el = document.getElementById(a.dataset.bolum);
    if (!el || el.hidden) continue;
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) ad = a.dataset.bolum;
  }
  for (const a of menuLink) {
    const e = a.dataset.bolum === ad;
    a.classList.toggle('etkin', e);
    if (e) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }
  const hat = $('#hat');
  const hatta = hat && !hat.hidden && hat.getBoundingClientRect().bottom > 80;
  document.body.classList.toggle('icerikte', !hatta);
}
const etkinPlanla = () => { if (!etkinIstek) etkinIstek = requestAnimationFrame(etkinBolum); };
addEventListener('scroll', etkinPlanla, { passive: true });
addEventListener('resize', etkinPlanla);
etkinBolum();

// saat (sekme gizliyken durur)
const saat = $('#saat');
setInterval(() => { if (saat && !document.hidden) saat.textContent = new Date().toLocaleTimeString('tr-TR'); }, 1000);

// ---------------------------------------------------------------- 3D yok / bozuldu
let hatKapat = null;   // hat.js'in temizlik işlevi
function hatsiz(neden) {
  if (neden) console.warn('[hat] 3D kapalı:', neden);
  try { (hatKapat || window.HAT_KAPAT)?.(); } catch (e) { console.error(e); }
  hatKapat = null; window.HAT_KAPAT = null;
  document.body.classList.add('hatsiz');
  document.body.classList.remove('kilitli', 'hmi-acik', 'calisiyor');
  $('#hat').hidden = true;
  $('#acilis').hidden = true;
  $('#hmi').hidden = true;
  $('#ses').hidden = true;
  delete window.HAT_ISTASYONLAR;
  dispatchEvent(new CustomEvent('hat-hazir'));   // klasik.js "Hatta gör" düğmelerini yeniden değerlendirsin
  for (const a of document.querySelectorAll('#menu a[href="#hat"]')) a.hidden = true;
  const logo = $('.logo');
  if (logo) { logo.href = '#kimim'; logo.querySelector('span')?.remove(); }
  etkinBolum();
}
window.HAT_YOK = hatsiz;   // hat.js bağlam kaybında çağırır

// ---------------------------------------------------------------- iki parça paralel
const klasikIs = (async () => {
  try {
    const { klasikKur } = await import('./klasik.js');
    window.KLASIK = await klasikKur();
  } catch (e) {
    console.error('[klasik]', e);
  }
  iz('klasik-bitti');
  etkinBolum();
})();

const hatIs = (async () => {
  if (URLP.get('hat') === '0') return hatsiz('?hat=0');
  if (!hatIstegi) return hatsiz('WebGL yok');
  try {
    const { hatKur } = await import('./hat.js');
    iz('hat.js-yuklendi');
    hatKapat = await hatKur({ acilisAtla: derinBag() });
  } catch (e) {
    console.error('[hat]', e);
    hatsiz(e?.message || 'yükleme hatası');
  }
})();

await Promise.allSettled([klasikIs, hatIs]);
etkinBolum();

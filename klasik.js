// klasik.js — sayfanın klasik içerik yarısı (3D'siz de tam çalışır).
// Çizer: #kimim #vakalar #projeler #yetkinlik #kariyer #iletisim + altbilgi (main#icerik içine),
// #detay (proje ayrıntısı, #/p/<slug>) ve #isik-kutusu (galeri).
// Sözleşme: tools/SOZLESME.md. İçerik yalnız veri.js + project-details.js'ten gelir; burada metin uydurulmaz.
// Arayüz metinleri METIN.tr / METIN.en içinde. İçerik: TR veri.js + project-details.js; EN veri.en.js +
// project-details.en.js (EN ilk seçildiğinde yüklenir; yoksa içerik Türkçe kalır ve küçük not görünür).

import { VERI as VERI_TR, KISI as KISI_TR, KATEGORI as KATEGORI_TR, KOK, fabrikaUrl, webImg, webVid, webSrcset } from './veri.js';
// etkin dil verisi (veriSec() değiştirir)
let VERI = VERI_TR, KISI = KISI_TR, KATEGORI = KATEGORI_TR;
let EN = null;            // { VERI, KISI, KATEGORI, D } — yüklendiyse
let D_TR = {};            // window.PROJECT_DETAILS

// ------------------------------------------------------------------ arayüz metinleri
const METIN = {
  tr: {
    dil_aria: "Dil: Türkçe. İngilizceye geç",
    en_not: "",
    kimim_no: "00", kimim: "KİMİM", calisiyor: "RUN",
    simdi: "ŞU AN", plaka_ust: "TİP ETİKETİ", plaka_sag: "ELK-ELN MÜH.",
    hakkimda: "HAKKIMDA",
    cv_tr: "CV · TR", cv_en: "CV · EN", linkedin: "LinkedIn ↗", iletisim_btn: "İletişim",
    vakalar_no: "01", vakalar: "ÖNE ÇIKANLAR", vakalar_baslik: "Öne çıkan projeler", vaka: "PROJE", vaka_3d: "SANAL FABRİKA · 3D",
    ne_yaptim: "NE YAPTIM", teknoloji_kisa: "TEKNOLOJİ",
    ayrintilar: "Ayrıntılar →", hatta_gor: "Hatta gör", uc_de_gor: "3D'de gör ↗",
    projeler_no: "02", projeler: "PROJELER", projeler_baslik: "Tüm projeler",
    tumu: "Tümü", beceri: "BECERİ", filtre_kaldir: "Beceri filtresini kaldır", proje_adet: "{n} PROJE",
    sonuc_yok: "Bu filtreyle eşleşen proje yok.",
    yetkinlik_no: "03", yetkinlik: "YETKİNLİK", yetkinlik_baslik: "Yetkinlikler",
    yetkinlik_ipucu: "Bir beceriye tıklayın: o beceriyi kullanan projeler listelenir. Sayı, eşleşen proje adedidir.",
    eslesme_yok: "Projelerde eşleşme yok", beceri_aria: "{s}: {n} projeyi listele",
    kariyer_no: "04", kariyer: "KARİYER", kariyer_baslik: "Kariyer", guncel: "GÜNCEL", maddeler: "Öne çıkan işler ({n})",
    iletisim_no: "05", iletisim: "İLETİŞİM", iletisim_baslik: "İletişim",
    cv_kart_tr: "Özgeçmiş · Türkçe (PDF)", cv_kart_en: "Özgeçmiş · İngilizce (PDF)", fabrika_kart: "SANAL FABRİKA", fabrika_gez: "Sanal fabrikayı gez",
    yukari: "Başa dön ↑",
    // ayrıntı katmanı (eski sitenin sabit metinleri)
    detay_aria: "Proje ayrıntısı", geri: "← Projelere dön", kapat: "Kapat",
    s_ozet: "ÖZET", s_makineler: "MAKİNELER", s_teknoloji: "TEKNOLOJİ", s_one: "ÖNE ÇIKANLAR", s_sonuc: "SONUÇLAR",
    s_video: "VİDEO", s_galeri: "GALERİ", s_sim: "SİMÜLASYON", s_demo: "CANLI DEMO",
    h_teknoloji: "Teknoloji altyapısı", h_one: "Öne çıkanlar", h_video: "Videolar", h_galeri: "Galeri", h_makineler: "Makineler",
    makineler_metin: "Galeri ve videolardaki kodlar (MKN-…) hangi makineye ait olduğunu gösterir. Her makine sanal fabrikada çalışır halde gezilebilir ve kumanda edilebilir.",
    makine_gez: "SANAL FABRİKADA GEZ ↗",
    sim_baslik: "Simülasyon Ortamı", sifre: "GİRİŞ ŞİFRESİ",
    fab_etiket: "◈ SANAL FABRİKA · 3B / VR", fab_model: " — 3B modeli", fab_yayinda: "Fabrika şu an yayında", fab_diger: "Diğer makinelerim sanal fabrikada",
    fab_metin_tek: "Bu projenin kabataslak 3B modeli sanal fabrikada çalışır halde: mekanizmaları izleyebilir, kontrol panelinden kumanda edebilirsiniz. Bilgisayarda, telefonda ya da Quest 2 ile VR'da açılır.",
    fab_metin_cok: "Bu projelerin kabataslak 3B modeli sanal fabrikada çalışır halde: mekanizmaları izleyebilir, kontrol panelinden kumanda edebilirsiniz. Bilgisayarda, telefonda ya da Quest 2 ile VR'da açılır.",
    fab_metin_sf: "Kurulum gerektirmez: bilgisayarda, telefonda ya da Quest 2 tarayıcısında açıp gezebilirsiniz.",
    fab_metin_yok: "Bu projenin 3B modeli yok; sahada kurduğum makinelerin ve Ar-Ge projelerimin çalıştığı sanal fabrikayı tarayıcıda ya da VR'da gezebilirsiniz.",
    fab_gez: "Sanal fabrikada gez", fab_once: "Fabrikada: ", fab_genel: "Sanal fabrikayı gez",
    onceki: "← ÖNCEKİ PROJE", sonraki: "SONRAKİ PROJE →", ilgili: "İlgili projeler",
    lb_ipucu: "← → GEZİN · ESC KAPAT", lb_onceki: "Önceki görsel", lb_sonraki: "Sonraki görsel", lb_ac: "Görseli büyüt",
  },
  en: {
    dil_aria: "Language: English. Switch to Turkish",
    en_not: "Project content in Turkish — English version coming",
    kimim_no: "00", kimim: "WHO I AM", calisiyor: "RUN",
    simdi: "NOW", plaka_ust: "TYPE PLATE", plaka_sag: "EEE ENGINEER",
    hakkimda: "ABOUT",
    cv_tr: "CV · TR", cv_en: "CV · EN", linkedin: "LinkedIn ↗", iletisim_btn: "Contact",
    vakalar_no: "01", vakalar: "FEATURED", vakalar_baslik: "Featured projects", vaka: "PROJECT", vaka_3d: "VIRTUAL FACTORY · 3D",
    ne_yaptim: "WHAT I DID", teknoloji_kisa: "TECHNOLOGY",
    ayrintilar: "Details →", hatta_gor: "See on the line", uc_de_gor: "View in 3D ↗",
    projeler_no: "02", projeler: "PROJECTS", projeler_baslik: "All projects",
    tumu: "All", beceri: "SKILL", filtre_kaldir: "Remove skill filter", proje_adet: "{n} PROJECTS",
    sonuc_yok: "No project matches this filter.",
    yetkinlik_no: "03", yetkinlik: "SKILLS", yetkinlik_baslik: "Skills",
    yetkinlik_ipucu: "Click a skill to list the projects that use it. The number is the count of matching projects.",
    eslesme_yok: "No matching project", beceri_aria: "{s}: list {n} projects",
    kariyer_no: "04", kariyer: "CAREER", kariyer_baslik: "Career", guncel: "CURRENT", maddeler: "Key work ({n})",
    iletisim_no: "05", iletisim: "CONTACT", iletisim_baslik: "Contact",
    cv_kart_tr: "Résumé · Turkish (PDF)", cv_kart_en: "Résumé · English (PDF)", fabrika_kart: "VIRTUAL FACTORY", fabrika_gez: "Tour the virtual factory",
    yukari: "Back to top ↑",
    detay_aria: "Project details", geri: "← Back to projects", kapat: "Close",
    s_ozet: "SUMMARY", s_makineler: "MACHINES", s_teknoloji: "TECHNOLOGY", s_one: "HIGHLIGHTS", s_sonuc: "RESULTS",
    s_video: "VIDEO", s_galeri: "GALLERY", s_sim: "SIMULATION", s_demo: "LIVE DEMO",
    h_teknoloji: "Technology stack", h_one: "Highlights", h_video: "Videos", h_galeri: "Gallery", h_makineler: "Machines",
    makineler_metin: "The codes in the gallery and videos (MKN-…) show which machine they belong to. Every machine can be toured and operated in the virtual factory.",
    makine_gez: "TOUR IN THE VIRTUAL FACTORY ↗",
    sim_baslik: "Simulation environment", sifre: "LOGIN PASSWORD",
    fab_etiket: "◈ VIRTUAL FACTORY · 3D / VR", fab_model: " — 3D model", fab_yayinda: "The factory is live", fab_diger: "My other machines in the virtual factory",
    fab_metin_tek: "A rough 3D model of this project runs in the virtual factory: watch the mechanisms and operate it from its control panel. Opens on desktop, phone or in VR on Quest 2.",
    fab_metin_cok: "Rough 3D models of these projects run in the virtual factory: watch the mechanisms and operate them from their control panels. Opens on desktop, phone or in VR on Quest 2.",
    fab_metin_sf: "No installation needed: open it on a computer, a phone or the Quest 2 browser.",
    fab_metin_yok: "This project has no 3D model; you can tour the virtual factory with the machines and R&D projects I built, in the browser or in VR.",
    fab_gez: "Tour in the virtual factory", fab_once: "In the factory: ", fab_genel: "Tour the virtual factory",
    onceki: "← PREVIOUS PROJECT", sonraki: "NEXT PROJECT →", ilgili: "Related projects",
    lb_ipucu: "← → BROWSE · ESC CLOSE", lb_onceki: "Previous image", lb_sonraki: "Next image", lb_ac: "Enlarge image",
  },
};
const KAT_EN = { iot: "Energy & IoT", robotik: "Robotics", test: "Test systems", otomasyon: "Automation", savunma: "Defence", kisisel: "Personal & R&D" };

let dil = 'tr';
try { if (localStorage.getItem('kk-dil') === 'en') dil = 'en'; } catch {}
const t = (k, v) => {
  let s = METIN[dil]?.[k] ?? METIN.tr[k] ?? k;
  if (v) for (const [a, b] of Object.entries(v)) s = s.replace('{' + a + '}', b);
  return s;
};
const katAd = (k) => (dil === 'en' ? KAT_EN[k] : KATEGORI[k]) || k;

// ------------------------------------------------------------------ yardımcılar
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BUYUK = (s) => String(s ?? '').toLocaleUpperCase('tr');
const iki = (n) => String(n).padStart(2, '0');
const yol = (p) => (/^https?:/i.test(p) ? p : KOK + p);
const azHareket = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };
const otoOynatmaYok = () => {
  if (azHareket()) return true;
  const c = navigator.connection;
  return !!(c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')));
};
// Web sürümü (images/web/…) önce; yüklenemezse data-yedek'teki asıl dosyaya dönülür (yakalayıcı aşağıda).
// srcset: tarayıcı ekran genişliği × piksel oranına göre 480/800/1600 webp'den uygun olanı seçer.
// boyut = CSS'teki gösterim genişliği (sizes). kucuk = 480'lik varyant var (yalnız kart kapakları).
const resim = (src, w, alt, ek = '', { boyut, kucuk = false } = {}) => {
  const ss = webSrcset(src, kucuk);
  const ssAttr = ss && boyut ? ` srcset="${esc(ss.split(', ').map((p) => yol(p)).join(', '))}" sizes="${esc(boyut)}"` : '';
  // ek içinde loading= varsa varsayılan yazılmaz (yinelenen öznitelikte HTML ilkini alır, eager yok sayılırdı)
  const yukleme = /\bloading=/.test(ek) ? '' : ' loading="lazy"';
  return `<img src="${esc(yol(webImg(src, w)))}"${ssAttr} data-yedek="${esc(yol(src))}" alt="${esc(alt)}"${yukleme} decoding="async"${ek}>`;
};
// poster de web sürümünden (images/web/<ad>-800.webp); 200 KB'lık jpg yerine ~40 KB
const video = (v, ek = '') =>
  `<video src="${esc(yol(webVid(v.src)))}" data-yedek="${esc(yol(v.src))}" poster="${esc(yol(webImg(v.poster, 800)))}" muted playsinline preload="none"${ek}></video>`;

const guvenliUrl = (u) => (/^(https?:|mailto:|tel:|#)/i.test(String(u || '')) ? u : '#');
const ANA_BASLIK = document.title;
let PROJE = Object.fromEntries(VERI.projeler.map((p) => [p.slug, p]));
const SIRA = VERI_TR.projeler.map((p) => p.slug);   // sıra iki dilde aynı
const VAKA_SIRA = ['solarbot', 'testing', 'welding', 'pompa-test'];
const VAKA_3D = { solarbot: 'solarbot', testing: 'jetyakit', welding: 'kaynak', 'pompa-test': 'pompatest' };
let D = {}; // etkin dildeki proje ayrıntıları
let linkedin = KISI.iletisim.find((i) => i.k === 'LINKEDIN');
const icd = () => (dil === 'en' && EN ? 'en' : 'tr');   // içerik dili (lang özniteliği)
function veriSec() {
  const en = dil === 'en' && EN;
  VERI = en ? EN.VERI : VERI_TR;
  KISI = en ? EN.KISI : KISI_TR;
  KATEGORI = en ? EN.KATEGORI : KATEGORI_TR;
  // EN ayrıntısında bir proje eksikse TR'si kullanılır
  D = en ? Object.fromEntries(Object.keys(D_TR).map((k) => [k, EN.D[k] || D_TR[k]])) : D_TR;
  PROJE = Object.fromEntries(VERI.projeler.map((p) => [p.slug, p]));
  linkedin = KISI.iletisim.find((i) => /linkedin/i.test(i.href || ''));
}
async function enYukle() {
  if (EN) return true;
  try {
    const [m] = await Promise.all([
      import('./veri.en.js'),
      window.PROJECT_DETAILS_EN ? null : new Promise((ok, hata) => {
        const sc = document.createElement('script');
        sc.src = KOK + 'project-details.en.js';
        const sure = setTimeout(() => hata(new Error('zaman aşımı')), 8000);
        sc.onload = () => { clearTimeout(sure); ok(); };
        sc.onerror = () => { clearTimeout(sure); hata(new Error('project-details.en.js yok')); };
        document.head.appendChild(sc);
      }),
    ]);
    EN = { VERI: m.VERI_EN, KISI: m.KISI_EN, KATEGORI: m.KATEGORI_EN, D: window.PROJECT_DETAILS_EN || {} };
    // beceri adları: EN ad → TR anahtar (eşleşme TR metinden hesaplanır, sıra iki dilde aynı)
    BECERI_EN = {};
    VERI_TR.beceriler.forEach((g, gi) => g.items.forEach((b, bi) => { BECERI_EN[b] = EN.VERI.beceriler[gi]?.items[bi] || b; }));
    return true;
  } catch (e) {
    console.warn('[klasik] İngilizce içerik yüklenemedi, Türkçe kalır:', e.message);
    return false;
  }
}
let BECERI_EN = null;
const beceriAd = (tr) => (dil === 'en' && BECERI_EN ? BECERI_EN[tr] || tr : tr);

function detayYukle() {
  if (window.PROJECT_DETAILS) return Promise.resolve(window.PROJECT_DETAILS);
  // Yanıt hiç gelmezse (asılı istek) içerik sonsuza dek beklemesin: 8 sn sonra ayrıntısız devam edilir.
  return new Promise((ok, hata) => {
    const s = document.createElement('script');
    s.src = KOK + 'project-details.js';
    const sure = setTimeout(() => hata(new Error('project-details.js zaman aşımı')), 8000);
    s.onload = () => { clearTimeout(sure); window.PROJECT_DETAILS ? ok(window.PROJECT_DETAILS) : hata(new Error('PROJECT_DETAILS yok')); };
    s.onerror = () => { clearTimeout(sure); hata(new Error('project-details.js yüklenemedi')); };
    document.head.appendChild(s);
  });
}

// ------------------------------------------------------------------ beceri → proje eşleşmesi
// Şeffaf sezgi (console.debug ile denetlenir):
//  1) Metin küçültülür (tr), Türkçe harfler katlanır (ı→i, ş→s, ğ→g, ü→u, ö→o, ç→c), aksanlar atılır.
//  2) Projenin "samanlığı": başlık + açıklama + etiketler + details.tech maddeleri + summary + body metinleri.
//  3) Beceri "/", "·", "&", "," ve parantezlerden alternatiflere bölünür; ≥3 karakterli bir alternatif samanlıkta
//     bir kelimenin başından itibaren geçiyorsa eşleşir. Kısa alternatifler (≤4 karakter: SAP, Git, UPS, BoM…)
//     yalnız tam kelime olarak aranır. Çok kelimeli alternatifin bütün kelimeleri (≥3) ayrı ayrı geçerse de eşleşir.
//  4) Ya da becerinin ilk kelimesi (≥4 karakter; "Siemens", "Delta", "Modbus", "Flutter") kelime başında geçiyorsa eşleşir.
//     Çok genel ilk kelimeler (GENEL) bu kurala katılmaz.
const katla = (s) => String(s ?? '').toLocaleLowerCase('tr')
  .replace(/ı/g, 'i').replace(/ş/g, 's').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ö/g, 'o').replace(/ç/g, 'c')
  .normalize('NFD').replace(/[̀-ͯ]/g, '');
const GENEL = new Set(['proje', 'teknik', 'takim', 'planli']);
const kacis = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function geciyor(saman, tok) {
  // Her belirteç kelime başında başlamalı ("allen" "challenge" içinde yakalanmasın); ≤4 karakterliler tam kelime.
  const son = tok.length <= 4 ? '(?![a-z0-9])' : '';
  return new RegExp('(^|[^a-z0-9])' + kacis(tok) + son).test(saman);
}
// Çok kelimeli alternatifin bütün kelimeleri (≥3 karakter) ayrı ayrı geçiyorsa da eşleşir ("ABB Robot" ↔ "ABB Kaynak Robotu").
const kelimelerGeciyor = (saman, alt) => {
  const k = alt.split(/[\s-]+/).filter((x) => x.length >= 3);
  return k.length > 1 && !GENEL.has(k[0]) && k.every((x) => geciyor(saman, x));
};
let BECERI_HARITA = null; // beceri -> [slug]
const ELLE_ESLESME = {
  'Arıza Giderme': ['troubleshooting', 'other-machines'],          // "arıza senaryoları" Sanal Fabrika'yı yanlış eşliyordu
  'Pano Yük & Kablo Kesiti': ['pompa-test', 'troubleshooting'],     // pano tasarımı yapılan işler
  'Termografi & Titreşim': ['pompa-test'],                          // titreşim ölçümü yalnız pompa testinde
};
function beceriHaritasi() {
  if (BECERI_HARITA) return BECERI_HARITA;
  const saman = {};
  for (const p of VERI_TR.projeler) {
    const d = D_TR[p.slug] || {};
    const parca = [p.title, p.desc, ...(p.tags || []), d.summary || ''];
    for (const [, ic] of d.tech || []) parca.push(...ic);
    for (const [h, m] of d.body || []) parca.push(h, m);
    saman[p.slug] = katla(parca.join(' \n '));
  }
  const harita = {};
  for (const g of VERI_TR.beceriler) {
    for (const b of g.items) {
      const alt = katla(b).split(/[\/·&,()]/).map((x) => x.trim()).filter((x) => x.length >= 3);
      const ilk = katla(b).split(/[\s\/·&,()-]+/)[0];
      const ilkGecerli = ilk.length >= 4 && !GENEL.has(ilk);
      harita[b] = SIRA.filter((s) => alt.some((a) => geciyor(saman[s], a) || kelimelerGeciyor(saman[s], a)) || (ilkGecerli && geciyor(saman[s], ilk)));
    }
  }
  // elle düzeltilen eşleşmeler (sezgi gevşek kalıyordu; Kaan'ın kararı 2026-12-09)
  for (const [b, sluglar] of Object.entries(ELLE_ESLESME)) if (b in harita) harita[b] = sluglar.filter((x) => SIRA.includes(x));
  BECERI_HARITA = harita;
  const sifir = Object.keys(harita).filter((k) => !harita[k].length);
  console.debug('[klasik] beceri → proje haritası', harita, `\n0 eşleşme (${sifir.length}):`, sifir.join(', '));
  return harita;
}

// ------------------------------------------------------------------ durum
const durum = { kat: 'all', beceri: null };
let acikSlug = null;   // açık ayrıntı
let donusY = null;     // ayrıntı kapanınca dönülecek kaydırma
let donusHash = '';    // ayrıntı açılmadan önceki hash (#/p/ değilse)
let yuklendi = false;
let sonOdak = null;
const isik = { liste: [], i: -1, baslik: '' };

// ------------------------------------------------------------------ bölüm başlığı
function bolumBas(no, etiket, baslik, sag = '') {
  return `<header class="kl-bas kl-rv">
    <div class="kl-bas-ust mono"><span class="kl-bas-no">${esc(no)}</span><span class="kl-bas-et">${esc(etiket)}</span><i></i><span class="kl-bas-sag">${sag}</span></div>
    <h2 class="kl-h2">${esc(baslik)}</h2>
  </header>`;
}
const enNot = () => (dil === 'en' && !EN ? `<p class="kl-en-not mono" lang="en">${esc(t('en_not'))}</p>` : '');

// ------------------------------------------------------------------ #kimim
function kimimHtml() {
  const s = KISI.simdi;
  const [b1, b2, b3] = KISI.hero.baslik;
  return `<section id="kimim" class="kl-bolum kl-kimim" aria-labelledby="kimim-ad">
  <div class="kl-ic kl-kimim-izgara">
    <div class="kl-kimim-sol">
      <p class="kl-durum mono kl-rv"><span class="kl-led" aria-hidden="true"></span>${esc(t('calisiyor'))} · ${esc(t('kimim_no'))} / ${esc(t('kimim'))}</p>
      <p class="kl-dev kl-rv" lang="${icd()}"><span>${esc(b1)}</span> <span>${esc(b2)}</span> <span class="kl-vurgu">${esc(b3)}</span></p>
      <p class="kl-giris kl-rv" lang="${icd()}">${esc(KISI.hero.metin)}</p>
      <div class="kl-simdi kl-rv" lang="${icd()}">
        <div class="kl-simdi-et mono"><span class="kl-led" aria-hidden="true"></span>${esc(t('simdi'))} · ${esc(s.bas)}</div>
        <div class="kl-simdi-rol">${esc(s.rol)}</div>
        <div class="kl-simdi-yer">${esc(s.kurum)} · ${esc(s.birim)}</div>
      </div>
      <div class="kl-cta kl-rv">
        <a class="kl-btn kl-btn-ana" href="${esc(KOK + KISI.cv.tr)}" target="_blank" rel="noopener">${esc(t('cv_tr'))}</a>
        <a class="kl-btn" href="${esc(KOK + KISI.cv.en)}" target="_blank" rel="noopener">${esc(t('cv_en'))}</a>
        ${linkedin ? `<a class="kl-btn" href="${esc(guvenliUrl(linkedin.href))}" target="_blank" rel="noopener">${esc(t('linkedin'))}</a>` : ''}
        <a class="kl-btn kl-btn-sade" href="#iletisim">${esc(t('iletisim_btn'))}</a>
      </div>
    </div>
    <div class="kl-plaka kl-rv" lang="${icd()}">
      <div class="kl-civata" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="kl-plaka-ust mono" lang="${dil}"><span>${esc(t('plaka_ust'))}</span><span>${esc(t('plaka_sag'))}</span></div>
      <h1 id="kimim-ad">${esc(KISI.ad)}</h1>
      <p class="kl-plaka-unvan">${esc(KISI.unvan)}</p>
      <dl>${VERI.bilgiler.map((b) => `<dt>${esc(b.k)}</dt><dd>${esc(b.v)}</dd>`).join('')}</dl>
      <div class="kl-plaka-alt"><div class="kl-barkod" aria-hidden="true"></div><span class="mono">${esc(KISI.konum)}</span></div>
    </div>
  </div>
  <div class="kl-ic kl-hakkimda kl-rv" lang="${icd()}">
    <div class="kl-hakkimda-et mono" lang="${dil}">${esc(t('hakkimda'))}</div>
    ${KISI.hakkimda.map((p) => `<p>${esc(p)}</p>`).join('')}
  </div>
  <div class="kl-ic">${enNot()}</div>
</section>`;
}

// ------------------------------------------------------------------ düğmeler: hatta gör + 3D
const hatVar = (slug) => Array.isArray(window.HAT_ISTASYONLAR) && window.HAT_ISTASYONLAR.includes(slug) && !document.body.classList.contains('hatsiz');
function aksiyonlar(slug, ayrinti = true) {
  const d = D[slug] || {};
  const fab = (d.fabrika || []).filter((f) => f.id);
  return `${ayrinti ? `<a class="kl-btn kl-btn-ana" href="#/p/${esc(slug)}">${esc(t('ayrintilar'))}</a>` : ''}
    <button type="button" class="kl-btn kl-btn-hat" data-hat="${esc(slug)}"${hatVar(slug) ? '' : ' hidden'}><span aria-hidden="true">◉</span> ${esc(t('hatta_gor'))}</button>
    ${fab.map((f) => `<a class="kl-btn kl-btn-sade" href="${esc(fabrikaUrl(f.id))}" target="_blank" rel="noopener" title="${esc(f.ad)}">${esc(t('uc_de_gor'))}${fab.length > 1 ? ` <small lang="${icd()}">${esc(f.ad)}</small>` : ''}</a>`).join('')}`;
}
function hatGuncelle() {
  for (const b of $$('[data-hat]')) b.hidden = !hatVar(b.dataset.hat);
}

// ------------------------------------------------------------------ #vakalar
function metrikHtml(d) {
  if (!d.metrics || !d.metrics.length) return '';
  return `<dl class="kl-metrik">${d.metrics.map(([v, l]) => `<div><dt class="mono">${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
}
function vakalarHtml() {
  const vakalar = VAKA_SIRA.filter((s) => PROJE[s] && D[s]);
  return `<section id="vakalar" class="kl-bolum" aria-labelledby="vakalar-h">
  <div class="kl-ic">
    ${bolumBas(t('vakalar_no'), t('vakalar'), t('vakalar_baslik'), `${iki(vakalar.length)} ${esc(t('vaka'))}`).replace('class="kl-h2"', 'class="kl-h2" id="vakalar-h"')}
    ${vakalar.map((slug, i) => {
      const p = PROJE[slug], d = D[slug];
      const v = (d.videos || [])[0];
      const ne = (d.body || [])[0];
      const tek = (d.tech || []).flatMap(([, ic]) => ic);
      // öne çıkan projelerde Sanal Fabrika'dan kaydedilmiş kısa sessiz 3D döngü (images/fabrika/vaka-<makine>.mp4)
      const m3 = VAKA_3D[slug];
      const medya = m3
        ? `<video src="${esc(yol(`images/fabrika/vaka-${m3}.mp4`))}" poster="${esc(yol(`images/fabrika/vaka-${m3}.webp`))}" muted playsinline loop preload="none" data-oto controls aria-label="${esc(p.title + ' — ' + t('vaka_3d'))}"></video><span class="kl-medya-et mono">◈ ${esc(t('vaka_3d'))}</span>`
        : v
        ? `${video(v, ' loop data-oto controls aria-label="' + esc(p.title + (v.label ? ' — ' + v.label : '')) + '"')}<span class="kl-medya-et mono">▶ ${esc(v.label || '')}</span>`
        : `${resim(p.img, 1600, p.title, '', { boyut: '(max-width: 900px) 92vw, 560px' })}<span class="kl-medya-et mono">${esc((d.gallery || [])[0]?.label?.split('·')[0] || p.badge)}</span>`;
      return `<article class="kl-vaka${i % 2 ? ' ters' : ''}" aria-labelledby="vaka-${esc(slug)}">
        <div class="kl-vaka-medya kl-rv">
          <div class="kl-cerceve"><i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i>${medya}</div>
        </div>
        <div class="kl-vaka-metin kl-rv" lang="${icd()}">
          <p class="kl-vaka-no mono" lang="${dil}">${esc(t('vaka'))} ${iki(i + 1)} · <span lang="${icd()}">${esc(BUYUK(KATEGORI[p.cat]))}</span></p>
          <h3 id="vaka-${esc(slug)}">${esc(p.title)}</h3>
          <p class="kl-vaka-ozet">${esc(d.summary)}</p>
          ${ne ? `<div class="kl-vaka-ne"><div class="kl-mini mono" lang="${dil}">${esc(t('ne_yaptim'))}</div><p>${esc(ne[1])}</p></div>` : ''}
          ${tek.length ? `<ul class="kl-cipler" aria-label="${esc(t('teknoloji_kisa'))}">${tek.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          ${metrikHtml(d)}
          <div class="kl-cta" lang="${dil}">${aksiyonlar(slug)}</div>
        </div>
      </article>`;
    }).join('')}
  </div>
</section>`;
}

// ------------------------------------------------------------------ #projeler
function gorunenProjeler() {
  const h = beceriHaritasi();
  return VERI.projeler.filter((p) =>
    (durum.kat === 'all' || p.cat === durum.kat) && (!durum.beceri || (h[durum.beceri] || []).includes(p.slug)));
}
function kartHtml(p, i) {
  const n = SIRA.indexOf(p.slug) + 1;
  return `<li class="kl-kart-li kl-rv" style="--d:${(i % 3) * 60}ms">
    <a class="kl-kart" href="#/p/${esc(p.slug)}" data-slug="${esc(p.slug)}" lang="${icd()}">
      <div class="kl-kart-resim">${resim(p.img, 800, p.title, '', { boyut: '(max-width: 640px) 92vw, (max-width: 1100px) 46vw, 360px', kucuk: true })}<span class="kl-rozet mono">${esc(p.badge)}</span></div>
      <div class="kl-kart-govde">
        <div class="kl-kart-ust mono"><span>P.${iki(n)}</span><span>${esc(BUYUK(KATEGORI[p.cat]))}</span></div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        <ul class="kl-etiket">${(p.tags || []).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
        <div class="kl-kart-alt"><span class="mono">${esc(p.metric || '')}</span><span class="kl-ok" aria-hidden="true">→</span></div>
      </div>
    </a>
  </li>`;
}
function filtreHtml() {
  const kats = ['all', ...Object.keys(KATEGORI)];
  const say = (k) => (k === 'all' ? VERI.projeler.length : VERI.projeler.filter((p) => p.cat === k).length);
  return `<div class="kl-filtre" role="group" aria-label="${esc(t('projeler'))}">
    ${kats.map((k) => `<button type="button" class="kl-filtre-cip" data-kat="${k}" aria-pressed="${durum.kat === k}">${esc(k === 'all' ? t('tumu') : katAd(k))}<span class="mono">${iki(say(k))}</span></button>`).join('')}
    ${durum.beceri ? `<button type="button" class="kl-filtre-cip kl-beceri-cip" data-beceri-kaldir aria-label="${esc(t('filtre_kaldir'))}: ${esc(beceriAd(durum.beceri))}"><span class="mono">${esc(t('beceri'))}</span> <span lang="${icd()}">${esc(beceriAd(durum.beceri))}</span> <b aria-hidden="true">✕</b></button>` : ''}
  </div>`;
}
function projelerIcHtml() {
  const liste = gorunenProjeler();
  return `${filtreHtml()}
    <p class="kl-adet mono" aria-live="polite">${esc(t('proje_adet', { n: iki(liste.length) }))}</p>
    ${liste.length ? `<ul class="kl-izgara">${liste.map(kartHtml).join('')}</ul>` : `<p class="kl-bos">${esc(t('sonuc_yok'))}</p>`}`;
}
function projelerHtml() {
  return `<section id="projeler" class="kl-bolum" aria-labelledby="projeler-h">
  <div class="kl-ic">
    ${bolumBas(t('projeler_no'), t('projeler'), t('projeler_baslik'), `${iki(VERI.projeler.length)}`).replace('class="kl-h2"', 'class="kl-h2" id="projeler-h"')}
    <div id="kl-projeler-ic">${projelerIcHtml()}</div>
  </div>
</section>`;
}
function projelerGuncelle() {
  const ic = $('#kl-projeler-ic');
  if (!ic) return;
  const a = document.activeElement;
  const odakKat = a?.closest?.('#kl-projeler-ic [data-kat]')?.dataset.kat;
  const odakKaldir = !!a?.closest?.('#kl-projeler-ic [data-beceri-kaldir]');
  ic.innerHTML = projelerIcHtml();
  const hedef = odakKat ? $(`#kl-projeler-ic [data-kat="${odakKat}"]`) : odakKaldir ? $(`#kl-projeler-ic [data-kat="${durum.kat}"]`) : null;
  hedef?.focus({ preventScroll: true });
  // aria-live bölgesi her çizimde yeniden yaratıldığı için okunmayabiliyordu: kalıcı, gizli bir bölgeden duyur
  let canli = document.getElementById('kl-canli');
  if (!canli) { canli = document.createElement('p'); canli.id = 'kl-canli'; canli.className = 'kl-gizli'; canli.setAttribute('aria-live', 'polite'); document.body.appendChild(canli); }
  canli.textContent = $('.kl-adet', ic)?.textContent || '';
  for (const el of $$('.kl-rv', ic)) el.classList.add('gor');
  for (const el of $$('.kl-kart-li', ic)) { el.style.setProperty('--d', Math.min([...el.parentNode.children].indexOf(el), 8) * 45 + 'ms'); el.classList.add('kl-gir'); }
}

// ------------------------------------------------------------------ #yetkinlik
function yetkinlikHtml() {
  const h = beceriHaritasi();
  return `<section id="yetkinlik" class="kl-bolum" aria-labelledby="yetkinlik-h">
  <div class="kl-ic">
    ${bolumBas(t('yetkinlik_no'), t('yetkinlik'), t('yetkinlik_baslik'), `${iki(VERI.beceriler.length)} MOD`).replace('class="kl-h2"', 'class="kl-h2" id="yetkinlik-h"')}
    <p class="kl-ipucu kl-rv">${esc(t('yetkinlik_ipucu'))}</p>
    <div class="kl-moduller">
      ${VERI.beceriler.map((g, gi) => `<div class="kl-modul kl-rv" style="--d:${(gi % 3) * 60}ms" lang="${icd()}">
        <div class="kl-modul-bas mono"><span>MOD.${iki(gi + 1)}</span><span class="kl-modul-led" aria-hidden="true"></span></div>
        <h3>${esc(g.title)}</h3>
        <ul>${VERI_TR.beceriler[gi].items.map((b) => {
          const n = (h[b] || []).length, ad = beceriAd(b);
          return n
            ? `<li><button type="button" class="kl-beceri" data-beceri="${esc(b)}" aria-label="${esc(t('beceri_aria', { s: ad, n }))}"><span>${esc(ad)}</span><span class="mono">${iki(n)}</span></button></li>`
            : `<li><span class="kl-beceri kl-beceri-yok" title="${esc(t('eslesme_yok'))}"><span>${esc(ad)}</span><span class="mono">··</span></span></li>`;
        }).join('')}</ul>
      </div>`).join('')}
    </div>
  </div>
</section>`;
}

// ------------------------------------------------------------------ #kariyer
function kariyerHtml() {
  return `<section id="kariyer" class="kl-bolum" aria-labelledby="kariyer-h">
  <div class="kl-ic">
    ${bolumBas(t('kariyer_no'), t('kariyer'), t('kariyer_baslik')).replace('class="kl-h2"', 'class="kl-h2" id="kariyer-h"')}
    <ol class="kl-zaman">
      ${KISI.kariyer.map((k) => {
        const maddeler = k.maddeler && Array.isArray(VERI[k.maddeler]) ? VERI[k.maddeler] : null;
        return `<li class="kl-zaman-li kl-rv${k.guncel ? ' guncel' : ''}" lang="${icd()}">
          <div class="kl-zaman-tarih mono">${esc(k.tarih)}${k.guncel ? `<span class="kl-guncel" lang="${dil}">${esc(t('guncel'))}</span>` : ''}</div>
          <div class="kl-zaman-nokta" aria-hidden="true"><i></i></div>
          <div class="kl-zaman-icerik">
            <h3>${esc(k.rol)}</h3>
            <p class="kl-zaman-yer">${esc(k.yer)}</p>
            ${k.metin ? `<p>${esc(k.metin)}</p>` : ''}
            ${k.etiketler ? `<ul class="kl-etiket">${k.etiketler.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
            ${maddeler ? `<details class="kl-maddeler"><summary class="mono" lang="${dil}">${esc(t('maddeler', { n: maddeler.length }))}</summary>
              <ul>${maddeler.map((m) => `<li>${esc(m)}</li>`).join('')}</ul></details>` : ''}
          </div>
        </li>`;
      }).join('')}
    </ol>
  </div>
</section>`;
}

// ------------------------------------------------------------------ #iletisim + altbilgi
function iletisimHtml() {
  const kart = (k, v, href, dis, ek = '') => `<a class="kl-ilt-kart kl-rv${ek}" href="${esc(href)}"${dis ? ' target="_blank" rel="noopener"' : ''}>
      <span class="mono">${esc(k)}</span><b>${esc(v)}</b><i aria-hidden="true">→</i></a>`;
  const disMi = (h) => /^https?:/i.test(h);
  return `<section id="iletisim" class="kl-bolum kl-iletisim" aria-labelledby="iletisim-h">
  <div class="kl-ikaz" aria-hidden="true"></div>
  <div class="kl-ic">
    ${bolumBas(t('iletisim_no'), t('iletisim'), t('iletisim_baslik')).replace('class="kl-h2"', 'class="kl-h2" id="iletisim-h"')}
    <p class="kl-giris kl-rv" lang="${icd()}">${esc(KISI.iletisimMetin)}</p>
    <div class="kl-ilt-izgara">
      ${KISI.iletisim.map((i) => kart(i.k, i.v, guvenliUrl(i.href), disMi(i.href))).join('')}
      ${kart('CV · TR', t('cv_kart_tr'), KOK + KISI.cv.tr, true, ' kl-ilt-cv')}
      ${kart('CV · EN', t('cv_kart_en'), KOK + KISI.cv.en, true, ' kl-ilt-cv')}
      ${kart(t('fabrika_kart'), t('fabrika_gez'), fabrikaUrl(''), true, ' kl-ilt-fab')}
    </div>
    <p class="kl-izin" lang="${icd()}">${esc(KISI.izinNotu)}</p>
  </div>
  <footer class="kl-alt">
    <div class="kl-ic kl-alt-ic mono">
      <span>© ${new Date().getFullYear()} ${esc(KISI.ad)}</span>
      <span lang="${icd()}">${esc(KISI.unvan)} · ${esc(KISI.konum)}</span>
      <a href="#kimim">${esc(t('yukari'))}</a>
    </div>
  </footer>
</section>`;
}

// ------------------------------------------------------------------ çizim
function dilDugmesi() {
  const b = $('#dil');
  if (!b) return;
  b.innerHTML = dil === 'tr' ? '<b>TR</b> · EN' : 'TR · <b>EN</b>';
  b.setAttribute('aria-label', t('dil_aria'));
  b.setAttribute('lang', dil);
}
function ciz({ aninda = false } = {}) {
  const main = $('#icerik');
  main.innerHTML = kimimHtml() + vakalarHtml() + projelerHtml() + yetkinlikHtml() + kariyerHtml() + iletisimHtml();
  document.documentElement.lang = dil;
  // üst şerit menüsü index.html'de sabit: dile göre çevir
  const NAV = { hat: ['3D Hat', '3D Line'], vakalar: ['Öne Çıkanlar', 'Featured'], projeler: ['Projeler', 'Projects'],
    yetkinlik: ['Yetkinlik', 'Skills'], kariyer: ['Kariyer', 'Career'], iletisim: ['İletişim', 'Contact'] };
  for (const a of document.querySelectorAll('#menu a[data-bolum]')) { const n = NAV[a.dataset.bolum]; if (n) a.textContent = n[dil === 'en' ? 1 : 0]; }
  const atla = document.getElementById('atla'); if (atla) atla.textContent = dil === 'en' ? 'Skip 3D · go to content →' : "3D'yi atla · doğrudan içeriğe →";
  dilDugmesi();
  hatGuncelle();
  gozlemleriKur(aninda);
}

// ------------------------------------------------------------------ görünürlük animasyonu + video
let revealIO = null, videoIO = null, oynatZaman = null;
const gorunur = new Map();
function gozlemleriKur(aninda) {
  const rv = $$('#icerik .kl-rv, #detay .kl-rv');
  if (revealIO) revealIO.disconnect();
  if (aninda || azHareket() || !('IntersectionObserver' in window)) {
    for (const el of rv) el.classList.add('gor');
  } else {
    document.documentElement.classList.add('kl-anim');
    revealIO = new IntersectionObserver((en) => {
      for (const e of en) if (e.isIntersecting) { e.target.classList.add('gor'); revealIO.unobserve(e.target); }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    for (const el of rv) if (!el.classList.contains('gor')) revealIO.observe(el);
  }
  videolariIzle();
}
// En görünür TEK video oynar (kısa bekleme ile; hızlı kaydırmada her klibi indirmez). Hareket azaltma / veri tasarrufu → oynatma yok.
function videolariIzle() {
  if (!('IntersectionObserver' in window) || otoOynatmaYok()) return;
  if (!videoIO) {
    videoIO = new IntersectionObserver((en) => {
      for (const e of en) {
        if (e.isIntersecting) gorunur.set(e.target, e.intersectionRatio);
        else { gorunur.delete(e.target); if (!e.target.paused) e.target.pause(); }
      }
      oynatmaEsitle();
    }, { threshold: [0.35, 0.6, 0.9] });
  }
  for (const v of $$('video[data-oto]')) if (!v.dataset.izleniyor) { v.dataset.izleniyor = '1'; videoIO.observe(v); }
}
function oynatmaEsitle() {
  let en = null, oran = 0;
  for (const [v, r] of gorunur) {
    if (!v.isConnected) { gorunur.delete(v); continue; }
    if (acikSlug && !v.closest('#detay')) continue;
    if (r > oran) { oran = r; en = v; }
  }
  for (const [v] of gorunur) if (v !== en && !v.paused) v.pause();
  clearTimeout(oynatZaman);
  if (!en || !en.paused) return;
  oynatZaman = setTimeout(() => {
    if (!en.isConnected || !gorunur.has(en)) return;
    en.play()?.catch?.(() => {});
  }, 450);
}

// ------------------------------------------------------------------ ayrıntı katmanı
function detayHtml(slug) {
  const p = PROJE[slug], d = D[slug] || { summary: p.desc };   // project-details.js gelmediyse kart verisiyle
  const idx = SIRA.indexOf(slug);
  const onceki = PROJE[SIRA[(idx - 1 + SIRA.length) % SIRA.length]];
  const sonraki = PROJE[SIRA[(idx + 1) % SIRA.length]];
  let ilgili = VERI.projeler.filter((x) => x.slug !== slug && x.cat === p.cat).slice(0, 3);
  if (!ilgili.length) ilgili = VERI.projeler.filter((x) => x.slug !== slug).slice(0, 3);
  const gal = (d.gallery || []).map((g) => (typeof g === 'string' ? { src: g, label: '' } : g));
  const vid = d.videos || [];
  const mak = d.makineler || [];
  const sim = d.sim && d.sim.links && d.sim.links.length ? d.sim : null;
  const fabVar = !!(d.fabrika && d.fabrika.length && d.fabrika[0].id);
  const fabListe = (d.fabrika && d.fabrika.length ? d.fabrika : [{ id: '', ad: '' }]);

  const bolumler = [['ozet', t('s_ozet')]];
  if (mak.length) bolumler.push(['makineler', t('s_makineler')]);
  bolumler.push(['teknoloji', t('s_teknoloji')], ['one', t('s_one')], ['sonuc', t('s_sonuc')]);
  if (vid.length) bolumler.push(['video', t('s_video')]);
  if (gal.length) bolumler.push(['galeri', t('s_galeri')]);
  if (sim) bolumler.push(['sim', slug === 'sanal-fabrika' ? t('s_demo') : t('s_sim')]);

  return `<div class="kl-d-cubuk">
    <div class="kl-d-cubuk-ic">
      <button type="button" class="kl-d-geri" data-kapat>${esc(t('geri'))}</button>
      <nav class="kl-d-nav mono" aria-label="${esc(t('detay_aria'))}">${bolumler.map(([k, l]) => `<button type="button" data-git="${k}">${esc(l)}</button>`).join('')}</nav>
      <span class="kl-d-rozet mono" lang="${icd()}">${esc(p.badge)}</span>
      <button type="button" class="kl-d-kapat" data-kapat aria-label="${esc(t('kapat'))}">ESC ✕</button>
    </div>
  </div>
  <article class="kl-d-govde" lang="${icd()}">
    <header class="kl-d-bas" data-sec="ozet">
      <p class="kl-d-ust mono">P.${iki(idx + 1)} · ${esc(BUYUK(KATEGORI[p.cat]))}</p>
      <h1 id="kl-d-baslik" tabindex="-1">${esc(p.title)}</h1>
      <p class="kl-d-ozet">${esc(d.summary)}</p>
      <div class="kl-cta" lang="${dil}">${aksiyonlar(slug, false)}</div>
      ${enNot()}
    </header>
    <div class="kl-d-kapak">${resim(p.img, 1600, p.title, ' loading="eager" fetchpriority="high"', { boyut: '(max-width: 1240px) 94vw, 1180px' })}</div>
    ${d.metrics && d.metrics.length ? `<dl class="kl-d-metrik">${d.metrics.map(([v, l]) => `<div><dd>${esc(v)}</dd><dt class="mono">${esc(l)}</dt></div>`).join('')}</dl>` : ''}
    ${mak.length ? '' : `<div class="kl-d-fab">
      <div><div class="kl-mini mono" lang="${dil}">${esc(t('fab_etiket'))}</div>
        <div class="kl-d-fab-bas">${fabVar ? esc(d.fabrika.map((f) => f.ad).join(' · ')) + `<span lang="${dil}">${esc(t('fab_model'))}</span>` : `<span lang="${dil}">${esc(slug === 'sanal-fabrika' ? t('fab_yayinda') : t('fab_diger'))}</span>`}</div>
        <p lang="${dil}">${esc(fabVar ? (d.fabrika.length > 1 ? t('fab_metin_cok') : t('fab_metin_tek')) : (slug === 'sanal-fabrika' ? t('fab_metin_sf') : t('fab_metin_yok')))}</p></div>
      <div class="kl-d-fab-btn">${fabListe.map((f) => `<a class="kl-btn kl-btn-ana" href="${esc(fabrikaUrl(f.id))}" target="_blank" rel="noopener">${esc(f.id ? (d.fabrika.length > 1 ? t('fab_once') + f.ad : t('fab_gez')) : (f.ad || t('fab_genel')))} ↗</a>`).join('')}</div>
    </div>`}
    <div class="kl-d-metin">${(d.body || []).map(([h, m]) => `<section><h2>${esc(h)}</h2><p>${esc(m)}</p></section>`).join('')}</div>
    ${mak.length ? `<section class="kl-d-blok" data-sec="makineler">
      <h2 lang="${dil}">${esc(t('h_makineler'))}</h2><p class="kl-d-not" lang="${dil}">${esc(t('makineler_metin'))}</p>
      <div class="kl-d-makineler">${mak.map((m, i) => `<div class="kl-d-makine">
        <div class="kl-d-makine-bas"><h3>${esc(m.ad)}</h3><span class="mono">${iki(i + 1)}</span></div>
        <p>${esc(m.p)}</p>
        <ul class="kl-etiket">${(m.kod || []).map((k) => `<li>${esc(k)}</li>`).join('')}</ul>
        <a class="mono kl-d-makine-a" href="${esc(fabrikaUrl(m.id))}" target="_blank" rel="noopener" lang="${dil}">${esc(t('makine_gez'))}</a>
      </div>`).join('')}</div></section>` : ''}
    <section class="kl-d-blok" data-sec="teknoloji"><h2 lang="${dil}">${esc(t('h_teknoloji'))}</h2>
      <div class="kl-d-tek">${(d.tech || []).map(([h, ic]) => `<div><h3 class="mono">${esc(h)}</h3><ul class="kl-cipler">${ic.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>
    <section class="kl-d-blok" data-sec="one"><h2 lang="${dil}">${esc(t('h_one'))}</h2>
      <div class="kl-d-one">${(d.highlights || []).map(([h, m], i) => `<div><span class="mono">${iki(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(m)}</p></div>`).join('')}</div></section>
    <section class="kl-d-blok kl-d-sonuc" data-sec="sonuc">${(d.results || []).map(([h, ic]) => `<div><h2>${esc(h)}</h2><ul>${ic.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</section>
    ${vid.length ? `<section class="kl-d-blok" data-sec="video"><h2 lang="${dil}">${esc(t('h_video'))}</h2>
      <div class="kl-d-videolar">${vid.map((v) => `<figure class="kl-d-video" style="--ar:${esc(v.ar || '1.7778')}" data-poster="${esc(yol(webImg(v.poster, 800)))}"${v.ar ? ' data-ar="1"' : ''}>
        ${video(v, ` controls data-oto style="object-fit:${esc(v.fit || 'contain')}" aria-label="${esc(p.title + (v.label ? ' — ' + v.label : ''))}"`)}
        <figcaption class="mono"><span aria-hidden="true">▶</span> ${esc(v.label || '')}</figcaption></figure>`).join('')}</div></section>` : ''}
    ${gal.length ? `<section class="kl-d-blok" data-sec="galeri"><h2 lang="${dil}">${esc(t('h_galeri'))}</h2>
      <div class="kl-d-galeri">${gal.map((g, i) => `<button type="button" class="kl-d-gorsel" data-lb="${i}" aria-label="${esc(t('lb_ac'))}: ${esc(g.label || p.title)}">
        ${resim(g.src, 800, p.title + (g.label ? ' — ' + g.label : ''), '', { boyut: '(max-width: 640px) 46vw, 300px' })}${g.label ? `<span class="mono">${esc(g.label)}</span>` : ''}</button>`).join('')}</div></section>` : ''}
    ${sim ? `<section class="kl-d-blok" data-sec="sim"><h2>${esc(sim.baslik || t('sim_baslik'))}</h2>
      ${sim.intro ? `<p class="kl-d-not">${esc(sim.intro)}</p>` : ''}
      <div class="kl-d-sim">${sim.links.map((l) => `<a href="${esc(guvenliUrl(l.url))}" target="_blank" rel="noopener noreferrer">
        <b><span aria-hidden="true">▶</span> ${esc(l.label)}</b>${l.desc ? `<span>${esc(l.desc)}</span>` : ''}
        <span class="mono">${esc(String(l.url).replace(/^https?:\/\//, '').replace(/\/$/, ''))}</span></a>`).join('')}</div>
      ${''/* simülasyon şifresi bilerek gösterilmez (Kaan'ın kararı 2026-12-09); isteyen iletişimden ister */}
      ${sim.stack && sim.stack.length ? `<ul class="kl-etiket">${sim.stack.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
      ${sim.note ? `<p class="kl-izin">${esc(sim.note)}</p>` : ''}</section>` : ''}
    <p class="kl-izin">${esc(KISI.izinNotu)}</p>
    <nav class="kl-d-sira" aria-label="${esc(t('projeler'))}">
      <a href="#/p/${esc(onceki.slug)}"><span class="mono" lang="${dil}">${esc(t('onceki'))}</span><b>${esc(onceki.title)}</b></a>
      <a href="#/p/${esc(sonraki.slug)}" class="sag"><span class="mono" lang="${dil}">${esc(t('sonraki'))}</span><b>${esc(sonraki.title)}</b></a>
    </nav>
    <section class="kl-d-blok"><h2 lang="${dil}">${esc(t('ilgili'))}</h2>
      <ul class="kl-izgara kl-d-ilgili">${ilgili.map((x, i) => kartHtml(x, i)).join('')}</ul></section>
  </article>`;
}
function videoOranlari(kok) {
  // Posterden en-boy oranı: dikey klipler kutuya sığsın (eski sitedeki ölçüm).
  for (const f of $$('.kl-d-video:not([data-ar])', kok)) {
    const im = new Image();
    im.onload = () => { if (im.naturalWidth && im.naturalHeight) f.style.setProperty('--ar', (im.naturalWidth / im.naturalHeight).toFixed(4)); };
    im.src = f.dataset.poster;
  }
}
function arkaInert(v) { for (const id of ['icerik', 'serit', 'hat']) { const el = document.getElementById(id); if (el) el.inert = v; } }
function detayAc(slug) {
  const kutu = $('#detay');
  const yeni = acikSlug !== slug;
  if (!acikSlug) {
    donusY = yuklendi ? scrollY : null;
    sonOdak = document.activeElement;
  }
  acikSlug = slug;
  document.title = `${PROJE[slug].title} — Kaan Kırşan`;  // senkron: ziyaret sayacı bir tur sonra başlığı okur
  if (yeni || !kutu.childElementCount) {
    isikKapat();
    kutu.innerHTML = detayHtml(slug);
    kutu.setAttribute('role', 'dialog');
    kutu.setAttribute('aria-modal', 'true');
    kutu.setAttribute('aria-labelledby', 'kl-d-baslik');
    videoOranlari(kutu);
    hatGuncelle();
    gozlemleriKur(false);
  }
  kutu.hidden = false;
  document.body.classList.add('detay-acik');
  arkaInert(true);
  if (yeni) {
    kutu.scrollTop = 0;
    requestAnimationFrame(() => $('#kl-d-baslik', kutu)?.focus({ preventScroll: true }));
  }
  oynatmaEsitle();
}
function detayKapat({ sessiz = false } = {}) {
  if (!acikSlug) return;
  const kutu = $('#detay');
  const slug = acikSlug;
  for (const v of $$('video', kutu)) { v.pause(); gorunur.delete(v); videoIO?.unobserve(v); }
  isikKapat();
  kutu.hidden = true;
  kutu.innerHTML = '';
  document.body.classList.remove('detay-acik');
  arkaInert(false);
  document.title = ANA_BASLIK;
  acikSlug = null;
  if (sessiz) return;
  const anlik = (y) => { try { scrollTo({ top: y, behavior: 'instant' }); } catch { scrollTo(0, y); } };
  if (donusY != null) anlik(donusY);
  else $('#projeler')?.scrollIntoView({ behavior: 'instant', block: 'start' });
  donusY = null;
  const hedef = (sonOdak && sonOdak.isConnected && sonOdak !== document.body) ? sonOdak : $(`.kl-kart[data-slug="${slug}"]`);
  hedef?.focus?.({ preventScroll: true });
  oynatmaEsitle();
}
// Kapatma yalnız adresi değiştirir; asıl işi rota() yapar (Geri tuşu da aynı yoldan kapatır).
function kapatIstek() {
  history.replaceState(null, '', location.pathname + location.search + (donusHash || ''));
  rota();
}
function rota() {
  const m = /^#\/p\/([a-z0-9-]+)/i.exec(location.hash || '');
  const slug = m ? m[1].toLowerCase() : null;
  if (slug && PROJE[slug]) {
    if (!acikSlug) donusHash = yuklendi ? (/^#\/p\//.test(oncekiHash) ? '' : oncekiHash) : '#projeler';
    detayAc(slug);
  } else {
    if (slug) history.replaceState(null, '', location.pathname + location.search + (acikSlug ? donusHash : ''));
    detayKapat();
  }
  oncekiHash = location.hash;
}
let oncekiHash = location.hash;

// ------------------------------------------------------------------ ışık kutusu
function isikAc(liste, i, baslik) {
  isik.liste = liste; isik.i = i; isik.baslik = baslik;
  const k = $('#isik-kutusu');
  k.hidden = false;
  k.setAttribute('role', 'dialog');
  k.setAttribute('aria-modal', 'true');
  k.setAttribute('aria-label', baslik);
  $('#detay').inert = true;
  isikCiz();
  $('.kl-lb-kapat', k)?.focus({ preventScroll: true });
}
function isikCiz() {
  const k = $('#isik-kutusu');
  const g = isik.liste[isik.i];
  if (!g) return;
  const n = isik.liste.length;
  const odak = document.activeElement?.closest?.('#isik-kutusu [data-lb-adim]')?.dataset.lbAdim;
  k.innerHTML = `<div class="kl-lb-ust mono"><span lang="${icd()}">${g.label ? esc(g.label) + ' · ' : ''}${isik.i + 1} / ${n}</span>
      <button type="button" class="kl-lb-kapat" data-lb-kapat aria-label="${esc(t('kapat'))}">ESC ✕</button></div>
    <div class="kl-lb-orta">
      <button type="button" class="kl-lb-ok" data-lb-adim="-1" aria-label="${esc(t('lb_onceki'))}">←</button>
      <div class="kl-lb-resim" data-lb-adim="1">${resim(g.src, 1600, isik.baslik + (g.label ? ' — ' + g.label : ''), ' loading="eager"')}</div>
      <button type="button" class="kl-lb-ok" data-lb-adim="1" aria-label="${esc(t('lb_sonraki'))}">→</button>
    </div>
    <div class="kl-lb-alt mono">${esc(t('lb_ipucu'))}</div>`;
  if (odak) $(`#isik-kutusu .kl-lb-ok[data-lb-adim="${odak}"]`)?.focus({ preventScroll: true });
}
function isikAdim(a) {
  const n = isik.liste.length;
  if (!n || isik.i < 0) return;
  isik.i = (isik.i + a + n) % n;
  isikCiz();
}
function isikKapat() {
  const k = $('#isik-kutusu');
  const acikti = isik.i >= 0;
  isik.i = -1;
  if (!k) return;
  k.hidden = true;
  k.innerHTML = '';
  const dk = $('#detay'); if (dk) dk.inert = false;
  if (acikti) $(`#detay [data-lb="${isik.son ?? 0}"]`)?.focus({ preventScroll: true });
}

// ------------------------------------------------------------------ olaylar
function olaylariBagla() {
  // Görsel/video web sürümü yoksa asıl dosya (error olayı kabarmaz → yakalama aşaması).
  document.addEventListener('error', (e) => {
    const el = e.target;
    if (!el || !el.dataset || !el.dataset.yedek) return;
    if (el.tagName === 'IMG' || el.tagName === 'VIDEO') {
      const y = el.dataset.yedek;
      delete el.dataset.yedek;
      el.removeAttribute('srcset'); el.removeAttribute('sizes');   // srcset kalsaydı tarayıcı asıl dosyaya dönmezdi
      el.src = y;
    }
  }, true);

  document.addEventListener('click', (e) => {
    const h = e.target.closest('[data-hat]');
    if (h) {
      const slug = h.dataset.hat;
      if (!hatVar(slug)) { h.hidden = true; return; }
      if (acikSlug) { history.pushState(null, '', location.pathname + location.search + '#hat'); detayKapat({ sessiz: true }); oncekiHash = location.hash; }
      window.dispatchEvent(new CustomEvent('hat-git', { detail: { slug } }));
      const hat = document.getElementById('hat');
      if (hat) { hat.tabIndex = -1; requestAnimationFrame(() => hat.focus({ preventScroll: true })); }
      return;
    }
    const kat = e.target.closest('[data-kat]');
    if (kat) { filtrele({ kat: kat.dataset.kat, beceri: durum.beceri }); return; }
    if (e.target.closest('[data-beceri-kaldir]')) { filtrele({ kat: durum.kat, beceri: null }); return; }
    const bec = e.target.closest('button[data-beceri]');
    if (bec) {
      filtrele({ kat: 'all', beceri: bec.dataset.beceri });
      $('#projeler')?.scrollIntoView({ behavior: azHareket() ? 'instant' : 'smooth', block: 'start' });
      return;
    }
    if (e.target.closest('#detay [data-kapat]')) { kapatIstek(); return; }
    const git = e.target.closest('#detay [data-git]');
    if (git) {
      const el = $(`#detay [data-sec="${git.dataset.git}"]`);
      const kutu = $('#detay');
      if (el) kutu.scrollTo({ top: Math.max(el.getBoundingClientRect().top - kutu.getBoundingClientRect().top + kutu.scrollTop - 80, 0), behavior: azHareket() ? 'instant' : 'smooth' });
      return;
    }
    const lb = e.target.closest('#detay [data-lb]');
    if (lb && acikSlug) {
      const d = D[acikSlug] || {};
      const gal = (d.gallery || []).map((g) => (typeof g === 'string' ? { src: g, label: '' } : g));
      isik.son = +lb.dataset.lb;
      isikAc(gal, +lb.dataset.lb, PROJE[acikSlug].title);
      return;
    }
    if (e.target.closest('#isik-kutusu [data-lb-kapat]')) { isikKapat(); return; }
    const ad = e.target.closest('#isik-kutusu [data-lb-adim]');
    if (ad) { isikAdim(+ad.dataset.lbAdim); return; }
    if (e.target.id === 'isik-kutusu' || e.target.classList?.contains('kl-lb-orta')) { isikKapat(); return; }
    if (e.target.closest('#dil')) { dilDegistir(); return; }
  });
  document.addEventListener('play', (e) => { if (e.target.tagName === 'VIDEO' && e.target.closest('.kl-d-video, .kl-cerceve')) e.target.closest('.kl-cerceve, .kl-d-video').classList.add('oynuyor'); }, true);
  document.addEventListener('pause', (e) => { if (e.target.tagName === 'VIDEO') e.target.closest('.kl-cerceve, .kl-d-video')?.classList.remove('oynuyor'); }, true);

  document.addEventListener('keydown', (e) => {
    if (isik.i >= 0) {
      if (e.key === 'Escape') { e.preventDefault(); isikKapat(); }
      else if (e.key === 'ArrowRight') isikAdim(1);
      else if (e.key === 'ArrowLeft') isikAdim(-1);
      return;
    }
    if (acikSlug && e.key === 'Escape') { e.preventDefault(); kapatIstek(); }
  });

  // Mobilde kaydırarak gezinme
  let x0 = null, y0 = 0;
  const lbk = $('#isik-kutusu');
  lbk.addEventListener('touchstart', (e) => { const t0 = e.changedTouches[0]; x0 = t0.clientX; y0 = t0.clientY; }, { passive: true });
  lbk.addEventListener('touchend', (e) => {
    if (x0 == null) return;
    const t1 = e.changedTouches[0];
    const dx = t1.clientX - x0, dy = t1.clientY - y0;
    x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) isikAdim(dx < 0 ? 1 : -1);
  }, { passive: true });

  addEventListener('hashchange', () => {
    const h = location.hash;
    // Ayrıntı kapalıyken #projeler gibi bölüm çıpaları normal çalışır; #/p/ yönlendirmesi rota()'da.
    if (/^#\/p\//.test(h) || acikSlug) rota();
    else oncekiHash = h;
  });
  addEventListener('popstate', () => { if (/^#\/p\//.test(location.hash) !== !!acikSlug) rota(); });
  addEventListener('hat-hazir', hatGuncelle);
}

// ------------------------------------------------------------------ dil
async function dilDegistir() {
  dil = dil === 'tr' ? 'en' : 'tr';
  if (dil === 'en') await enYukle();
  veriSec();
  dispatchEvent(new CustomEvent('dil-degisti', { detail: { dil } }));   // 3D hat metinleri de çevrilsin
  try { localStorage.setItem('kk-dil', dil); } catch {}
  const y = scrollY;
  const dy = acikSlug ? $('#detay').scrollTop : 0;
  const acikDet = $$('#icerik details').map((d) => d.open);
  ciz({ aninda: true });
  $$('#icerik details').forEach((d, i) => { if (acikDet[i]) d.open = true; });
  if (acikSlug) {
    const s = acikSlug;
    $('#detay').innerHTML = detayHtml(s);
    videoOranlari($('#detay'));
    hatGuncelle();
    gozlemleriKur(true);
    $('#detay').scrollTop = dy;
  }
  if (isik.i >= 0) isikCiz();
  scrollTo(0, y);
  $('#dil')?.focus({ preventScroll: true });
}

// ------------------------------------------------------------------ dışa açık
export function filtrele({ kat = durum.kat, beceri = durum.beceri } = {}) {
  durum.kat = kat === 'all' || KATEGORI[kat] ? kat : 'all';
  durum.beceri = beceri && beceriHaritasi()[beceri] ? beceri : null;
  projelerGuncelle();
}
export function projeAc(slug) {
  if (!PROJE[slug]) return false;
  location.hash = '#/p/' + slug;
  return true;
}

export async function klasikKur() {
  try { D_TR = await detayYukle(); } catch (e) { console.error('[klasik]', e); D_TR = {}; }
  if (dil === 'en') await enYukle();
  veriSec();
  ciz();
  olaylariBagla();
  rota();
  yuklendi = true;
  // Bölümler sonradan çizildiği için soğuk açılışta (#projeler vb.) tarayıcının çıpa atlaması boşa gider.
  const id = (location.hash || '').slice(1);
  if (id && !id.startsWith('/') && document.getElementById(id) && $('#icerik').contains(document.getElementById(id))) {
    requestAnimationFrame(() => document.getElementById(id).scrollIntoView({ behavior: 'instant', block: 'start' }));
  }
  return { projeAc, filtrele };
}

// hat.js — 3D üretim hattı (sayfanın üst bölümü, #hat).
//
// Kaydırma #hat bölümüne göre hesaplanır: kamera konveyör boyunca 5 bölgeyi gezer. Her bölgede öndeki
// istasyon bir proje (HMI'ya tıklanır), arkada aynı kategorinin diğer makineleri loşça çalışır.
// Makineler Sanal Fabrika'nın modülleri (/fabrika/js/machines/<id>.js, create(lib) sözleşmesi) — kopya değil.
//
// Tel kafes → katı: hat boyunca ilerleyen x eşiği (acikX) + arka sıra muafiyeti (ARKA_Z), shader'daki tek discard
// satırıyla (kesmeEkle; three'nin kesme düzlemleri paralel derlemeyle uyumsuz olduğu için kullanılmaz).
// Malzemeler fabrikada önbellekte paylaşıldığı için kopyalanmaz (lambalar vb. bozulmasın); kural tek:
// "x > acikX VE z > ARKA_Z" olan pikseller atılır → arka sıra hep görünür.
//
// Dışa: hatKur({ acilisAtla }) — ana.js çağırır. window.HAT_ISTASYONLAR (slug'lar), 'hat-hazir' ve
// 'hat-git' ({detail:{slug}}) olayları klasik.js ile ortak (SOZLESME.md).

import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/BufferGeometryUtils.js';
import { VERI, KATEGORI, fabrikaUrl } from './veri.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// ------------------------------------------------------------------ makine ayak izleri (fabrika modüllerinden)
// [genişlik X, derinlik Z, merkez kayması x, z] — yerleşim makineler yüklenmeden önce hesaplanabilsin diye.
const IZ = {
  pompatest: [8.0, 4.9, -0.2, -0.45], jetyakit: [6.4, 3.4, 0, 0], vagon: [9.8, 11.8, -1.1, 0.25],
  kaynak: [9.8, 5.2, 0, 0], konveyor: [29.2, 6.6, 0.35, -0.95], pres: [9.8, 5.8, -0.5, 0.7], yangin: [12.6, 4.4, 0, 0.15],
  konteyner: [16, 37, 0, 15.5], sunucu: [24, 9.2, 2, -0.6],
  solarbot: [8.4, 5.8, 0, 0], hedef: [6.2, 4.2, 0, 0], sasi: [16, 6.4, 0, 0],
  earac: [8.4, 5.6, -0.25, -0.15], iha: [9.4, 7.8, -0.1, -0.1], ebisiklet: [9, 7.6, -0.3, -0.2],
  sacpres: [7.4, 4.0, 0.45, 0.2], saft: [5.0, 3.6, 0, 0], fikstur: [8.2, 6.4, 0.4, -1.8], taslama: [5.0, 3.0, 0.15, 0],
  disacma: [3.8, 2.3, -0.1, 0.15], yikama: [8.2, 3.2, 0, 0.3], bigbag: [20, 9.6, 2.1, -0.5], fk1000: [29, 17, 0, 1],
};
const BOLGE_TANIM = [
  { harf: 'A', ad: 'TEST SİSTEMLERİ', ist: { id: 'pompatest', slug: 'pompa-test' }, arka: ['jetyakit', 'vagon'] },
  { harf: 'B', ad: 'OTOMASYON', ist: { id: 'kaynak', slug: 'welding' },
    arka: ['pres', 'yangin', 'sacpres', 'saft', 'taslama', 'disacma'], arka2: ['konveyor', 'fikstur', 'yikama', 'bigbag'] },
  { harf: 'C', ad: 'ENERJİ & IoT', ist: { id: 'konteyner', slug: 'container', ry: Math.PI / 2, z: -4.5, onSim: 90 }, arka: ['sunucu'] },
  { harf: 'D', ad: 'ROBOTİK & SAVUNMA', ist: { id: 'solarbot', slug: 'solarbot' }, arka: ['hedef', 'sasi'], arka2: ['fk1000'] },
  { harf: 'E', ad: 'KİŞİSEL AR-GE', ist: { id: 'earac', slug: 'personal-projects' }, arka: ['iha', 'ebisiklet'] },
];
// 3D katmanın arayüz metinleri (makine içi etiketler Sanal Fabrika'dan Türkçe gelir, çevrilmez)
const YAZI = {
  tr: {
    bolge: 'BÖLGE', bolgeAd: ['TEST SİSTEMLERİ', 'OTOMASYON', 'ENERJİ & IoT', 'ROBOTİK & SAVUNMA', 'KİŞİSEL AR-GE'],
    etiket: 'TİP ETİKETİ', unvan: 'Elektrik-Elektronik Mühendisi',
    dl: [['Model', 'Otomasyon · PLC/HMI · Robotik · Test sistemleri'], ['Görev', 'OEDAŞ · Sistem İşletme Uzman Yrd.'], ['Saha', '6 yıl otomasyon · konseptten devreye almaya']],
    durum: 'Durum', durumDeger: '5 bölge · 23 makine', ipucu: '↓ kaydır · hat ilerler',
    hmiAc: "HMI'yı aç ↗", ayrinti: 'Ayrıntılar', hatSonu: 'HAT SONU', sonH: 'Fabrikanın tamamı içeride.',
    sonP: '23 makine, canlı HMI ekranları ve VR. Tarayıcıda yürüyerek ya da Meta Quest ile gez; ya da aşağıda öne çıkan projeleri oku.',
    fabGir: 'Fabrikaya gir ↗', projelere: 'Projelere in ↓', giris: 'GİRİŞ', sanal: 'SANAL FABRİKA', kapi2: '23 MAKİNE · CANLI HMI · VR',
    fotoselGiris: 'Fotosel hat girişi', fotosel: 'Fotosel', acil: 'Acil stop devresi', motor: 'Konveyör motoru', kule: 'Kule lambası yeşil',
    hiz: 'Hat hızı', sayac: 'Ürün sayacı', sure: 'Çalışma süresi',
    mek: 'HAREKETLİ PARÇALAR', projeSayfa: 'Proje sayfası →', fab3d: '3D fabrikada gör ↗', panelYok: 'Bu makinenin kontrol paneli yok.',
    yukleniyor: 'YÜKLENİYOR…', sekme: ['PROJE', 'CANLI', 'KONTROL'], canliNot: '', ses: ['SES · AÇIK', 'SES · KAPALI'], basla: 'hattı çalıştır',
    boot: { ilk: 'KK-CPU 1214C · Kaan Kırşan, Elektrik-Elektronik Müh.', post: 'POST · LED testi', bellek: 'BELLEK 2020 → 2026', gorev: 'GÖREV OEDAŞ · sistem işletme',
      aktif: 'AKTİF', modul: 'MODÜL', yuk: 'YÜKLENİYOR', atlandi: 'ATLANDI', bolgeler: 'BÖLGE A–E · 5 istasyon', hazir: 'HAZIR',
      arka: 'ARKA SIRA · yaklaştıkça', bekle: 'BEKLEMEDE', son: "hazır. START'a bas." },
  },
  en: {
    bolge: 'ZONE', bolgeAd: ['TEST SYSTEMS', 'AUTOMATION', 'ENERGY & IoT', 'ROBOTICS & DEFENSE', 'PERSONAL R&D'],
    etiket: 'TYPE PLATE', unvan: 'Electrical & Electronics Engineer',
    dl: [['Model', 'Automation · PLC/HMI · Robotics · Test systems'], ['Role', 'OEDAŞ · Asst. System Operations Specialist'], ['Field', '6 yrs automation · concept to commissioning']],
    durum: 'Status', durumDeger: '5 zones · 23 machines', ipucu: '↓ scroll · the line moves',
    hmiAc: 'Open HMI ↗', ayrinti: 'Details', hatSonu: 'END OF LINE', sonH: 'The whole factory is inside.',
    sonP: '23 machines, live HMI screens and VR. Walk through it in the browser or on Meta Quest, or read the featured projects below.',
    fabGir: 'Enter the factory ↗', projelere: 'Go to projects ↓', giris: 'ENTRY', sanal: 'VIRTUAL FACTORY', kapi2: '23 MACHINES · LIVE HMI · VR',
    fotoselGiris: 'Photo-eye · infeed', fotosel: 'Photo-eye', acil: 'E-stop circuit', motor: 'Conveyor motor', kule: 'Stack light green',
    hiz: 'Line speed', sayac: 'Part counter', sure: 'Run time',
    mek: 'MOVING PARTS', projeSayfa: 'Project page →', fab3d: 'View in 3D factory ↗', panelYok: 'This machine has no control panel.',
    yukleniyor: 'LOADING…', sekme: ['PROJECT', 'LIVE', 'CONTROL'], canliNot: 'Live values from the Virtual Factory simulation (labels in Turkish).',
    ses: ['SOUND · ON', 'SOUND · OFF'], basla: 'run the line',
    boot: { ilk: 'KK-CPU 1214C · Kaan Kırşan, Electrical & Electronics Eng.', post: 'POST · LED test', bellek: 'MEMORY 2020 → 2026', gorev: 'ROLE OEDAŞ · system operations',
      aktif: 'ACTIVE', modul: 'MODULE', yuk: 'LOADING', atlandi: 'SKIPPED', bolgeler: 'ZONES A–E · 5 stations', hazir: 'READY',
      arka: 'BACK ROW · on approach', bekle: 'STANDBY', son: 'ready. Press START.' },
  },
};
const ARKA_Z = -7.5;          // bu z'nin gerisi tarama perdesinden muaf (hep katı)
const ARKA_SIRA_Z = -15;      // arka sıra makinelerinin ayak izi merkezi
const ARKA_SIRA_Z2 = -31;     // ikinci arka sıra (kalabalık bölgeler; 23 makinenin tamamı hatta)
const BANT_Z = 4.6, BANT_Y = 0.85, HIZ = 0.8;

// dünya ayak izi kutusu (kök x,z + dönüş) → {x0,x1,z0,z1,cx,cz,w,d}
function izKutu(id, rx, rz, ry = 0) {
  const [w, d, ox, oz] = IZ[id];
  const c = Math.cos(ry), s = Math.sin(ry);
  const cx = rx + ox * c + oz * s, cz = rz - ox * s + oz * c;
  const W = Math.abs(w * c) + Math.abs(d * s), D = Math.abs(w * s) + Math.abs(d * c);
  return { x0: cx - W / 2, x1: cx + W / 2, z0: cz - D / 2, z1: cz + D / 2, cx, cz, w: W, d: D };
}

// yerleşim: bölgeler soldan sağa, genişlikleri içeriklerine göre
function yerlesimKur() {
  let x = 0;
  const bolgeler = [];
  for (const [i, t] of BOLGE_TANIM.entries()) {
    const x0 = x;
    const ry = t.ist.ry || 0, rz = t.ist.z || 0;
    const k = izKutu(t.ist.id, 0, rz, ry);
    const istRx = x0 + 6 - k.x0;
    const istKutu = izKutu(t.ist.id, istRx, rz, ry);
    // arka sıralar: soldan sağa paketlenir; ikinci sıra daha geride (sis içinde loş)
    const sira = (liste, zMerkez, ikinci = false) => {
      let ax = x0 + 2;
      const r = (liste || []).map((id) => {
        const kk = izKutu(id, 0, 0);
        const rx = ax - kk.x0;
        const rzA = zMerkez - kk.cz;
        ax += kk.w + 3;
        return { id, rx, rz: rzA, kutu: izKutu(id, rx, rzA), ikinci };
      });
      return [r, ax];
    };
    const [arka1, ax1] = sira(t.arka, ARKA_SIRA_Z);
    const [arka2, ax2] = sira(t.arka2, ARKA_SIRA_Z2, true);
    const arka = arka1.concat(arka2);
    const x1 = Math.max(istKutu.x1 + 8, ax1 + 2, t.arka2 ? ax2 + 2 : 0);
    const proje = VERI.projeler.find((p) => p.slug === t.ist.slug) || {};
    bolgeler.push({ ...t, i, x0, x1, no: String(i + 1).padStart(2, '0'), proje, ist: { ...t.ist, rx: istRx, rz, ry, kutu: istKutu }, arka });
    x = x1;
  }
  return { bolgeler, kapiX: x + 10, bantX0: -40, bantX1: x + 16 };
}
const YER = yerlesimKur();
const KAPI_X = YER.kapiX;

// ------------------------------------------------------------------ dışa açılan kurulum
const iz = (ad) => { window.HAT_IZ = window.HAT_IZ || []; window.HAT_IZ.push([ad, Math.round(performance.now())]); };
export async function hatKur({ acilisAtla = false } = {}) {
  iz('hatKur');
  const _l0 = performance.now();
  const lib = await import('/fabrika/js/lib.js');
  (window.HAT_ACILIS ||= {}).lib = Math.round(performance.now() - _l0);   // erişilemezse hata → ana.js 3D'siz devam eder

  // dil: klasik.js ile aynı tercih (localStorage 'kk-dil'); EN verisi yüklenemezse Türkçe kalır
  let DIL = (() => { try { return localStorage.getItem('kk-dil') === 'en' ? 'en' : 'tr'; } catch { return 'tr'; } })();
  let EN_VERI = null;
  const enVeri = async () => { if (!EN_VERI) { try { EN_VERI = await import('./veri.en.js'); } catch { EN_VERI = null; } } };
  if (DIL === 'en') await enVeri();
  const dl = () => (DIL === 'en' && EN_VERI ? 'en' : 'tr');
  const Y = (k) => YAZI[dl()][k];
  const BUY = (x) => String(x ?? '').toLocaleUpperCase(dl());
  const projeOf = (b) => (dl() === 'en' ? EN_VERI.VERI_EN.projeler.find((p) => p.slug === b.ist.slug) || b.proje : b.proje);
  const katAdi = (k) => BUY((dl() === 'en' ? EN_VERI.KATEGORI_EN : KATEGORI)[k] || k || '');
  const bolgeAd = (b) => Y('bolgeAd')[b.i] || b.ad;

  // ---------------------------------------------------------------- renderer / sahne
  const hatSec = $('#hat');
  const yap = $('.hat-yapiskan');
  const canvas = $('#sahne');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  const boyut = () => [yap.clientWidth || innerWidth, yap.clientHeight || innerHeight];
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(...boyut(), false);
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.localClippingEnabled = true;
  lib.kalite.anisotropi = renderer.capabilities.getMaxAnisotropy();
  const ac = new AbortController();          // kapat(): tüm pencere/belge dinleyicileri tek seferde kalkar
  const SIG = { signal: ac.signal };
  const azH = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BG = new THREE.Color(0x0b1117);
  const scene = new THREE.Scene();
  scene.background = BG;
  scene.fog = new THREE.Fog(BG, 24, 78);
  const _t0 = performance.now();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: 128 }).texture;   // 128 px: yansıma için yeter, soğuk açılışta ~4× hızlı
  pmrem.dispose();
  (window.HAT_ACILIS ||= {}).pmrem = Math.round(performance.now() - _t0);
  iz('pmrem');
  scene.environmentIntensity = 0.55;
  // WebGL bağlamı kaybolursa: three geri yükler ama PMREM ortamı boş döner → yeniden üret.
  // 5 sn'de geri gelmezse 3D kapatılır, sayfa içerikle devam eder (kilit kalmaz).
  let baglamKaybi = 0;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    baglamKaybi = setTimeout(() => window.HAT_YOK?.('WebGL bağlamı kayboldu'), 5000);
  }, SIG);
  canvas.addEventListener('webglcontextrestored', () => {
    clearTimeout(baglamKaybi);
    const g = new THREE.PMREMGenerator(renderer);
    scene.environment = g.fromScene(new RoomEnvironment(), 0.04, 0.1, 100, { size: 128 }).texture;
    g.dispose();
  }, SIG);

  const [W0, H0] = boyut();
  const camera = new THREE.PerspectiveCamera(40, W0 / H0, 0.1, 220);

  // Dünya matrislerini three her karede TÜM sahne ağacı için yeniden hesaplar (telefonda karenin ~%8'i).
  // Bunun yerine matrisGuncelle(): üst düzeyde matrixWorldAutoUpdate=false olan düğüm (sabit ortam,
  // o an güncellenmeyen makine) hiç dolaşılmaz; matrisi en son hesaplandığı gibi kalır.
  scene.matrixWorldAutoUpdate = false;
  scene.add(new THREE.HemisphereLight(0xa9c4dc, 0x0b1117, 0.7));
  const gunes = new THREE.DirectionalLight(0xffffff, 1.7);
  gunes.castShadow = true;
  gunes.shadow.mapSize.set(2048, 2048);
  Object.assign(gunes.shadow.camera, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 70 });
  gunes.shadow.bias = -0.0004;
  gunes.shadow.normalBias = 0.02;
  scene.add(gunes, gunes.target);
  // tek spot ışık aktif istasyonu izler (5 ayrı spot her pikselin ışık döngüsünü büyütüyordu)
  const spot = new THREE.SpotLight(0xcfe8ff, 50, 24, 0.6, 0.6, 1.5);
  spot.position.set(0, 9, 6);
  scene.add(spot, spot.target);
  // Işık havuzu: three.js ışık SAYISI değişince sahnedeki tüm shader'ları yeniden derler (saniyelerce takılma).
  // Makinelerin kendi ışıkları (kaynak arkı, konteyner projektörü...) görünmez tutulur; yakındakilerin
  // konum/renk/şiddeti her kare bu sabit havuza kopyalanır → ışık sayısı hiç değişmez.
  const havuz = { PointLight: [], SpotLight: [] };
  for (let i = 0; i < 3; i++) { const l = new THREE.PointLight(0xffffff, 0, 6, 2); havuz.PointLight.push(l); scene.add(l); }
  { const l = new THREE.SpotLight(0xffffff, 0, 40, 0.8, 0.5, 1.6); havuz.SpotLight.push(l); scene.add(l, l.target); }
  const makineIsiklari = [];   // {kaynak, x (yuklu kaydı)}

  // tel kafes / katı ayırma
  // Makine malzemelerinde three'nin kesme düzlemleri KULLANILMAZ: renderer.compile() kesme durumunu ayarlamadığı
  // için (yalnız gerçek çizimde clipping.setState) paralel derleme yanlış düzlem sayısıyla derliyor, her makine ilk
  // çizimde yeniden derlenip 0,3–2,8 sn donduruyordu. Bunun yerine shader'a sabit bir discard satırı eklenir;
  // eşik uniform'dan okunur → program anahtarı hep aynı, derlenen program gerçekten kullanılır.
  const KESME = { uAcikX: { value: -100 }, uArkaZ: { value: ARKA_Z } };
  const KESME_TIPLERI = ['MeshStandardMaterial', 'MeshPhysicalMaterial', 'MeshBasicMaterial', 'MeshLambertMaterial', 'MeshPhongMaterial'];
  function kesmeEkle(mt) {
    if (mt.userData.kesme || !KESME_TIPLERI.includes(mt.type)) return;
    mt.userData.kesme = true;
    const eskiDerle = mt.onBeforeCompile;
    mt.onBeforeCompile = function (sh, r) {
      eskiDerle?.call(this, sh, r);   // fabrikanın kendi eklemesi (yüzey detayı) korunur
      sh.uniforms.uAcikX = KESME.uAcikX;
      sh.uniforms.uArkaZ = KESME.uArkaZ;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vKesmeD;')
        .replace('#include <project_vertex>', `#include <project_vertex>
          vec4 kesmeW = vec4(transformed, 1.0);
          #ifdef USE_BATCHING
            kesmeW = batchingMatrix * kesmeW;
          #endif
          #ifdef USE_INSTANCING
            kesmeW = instanceMatrix * kesmeW;
          #endif
          vKesmeD = (modelMatrix * kesmeW).xyz;`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vKesmeD;\nuniform float uAcikX;\nuniform float uArkaZ;')
        .replace(/void main\(\)\s*\{/, 'void main() {\n  if (vKesmeD.x > uAcikX && vKesmeD.z > uArkaZ) discard;   // tel kafes tarafı (arka sıra muaf)');
    };
    // varsayılan anahtar onBeforeCompile'ın kaynak metnidir; sarmalayınca hepsi aynı olurdu → asıl işlevden üret
    const kendiAnahtar = Object.prototype.hasOwnProperty.call(mt, 'customProgramCacheKey') ? mt.customProgramCacheKey : null;
    mt.customProgramCacheKey = function () { return (kendiAnahtar ? kendiAnahtar.call(this) : String(eskiDerle)) + '|kesme1'; };
    mt.needsUpdate = true;
  }
  const telDuz = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);        // tel: x >= acikX
  let acikX = -100;
  const TEL = new THREE.LineBasicMaterial({ color: 0x39c5cf, transparent: true, opacity: 0.55, clippingPlanes: [telDuz] });

  // ---------------------------------------------------------------- zemin
  {
    const zemin = new THREE.Mesh(new THREE.PlaneGeometry(600, 160),
      new THREE.MeshStandardMaterial({ color: 0x0e151b, roughness: 0.82, metalness: 0.1 }));
    zemin.rotation.x = -Math.PI / 2; zemin.position.x = 120; zemin.receiveShadow = true;
    scene.add(zemin);
    const izgara = new THREE.GridHelper(600, 300, 0x1d3a48, 0x15232d);
    izgara.position.set(120, 0.002, 0);
    izgara.material.transparent = true; izgara.material.opacity = 0.5;
    scene.add(izgara);
    const serit = new THREE.MeshBasicMaterial({ color: 0xf2c200, transparent: true, opacity: 0.5 });
    for (const z of [BANT_Z + 1.1, 7.6]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(YER.bantX1 - YER.bantX0, 0.08), serit);
      m.rotation.x = -Math.PI / 2; m.position.set((YER.bantX0 + YER.bantX1) / 2, 0.004, z);
      scene.add(m);
    }
  }

  // ---------------------------------------------------------------- yazı paneli
  // paralel derlemeler izlenir: 3D kapatılırken (HAT_YOK) renderer, bekleyen derleme bitmeden atılırsa
  // three'nin yoklama döngüsü atılmış nesneye dokunup yakalanmamış hata fırlatıyordu
  const bekleyenDerleme = new Set();
  function derle(nesne) {
    const p = renderer.compileAsync(nesne, camera, scene).catch(() => {});
    bekleyenDerleme.add(p); p.finally(() => bekleyenDerleme.delete(p));
    return p;
  }
  const TABELALAR = [];
  let TABELA_GIZLI = false;
  function yaziPanel(satirlar, wM, hM, { bg = '#0b1117', kenar = '#39c5cf', ikaz = false, px = 512, saydam = false, tabela = false } = {}) {
    const W = px * 2, H = Math.round((px * 2) / (wM / hM));
    const tex = lib.canvasTex(W, H, (x, w, h) => {
      if (!saydam) { x.fillStyle = bg; x.fillRect(0, 0, w, h); }
      if (ikaz) {
        const s = h * 0.09;
        x.fillStyle = '#f2c200';
        for (let i = -h; i < w + h; i += s * 2) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + s, 0); x.lineTo(i, s); x.lineTo(i - s, s); x.fill(); }
      }
      if (kenar) { x.strokeStyle = kenar; x.lineWidth = Math.max(4, w * 0.004); x.strokeRect(6, 6, w - 12, h - 12); }
      for (const s of satirlar) {
        const sigma = (s.hiza === 'center' ? 1 : 1 - 2 * s.x) * w - w * 0.04;
        let px2 = +s.font.match(/(\d+)px/)[1];
        x.font = s.font;
        while (px2 > 10 && x.measureText(s.metin).width > sigma) { px2 -= 2; x.font = s.font.replace(/\d+px/, `${px2}px`); }
        x.fillStyle = s.renk || '#dfe6ec'; x.textAlign = s.hiza || 'left'; x.textBaseline = 'alphabetic';
        x.fillText(s.metin, s.x * w, s.y * h);
      }
    });
    const mt = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: saydam, depthWrite: !saydam });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(wM, hM), mt);
    if (tabela) TABELALAR.push(m);
    return m;
  }
  const F = (a, px, mono) => `${a} ${px}px ${mono ? '"JetBrains Mono", monospace' : '"Space Grotesk", sans-serif'}`;

  // ---------------------------------------------------------------- konveyör
  const bant = { sensorler: [], sayac: 0 };
  {
    const X0 = YER.bantX0, X1 = YER.bantX1, L = X1 - X0, cx = (X0 + X1) / 2;
    const govde = new THREE.MeshStandardMaterial({ color: 0x2b3640, roughness: 0.5, metalness: 0.6 });
    const ayakM = new THREE.MeshStandardMaterial({ color: 0x1a2229, roughness: 0.6, metalness: 0.5 });
    const g = new THREE.Group();
    for (const dz of [-0.4, 0.4]) {
      const r = new THREE.Mesh(new THREE.BoxGeometry(L, 0.16, 0.06), govde);
      r.position.set(cx, BANT_Y - 0.02, BANT_Z + dz); r.castShadow = r.receiveShadow = true; g.add(r);
    }
    const ayaklar = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, BANT_Y - 0.1, 0.06), ayakM, Math.ceil(L / 2.5) * 2 + 2);
    let n = 0; const mt = new THREE.Matrix4();
    for (let x = X0 + 0.5; x < X1; x += 2.5) for (const dz of [-0.36, 0.36]) { mt.makeTranslation(x, (BANT_Y - 0.1) / 2, BANT_Z + dz); ayaklar.setMatrixAt(n++, mt); }
    ayaklar.count = n; ayaklar.castShadow = true; g.add(ayaklar);
    bant.doku = lib.canvasTex(256, 64, (x, w, h) => {
      x.fillStyle = '#151b20'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#20282f'; for (let i = 0; i < w; i += 16) x.fillRect(i, 0, 3, h);
    }, { tekrar: [L / 1.2, 1] });
    const kayis = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.74), new THREE.MeshStandardMaterial({ map: bant.doku, roughness: 0.9 }));
    kayis.rotation.x = -Math.PI / 2; kayis.position.set(cx, BANT_Y + 0.055, BANT_Z); kayis.receiveShadow = true; g.add(kayis);
    bant.ARA = 2.7; bant.L = L; bant.X0 = X0; bant.N = Math.floor(L / bant.ARA);
    bant.kutular = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.3, 0.36),
      new THREE.MeshStandardMaterial({ color: 0xb88a55, roughness: 0.85 }), bant.N);
    bant.kutular.castShadow = bant.kutular.receiveShadow = true;
    bant.kutular.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    g.add(bant.kutular);
    const direk = new THREE.MeshStandardMaterial({ color: 0xf2c200, roughness: 0.5 });
    for (const b of YER.bolgeler) {
      const sx = b.ist.kutu.cx - 1.5;
      for (const dz of [-0.48, 0.48]) {
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), direk);
        p.position.set(sx, BANT_Y + 0.2, BANT_Z + dz); g.add(p);
      }
      const isinM = new THREE.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.85, toneMapped: false });
      const isin = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.96, 6), isinM);
      isin.rotation.x = Math.PI / 2; isin.position.set(sx, BANT_Y + 0.22, BANT_Z); g.add(isin);
      bant.sensorler.push({ x: sx, isinM, dolu: false });
    }
    scene.add(g);
  }
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3(), _y = new THREE.Vector3(0, 1, 0);
  const kutuX = new Float32Array(bant.N);
  function bantGuncelle(t) {
    bant.doku.offset.x = -(t * HIZ) / 1.2;
    for (let i = 0; i < bant.N; i++) {
      const x = bant.X0 + ((i * bant.ARA + t * HIZ) % bant.L);
      kutuX[i] = x;
      _q.setFromAxisAngle(_y, (i % 3) * 0.06 - 0.06);
      _p.set(x, BANT_Y + 0.21, BANT_Z + ((i * 37) % 7) * 0.02 - 0.06);
      bant.kutular.setMatrixAt(i, _m.compose(_p, _q, _s));
    }
    bant.kutular.instanceMatrix.needsUpdate = true;
    for (const sn of bant.sensorler) {
      let dolu = false;
      for (let i = 0; i < bant.N; i++) if (Math.abs(kutuX[i] - sn.x) < 0.22) { dolu = true; break; }
      if (dolu && !sn.dolu) bant.sayac++;
      sn.dolu = dolu;
      if (dolu !== sn.renk) { sn.renk = dolu; sn.isinM.color.set(dolu ? 0x3ddc6b : 0xff3b3b); }
    }
  }

  // ---------------------------------------------------------------- bölge tabelaları + zemin harfi
  const tabelaSatir = (b) => [
    { metin: `${Y('bolge')} ${b.harf}`, x: 0.06, y: 0.43, font: F(600, 62, true), renk: '#f2c200' },
    { metin: bolgeAd(b), x: 0.06, y: 0.8, font: F(700, 104), renk: '#dfe6ec' },
  ];
  const kapiSatir = () => [
    { metin: Y('sanal'), x: 0.5, y: 0.52, font: F(700, 120), renk: '#dfe6ec', hiza: 'center' },
    { metin: Y('kapi2'), x: 0.5, y: 0.84, font: F(600, 50, true), renk: '#39c5cf', hiza: 'center' },
  ];
  // dil değişince yalnız doku değişir (mesh, konum, görünürlük aynı kalır)
  function tabelaYenile(mesh, satirlar, w, h) {
    const t = yaziPanel(satirlar, w, h, { ikaz: true, kenar: '#f2c200' });
    mesh.material.map?.dispose();
    mesh.material.map = t.material.map; mesh.material.needsUpdate = true;
    t.geometry.dispose(); t.material.dispose();
  }
  let kapiTabela = null;
  for (const b of YER.bolgeler) {
    const tabela = yaziPanel(tabelaSatir(b), 6.4, 1.6, { ikaz: true, kenar: '#f2c200', tabela: true });
    tabela.position.set(b.x0 + 4.5, 5.2, -8.2);
    scene.add(tabela);
    b.tabela = tabela;
    const harf = yaziPanel([{ metin: b.harf, x: 0.5, y: 0.82, font: F(700, 700), renk: '#f2c200', hiza: 'center' }], 3, 3, { kenar: null, saydam: true });
    harf.material.opacity = 0.35;
    harf.rotation.x = -Math.PI / 2; harf.position.set(b.x0 + 2.2, 0.01, 2.4);
    scene.add(harf);
    const sinir = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 30), new THREE.MeshBasicMaterial({ map: lib.ikazDokusu([1, 24]), transparent: true, opacity: 0.55 }));
    sinir.rotation.x = -Math.PI / 2; sinir.position.set(b.x0, 0.006, -8);
    scene.add(sinir);
  }

  // ---------------------------------------------------------------- hat sonu kapısı
  {
    const g = new THREE.Group();
    g.position.set(KAPI_X, 0, -1);
    const kolon = new THREE.MeshStandardMaterial({ color: 0x1d252c, roughness: 0.5, metalness: 0.6 });
    for (const x of [-4.2, 4.2]) {
      const k = new THREE.Mesh(new THREE.BoxGeometry(0.6, 6.4, 0.6), kolon);
      k.position.set(x, 3.2, 0); k.castShadow = true; g.add(k);
    }
    const ust = yaziPanel(kapiSatir(), 9, 1.6, { ikaz: true, kenar: '#f2c200' });
    ust.position.set(0, 6.6, 0.32); g.add(ust);
    kapiTabela = ust;
    const isik = new THREE.Mesh(new THREE.PlaneGeometry(7.8, 5.8),
      new THREE.MeshBasicMaterial({ color: 0x39c5cf, transparent: true, opacity: 0.12, toneMapped: false, depthWrite: false }));
    isik.position.set(0, 2.9, -0.1); g.add(isik);
    const cizgi = new THREE.LineBasicMaterial({ color: 0x39c5cf, transparent: true, opacity: 0.42 });
    for (let i = 0; i < 6; i++) {
      const c = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(7.8 - i * 0.9, 5.8 - i * 0.7)), cizgi);
      c.position.set(0, 2.9 - i * 0.12, -0.6 - i * 1.4); g.add(c);
    }
    scene.add(g);
  }

  // ---------------------------------------------------------------- tarama perdesi
  const perde = new THREE.Mesh(new THREE.PlaneGeometry(10, 6),
    new THREE.MeshBasicMaterial({ color: 0x39c5cf, transparent: true, opacity: 0, side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  perde.rotation.y = Math.PI / 2; perde.position.y = 3;
  scene.add(perde);

  // ---------------------------------------------------------------- makine yükleme
  const yuklu = [];          // {tur:'ist'|'arka', id, b, m, kok, kutu}
  const istasyon = [];       // bölge sırasıyla istasyon kaydı (yüklenince dolar)
  let DURAK = null;
  async function makineYukle({ id, rx, rz, ry = 0, onSim = 0 }, tur, b, { asenkron = true } = {}) {
    const mod = await import(`/fabrika/js/machines/${id}.js`);
    const z0 = performance.now();
    const m = mod.create(lib);
    const z1 = performance.now();
    const kok = new THREE.Group();
    kok.position.set(rx, 0, rz); kok.rotation.y = ry;
    kok.add(m.group);
    kok.userData.makineId = id;
    kok.updateMatrixWorld(true);
    m.update?.(0.016, 0);
    // Gösteri döngüsü olan makine (konteyner: kamyonla gel → kur → aç → topla → götür) ziyaretçi vardığında
    // çoğu zaman yolda oluyordu: döngü kapatılır, kurulum bitene dek simülasyon ileri sarılır (parça parça).
    if (onSim) {
      m.kontroller?.find((k) => k.tip === 'anahtar' && /otomatik döngü/i.test(k.metin || ''))?.set?.(false);
      for (let i = 0, n = Math.round(onSim / 0.05); i < n; i++) {
        try { m.update(0.05, i * 0.05); } catch { break; }
        if (i % 200 === 199) await new Promise((r) => setTimeout(r));
      }
    }
    const h = m.sabitHaric;
    if (h) { try { lib.sabitle(m.group, typeof h === 'function' ? h() : h); } catch (e) { console.warn(e); } }
    const z2 = performance.now();
    const kenarlar = [];
    const malzemeler = new Set();
    const yerelIsik = [];   // bu makinenin ışıkları (paralel yüklemede başka makineyle karışmasın)
    kok.updateMatrixWorld(true);   // sabitle() yeni mesh ekledi; gölge boyutu dünya ölçeğiyle hesaplanır
    m.group.traverse((o) => {
      if (o.isLight) { o.visible = false; o.castShadow = false; yerelIsik.push(o); return; }
      if (!o.isMesh) return;
      // istasyonlar gölge düşürür; hepsi gölge alır (arka sıra gölge düşürmez: gölge haritası ucuz kalsın)
      // küçük parçalar (yarıçap < 10 cm: vida, somun, LED) gölge düşürmez — gölgeleri birkaç piksel, gölge
      // geçişinin çizim çağrılarının yarısından çoğu (Sanal Fabrika'nın kendi kuralıyla aynı)
      let golge = tur === 'ist';
      if (golge && o.geometry) {
        if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
        golge = o.geometry.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis() >= 0.1;
      }
      o.castShadow = golge; o.receiveShadow = true;
      for (const mt of [].concat(o.material)) malzemeler.add(mt);
      if (tur !== 'ist' || o.isInstancedMesh || o.isSkinnedMesh) return;
      const pos = o.geometry?.attributes?.position;
      if (pos && pos.count < 250000) kenarlar.push(o);
    });
    // Kesme düzlemleri HER makine malzemesine aynı biçimde (arka sıra z muafiyetiyle hep katı kalır).
    // Yalnız istasyonlara verilseydi, arka sırayla ortak malzemeler sonradan program değiştirip çizimde
    // yeniden derlenirdi (yüzlerce ms takılma).
    for (const mt of malzemeler) kesmeEkle(mt);
    if (tur === 'ist') {
      // tel kafes: tüm parçaların kenarları kök çerçevesinde TEK geometri (tek çizim çağrısı).
      // Hareketli parçaların teli ilk pozda kalır; tel yalnız makine katılaşmadan önce görünür.
      kok.updateMatrixWorld(true);
      const ters = new THREE.Matrix4().copy(kok.matrixWorld).invert();
      const parcalar = [];
      let dilim = performance.now();
      for (const o of kenarlar) {
        if (performance.now() - dilim > 12) { await new Promise((r) => setTimeout(r)); dilim = performance.now(); }   // uzun görev olmasın
        const e = new THREE.EdgesGeometry(o.geometry, 32);
        e.applyMatrix4(new THREE.Matrix4().multiplyMatrices(ters, o.matrixWorld));
        parcalar.push(e);
      }
      if (parcalar.length) {
        const tel = new THREE.LineSegments(mergeGeometries(parcalar, false), TEL);
        tel.raycast = () => {};
        tel.matrixAutoUpdate = false;
        kok.add(tel);
        kok.userData.tel = tel;
        for (const e of parcalar) e.dispose();
      }
    }
    // shader'lar sahneye girmeden derlensin (ilk çizimde takılma olmasın)
    // compile yalnız görünür nesneleri derler: başta gizli parçalar (kıvılcım, katlı panel, ikinci durum)
    // da derlensin diye derleme süresince hepsi geçici olarak görünür yapılır.
    // Shader'lar sahneye girmeden, ana iş parçacığını kilitlemeden derlensin (KHR_parallel_shader_compile).
    // compile() gizli nesneleri de dolaşır; makine ışıkları görünmez tutulduğu için ışık sayısı sahneyle aynıdır.
    kok.updateMatrixWorld(true);
    if (window.HAT_KAPANDI) return null;
    if (asenkron) await derle(kok);
    if (window.HAT_KAPANDI) return null;
    else renderer.compile(kok, camera, scene);
    scene.add(kok);
    const kutu = new THREE.Box3().setFromObject(kok);
    let nMesh = 0; kok.traverse((o) => { if (o.isMesh || o.isLineSegments) nMesh++; });
    (window.HAT_ZAMAN ||= []).push({ id, tur, create: Math.round(z1 - z0), sabitle: Math.round(z2 - z1), kenar: Math.round(performance.now() - z2), nesne: nMesh });
    const x = { tur, id, b, m, kok, kutu };
    for (const k of yerelIsik) makineIsiklari.push({ kaynak: k, x });
    yuklu.push(x);
    x.merkez = kutu.getCenter(new THREE.Vector3());
    if (tur === 'ist') {
      istasyon[b.i] = x;
      b.gercekKutu = kutu;
      DURAK = duraklar();
    }
    return x;
  }
  // kuyruk: kameraya en yakın yüklenmemiş makine (istasyonlar öncelikli), tek tek
  const kuyruk = [];
  for (const b of YER.bolgeler) {
    kuyruk.push({ tur: 'ist', b, yer: { id: b.ist.id, rx: b.ist.rx, rz: b.ist.rz, ry: b.ist.ry, onSim: b.ist.onSim }, x: b.ist.kutu.cx });
    // telefonda ikinci arka sıra yüklenmez (uzakta, sisin içinde küçük kalır; bellek/pil tasarrufu)
    for (const a of b.arka) if (!(a.ikinci && matchMedia('(max-width: 760px)').matches)) kuyruk.push({ tur: 'arka', b, yer: { id: a.id, rx: a.rx, rz: a.rz }, x: a.kutu.cx });
  }
  let yukleniyor = false;
  async function kuyrukIsle() {
    if (yukleniyor || !kuyruk.length) return;
    yukleniyor = true;
    const kx = kamH.x;
    const puan = (p) => Math.abs(p.x - kx) - (p.tur === 'ist' ? 12 : 0);
    kuyruk.sort((p, q) => puan(p) - puan(q));
    const is = kuyruk.shift();
    if (kapandi) { yukleniyor = false; return; }
    try { await makineYukle(is.yer, is.tur, is.b); } catch (e) { console.error(`[hat:${is.yer.id}]`, e); }
    yukleniyor = false;
  }

  // ---------------------------------------------------------------- kamera durakları
  // 0 giriş · 1..5 istasyonlar · 6 kapı. Metin solda → hedef makinenin solunda tutulur.
  function istDurak(b) {
    const gk = b.gercekKutu;
    const k = gk
      ? { cx: (gk.min.x + gk.max.x) / 2, w: gk.max.x - gk.min.x, z1: gk.max.z, cz: (gk.min.z + gk.max.z) / 2 }
      : { cx: b.ist.kutu.cx, w: b.ist.kutu.w, z1: b.ist.kutu.z1, cz: b.ist.kutu.cz };
    const w = Math.min(k.w, 22);
    const [Wp, Hp] = boyut();
    const dar = Wp / Hp < 0.9;
    const mesafe = clamp(w * 0.7 + 6.5, 10, 22);
    const cx = b.ist.id === 'konteyner' ? b.ist.kutu.x0 + 9 : k.cx;   // konteyner: gövde + panel dizisinin başı
    if (dar) {
      const mx = b.ist.id === 'konteyner' ? cx : b.ist.kutu.cx;
      return { p: [mx, 4.4 + mesafe * 0.1, Math.min(k.z1, 4) + mesafe * 1.12], h: [mx, 1.0, Math.max(k.cz, -2)] };
    }
    const kay = Math.min(w * 0.22, 3);
    return { p: [cx - kay - 0.6, 3.0 + mesafe * 0.06, Math.min(k.z1, 4) + mesafe], h: [cx - kay, 1.2, Math.max(k.cz, -2)] };
  }
  function duraklar() {
    const [Wp, Hp] = boyut();
    const dar = Wp / Hp < 0.9;
    // telefonda 3D bölge tabelası gizli (alttaki metin bölgeyi zaten yazar; görüntü yukarı kaydırılınca şeride biniyordu)
    TABELA_GIZLI = dar;
    for (const b of YER.bolgeler) if (b.tabela) { b.tabela.position.x = b.x0 + 4.5; b.tabela.visible = !dar; }
    const a = YER.bolgeler[0];
    return [
      dar ? { p: [a.x0 - 16, 2.6, 12], h: [a.x0 - 4, 1.2, 1] } : { p: [a.x0 - 19, 2.3, 7.5], h: [a.x0 - 2, 1.3, 1.5] },
      ...YER.bolgeler.map(istDurak),
      dar ? { p: [KAPI_X, 4.2, 31], h: [KAPI_X, 3.6, 0] } : { p: [KAPI_X - 12, 2.8, 15.5], h: [KAPI_X - 2.5, 3.6, 0] },
    ];
  }
  DURAK = duraklar();
  const K = DURAK.length;
  // Telefonda tek kaydırma = tek istasyon: her durağa görünmez bir yakalama noktası (CSS scroll-snap yalnız
  // ≤760 px'te açık; snap-stop: always hızlı fırlatmada da durak atlatmaz). 64 px = üst şerit payı (scroll-padding).
  // K durak + 1: içeriğin başı (hat bitince yakalama içeriğe bırakır, ziyaretçi hatta sıkışmaz)
  const durakIsaret = Array.from({ length: K + 1 }, () => { const d = document.createElement('div'); d.className = 'hat-durak'; d.setAttribute('aria-hidden', 'true'); hatSec.appendChild(d); return d; });
  function durakIsaretle() {
    const boy = hatSec.offsetHeight - innerHeight;
    durakIsaret.forEach((d, k) => { d.style.top = `${Math.round(k < K ? (k / (K - 1)) * boy + 64 : hatSec.offsetHeight)}px`; });
  }
  // zorunlu yakalama yalnız telefonda ve hat ekranın yarısından çoğunu kaplarken (içerik serbest kayar)
  function snapGuncelle() {
    const r = hatSec.getBoundingClientRect();
    const ac = innerWidth / innerHeight < 0.9 && !hatSec.hidden && r.bottom > innerHeight * 0.5 && !document.body.classList.contains('kilitli');
    document.documentElement.classList.toggle('hat-snap', ac);
  }
  durakIsaretle();
  // telefonda (dikey) daha geniş açı: makineler kadraja sığsın
  const fovAyarla = (w, h) => { camera.fov = w / h < 0.9 ? 55 : 40; camera.updateProjectionMatrix(); };
  fovAyarla(...boyut());
  const kamP = new THREE.Vector3(...DURAK[0].p), kamH = new THREE.Vector3(...DURAK[0].h);
  camera.position.copy(kamP); camera.lookAt(kamH);

  // ---------------------------------------------------------------- metin katmanları (JS üretir)
  const kac = (v) => String(v ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const katmanlarEl = $('#katmanlar');
  let katmanlar = [], katmanKirli = true;
  function katmanlariCiz() {
  const dd = Y('dl');
  katmanlarEl.lang = dl();
  katmanlarEl.innerHTML = `
    <article class="katman sol" data-k="0">
      <div class="etiket">
        <div class="etiket-civata"><i></i><i></i><i></i><i></i></div>
        <div class="etiket-ust"><span>${kac(Y('etiket'))}</span><span>CE · TR</span></div>
        <h1>KAAN KIRŞAN</h1>
        <p class="unvan">${kac(Y('unvan'))}</p>
        <dl>
          <dt>${kac(dd[0][0])}</dt><dd>${kac(dd[0][1])}</dd>
          <dt>S/N</dt><dd class="mono">2020-TR-0001</dd>
          <dt>${kac(dd[1][0])}</dt><dd>${kac(dd[1][1])}</dd>
          <dt>${kac(dd[2][0])}</dt><dd>${kac(dd[2][1])}</dd>
          <dt>${kac(Y('durum'))}</dt><dd class="mono"><b class="run">● RUN</b> · ${kac(Y('durumDeger'))}</dd>
        </dl>
        <div class="barkod" aria-hidden="true"></div>
      </div>
      <p class="ipucu mono">${kac(Y('ipucu'))}</p>
    </article>
    ${YER.bolgeler.map((b) => { const pr = projeOf(b); return `
    <article class="katman istasyon" data-k="${b.i + 1}">
      <span class="mono bolge-no">${kac(Y('bolge'))} ${b.harf} · ${kac(bolgeAd(b))}</span>
      <span class="mono ist-no">ST.${b.no} · ${kac(katAdi(pr.cat))}</span>
      <h2>${kac(pr.title)}</h2>
      <p>${kac(pr.desc)}</p>
      <ul class="etiketler">${(pr.tags || []).map((t) => `<li>${kac(t)}</li>`).join('')}</ul>
      <div class="cta">
        <button class="hmi-ac" type="button" data-b="${b.i}">${kac(Y('hmiAc'))}</button>
        <a class="btn" href="#/p/${b.ist.slug}">${kac(Y('ayrinti'))}</a>
      </div>
    </article>`; }).join('')}
    <article class="katman son" data-k="${K - 1}">
      <span class="mono bolge-no">${kac(Y('hatSonu'))}</span>
      <h2>${kac(Y('sonH'))}</h2>
      <p>${kac(Y('sonP'))}</p>
      <div class="cta">
        <a class="btn ana" href="${fabrikaUrl('')}" target="_blank" rel="noopener">${kac(Y('fabGir'))}</a>
        <a class="btn" href="#vakalar">${kac(Y('projelere'))}</a>
      </div>
    </article>`;
  katmanlar = $$('.katman', katmanlarEl);
  katmanKirli = true;
  }
  katmanlariCiz();
  iz('sahne-kuruldu');

  // ---------------------------------------------------------------- ses (varsayılan kapalı)
  const hattaMi = () => { const r = hatSec.getBoundingClientRect(); return r.bottom > 1 && r.top < innerHeight - 1; };
  const ses = {
    acik: false, ctx: null, ana: null,
    kur() {
      if (this.ctx) return;
      const ctx = (this.ctx = new (window.AudioContext || window.webkitAudioContext)());
      this.ana = ctx.createGain(); this.ana.gain.value = 0; this.ana.connect(ctx.destination);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220;
      const g1 = ctx.createGain(); g1.gain.value = 0.05;
      const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 50;
      const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = 100;
      const g2 = ctx.createGain(); g2.gain.value = 0.035;
      o1.connect(lp).connect(g1).connect(this.ana); o2.connect(g2).connect(this.ana); o1.start(); o2.start();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (0.6 + 0.4 * Math.sin(i / 900));
      const gr = ctx.createBufferSource(); gr.buffer = buf; gr.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 0.8;
      const g3 = ctx.createGain(); g3.gain.value = 0.018;
      gr.connect(bp).connect(g3).connect(this.ana); gr.start();
    },
    hedef: -1,
    seviye() {
      if (!this.ctx) return;
      const h = this.acik && !document.hidden && hattaMi() ? 0.8 : 0;
      if (h === this.hedef) return;
      this.hedef = h;
      if (h) this.ctx.resume();
      this.ana.gain.setTargetAtTime(h, this.ctx.currentTime, 0.25);
      if (!h) setTimeout(() => { if (!this.hedef && this.ctx.state === 'running') this.ctx.suspend(); }, 700);
    },
    ac(v) {
      this.acik = v;
      if (v) this.kur();
      this.seviye();
      const b = $('#ses'); b.setAttribute('aria-pressed', String(v)); b.textContent = Y('ses')[v ? 0 : 1];
    },
    role() {
      if (!this.acik || !this.ctx || !hattaMi()) return;
      const ctx = this.ctx, t0 = ctx.currentTime;
      for (const [dt, v] of [[0, 0.5], [0.045, 0.22]]) {
        const n = ctx.createBufferSource();
        const b = ctx.createBuffer(1, ctx.sampleRate * 0.02, ctx.sampleRate);
        const d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.18));
        n.buffer = b;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
        const g = ctx.createGain(); g.gain.value = v;
        n.connect(hp).connect(g).connect(this.ana); n.start(t0 + dt);
      }
    },
  };
  $('#ses').hidden = false;
  $('#ses').addEventListener('click', () => { ses.ac(!ses.acik); ses.role(); });

  // ---------------------------------------------------------------- kaydırma (#hat'a göre)
  let calisiyor = false;
  let sHedef = 0, s = 0;
  function hatOrani() {
    const top = hatSec.offsetTop, boy = hatSec.offsetHeight - innerHeight;
    return boy > 0 ? clamp((scrollY - top) / boy, 0, 1) : 0;
  }
  function kaydirK(k, davranis = azH ? 'auto' : 'smooth') {
    const boy = hatSec.offsetHeight - innerHeight;
    scrollTo({ top: hatSec.offsetTop + (k / (K - 1)) * boy, behavior: davranis });
  }
  let sonKaydirma = 0;
  addEventListener('scroll', () => { sHedef = hatOrani() * (K - 1); sonKaydirma = performance.now(); snapGuncelle(); }, { passive: true, signal: ac.signal });

  const _dk = { p: new THREE.Vector3(), h: new THREE.Vector3() };
  function durakKonum(sv) {
    const i = clamp(Math.floor(sv), 0, K - 2);
    const f = clamp(sv - i, 0, 1);
    const t = f < 0.2 ? 0 : f > 0.8 ? 1 : ease((f - 0.2) / 0.6);
    const a = DURAK[i], b = DURAK[i + 1];
    _dk.p.set(lerp(a.p[0], b.p[0], t), lerp(a.p[1], b.p[1], t), lerp(a.p[2], b.p[2], t));
    _dk.h.set(lerp(a.h[0], b.h[0], t), lerp(a.h[1], b.h[1], t), lerp(a.h[2], b.h[2], t));
    return _dk;
  }
  function katmanGuncelle(sv) {
    for (const el of katmanlar) {
      const d = sv - +el.dataset.k;
      const o = clamp(1 - (Math.abs(d) - 0.16) / 0.26, 0, 1);
      el.style.opacity = o.toFixed(3);
      el.style.setProperty('--dy', `${(-d * 70).toFixed(1)}px`);
      el.classList.toggle('gorunur', o > 0.02);
    }
  }

  // ---------------------------------------------------------------- ladder
  function ladderKur() {
    const svg = $('#ladder-svg');
    svg.replaceChildren();
    const NS = 'http://www.w3.org/2000/svg';
    const Wl = 184, R0 = 8, R1 = Wl - 8;
    let y = 10;
    const el = (tag, at, p = svg) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); p.appendChild(e); return e; };
    const satirlar = [{ k: 0, ad: Y('giris'), bob: 'K0' }];
    for (const b of YER.bolgeler) {
      satirlar.push({ bolge: `${b.harf} · ${bolgeAd(b)}` },
        { k: b.i + 1, ad: `ST.${b.no} ${BUY((projeOf(b).title || '').split(' ').slice(0, 2).join(' '))}`, bob: `Q${b.i + 1}` });
    }
    satirlar.push({ k: K - 1, ad: Y('sanal'), bob: 'Q9' });
    const basamaklar = [];
    for (const b of satirlar) {
      if (b.bolge) { el('text', { x: 18, y: y + 8, class: 'bolge-yazi' }).textContent = b.bolge; y += 14; continue; }
      const g = el('g', { class: 'basamak', role: 'button', tabindex: '0', 'aria-label': b.ad });
      const ry = y + 17;
      el('rect', { x: 0, y, width: Wl, height: 30, fill: 'transparent', 'pointer-events': 'all' }, g);
      el('text', { x: 18, y: ry - 9 }, g).textContent = b.ad;
      el('line', { x1: R0, y1: ry, x2: 30, y2: ry, class: 'tel' }, g);
      el('line', { x1: 30, y1: ry - 6, x2: 30, y2: ry + 6, class: 'kontak' }, g);
      el('line', { x1: 40, y1: ry - 6, x2: 40, y2: ry + 6, class: 'kontak' }, g);
      el('line', { x1: 30, y1: ry, x2: 40, y2: ry, class: 'kontak-ic' }, g);
      const cikis = el('line', { x1: 40, y1: ry, x2: R1 - 28, y2: ry, class: 'tel' }, g);
      el('path', { d: `M ${R1 - 22} ${ry - 6} Q ${R1 - 28} ${ry} ${R1 - 22} ${ry + 6} M ${R1 - 14} ${ry - 6} Q ${R1 - 8} ${ry} ${R1 - 14} ${ry + 6}`, class: 'bobin' }, g);
      el('text', { x: R1 - 24, y: ry - 9 }, g).textContent = b.bob;
      el('line', { x1: R1 - 8, y1: ry, x2: R1, y2: ry, class: 'tel' }, g);
      const git = () => kaydirK(b.k);
      g.addEventListener('click', git);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); git(); } });
      basamaklar.push({ ...b, g, cikis, kapali: false });
      y += 30;
    }
    el('line', { x1: R0, y1: 4, x2: R0, y2: y, class: 'ray enerji' });
    el('line', { x1: R1, y1: 4, x2: R1, y2: y, class: 'ray' });
    svg.setAttribute('width', Wl); svg.setAttribute('height', y + 6);
    svg.setAttribute('viewBox', `0 0 ${Wl} ${y + 6}`);
    return {
      guncelle(sv) {
        for (const b of basamaklar) {
          const kapali = sv >= b.k - 0.35;
          if (kapali !== b.kapali) { b.kapali = kapali; if (kapali && calisiyor) ses.role(); }
          b.g.classList.toggle('kapali', kapali);
          const aktif = Math.abs(sv - b.k) < 0.5;
          b.g.classList.toggle('aktif', aktif);
          if (aktif) b.g.setAttribute('aria-current', 'step'); else b.g.removeAttribute('aria-current');
          b.cikis.classList.toggle('akim', kapali);
        }
      },
    };
  }
  let ladder = ladderKur();

  // ---------------------------------------------------------------- canlı I/O
  const SEV = { calisiyor: '#2ea043', uyari: '#d29922', alarm: '#f85149', bekliyor: '#8b97a3' };
  const ioTablo = $('#io-tablo');
  let ioSon = '', hmiSon = '';
  const t0 = performance.now();
  const guvenli = (f, yedek) => { try { return f() ?? yedek; } catch (e) { console.error(e); return yedek; } };
  const bit = (v) => `<span class="bit${v ? ' on' : ''}">${v ? '1' : '0'}</span>`;
  function aktifIstasyon(sv) {
    const k = Math.round(sv);
    return k >= 1 && k <= YER.bolgeler.length ? istasyon[k - 1] : null;
  }
  function ioGuncelle(sv) {
    const x = hmiAcik || aktifIstasyon(sv);
    const sure = (performance.now() - t0) / 1000;
    const sn = x ? bant.sensorler[x.b.i] : bant.sensorler[0];
    const satir = [
      ['I0.0', x ? `${Y('fotosel')} ST.${x.b.no}` : Y('fotoselGiris'), bit(sn?.dolu)],
      ['I0.1', Y('acil'), bit(true)],
      ['Q0.0', Y('motor'), bit(calisiyor)],
      ['Q0.1', Y('kule'), bit(calisiyor && (!!x || Math.floor(sure * 2) % 2 === 0))],
    ];
    const durum = $('#io-durum');
    if (x) {
      $('#io-baslik').textContent = `I/O · ST.${x.b.no}`;
      guvenli(() => x.m.degerler?.(), []).slice(0, 4).forEach(([e, v], i) => satir.push([`IW${64 + i * 2}`, kac(e), `<span class="mono">${kac(v)}</span>`]));
      const dr = guvenli(() => x.m.durum?.(), null);
      if (dr) { durum.textContent = dr.metin.toLocaleUpperCase('tr'); durum.style.color = SEV[dr.seviye] || ''; }
    } else {
      $('#io-baslik').textContent = 'I/O · HAT-01';
      durum.textContent = calisiyor ? 'RUN' : 'STOP'; durum.style.color = '';
      satir.push(['IW64', Y('hiz'), `${HIZ.toFixed(2)} m/s`]);
      satir.push(['MD10', Y('sayac'), String(bant.sayac)]);
      satir.push(['MD14', Y('sure'), `${String(Math.floor(sure / 60)).padStart(2, '0')}:${String(Math.floor(sure % 60)).padStart(2, '0')}`]);
    }
    const html = satir.map((r) => `<tr><td>${r[0]}</td><td title="${r[1]}">${r[1]}</td><td>${r[2]}</td></tr>`).join('');
    if (html !== ioSon) { ioSon = html; ioTablo.innerHTML = html; }   // değişmediyse DOM'a dokunma
  }

  // ---------------------------------------------------------------- HMI yakın plan
  let hmiAcik = null, hmiKamera = null, viewKay = 0, viewKayHedef = 0, hmiDonus = null;
  const arkaPlan = () => [$('#serit'), hatSec, $('#icerik')].filter(Boolean);
  const hmi = $('#hmi');
  function hmiAc(x) {
    if (!x || x.tur !== 'ist') return;
    hmiAcik = x;
    ses.role();
    const kp = x.m.kamera || { poz: [-3, 3.5, 6], hedef: [0, 1, 0] };
    hmiKamera = { p: x.kok.localToWorld(new THREE.Vector3(...kp.poz)), h: x.kok.localToWorld(new THREE.Vector3(...kp.hedef)) };
    viewKayHedef = innerWidth > 760 ? 0.2 : 0;
    $('#hmi-baslik').textContent = `ST.${x.b.no} · ${dl() === 'en' ? BUY(projeOf(x.b).title) : x.m.ad.toLocaleUpperCase('tr')}`;
    const p = projeOf(x.b);
    const ayr = (dl() === 'en' ? window.PROJECT_DETAILS_EN : window.PROJECT_DETAILS)?.[x.b.ist.slug];
    const mek = (x.m.mekanizmalar || []).slice(0, 4).map((t) => `<li>${kac(t)}</li>`).join('');
    $('section[data-s="proje"]', hmi).innerHTML = `
      <h3>${kac(p.title || x.m.ad)}</h3>
      <p>${kac(ayr?.summary || p.desc || x.m.kisa)}</p>
      ${mek ? `<div class="k-baslik">${kac(Y('mek'))}</div><ul class="mek" lang="tr">${mek}</ul>` : ''}
      <div class="baglar">
        <a class="btn ana" href="#/p/${x.b.ist.slug}" data-hmi-kapat>${kac(Y('projeSayfa'))}</a>
        <a class="btn" href="${fabrikaUrl(x.id)}" target="_blank" rel="noopener">${kac(Y('fab3d'))}</a>
      </div>`;
    kontrolKur(x.m);
    sekme('proje');
    hmiDonus = document.activeElement;
    hmi.hidden = false;
    document.body.classList.add('kilitli', 'hmi-acik');
    for (const el of arkaPlan()) el.inert = true;
    $('#hmi-kapat').focus({ preventScroll: true });
    for (const t of TABELALAR) t.visible = false;
  }
  function hmiKapat() {
    if (!hmiAcik) return;
    hmiAcik = null; hmiKamera = null; viewKayHedef = 0; sCizilen = -1;
    hmi.hidden = true;
    document.body.classList.remove('kilitli', 'hmi-acik');
    snapGuncelle();
    for (const el of arkaPlan()) el.inert = false;
    hmiDonus?.focus?.({ preventScroll: true });
    hmiDonus = null;
    for (const t of TABELALAR) t.visible = !TABELA_GIZLI;
  }
  function sekme(ad) {
    for (const b of $$('.hmi-sekmeler button', hmi)) b.classList.toggle('secili', b.dataset.s === ad);
    for (const sct of $$('.hmi-icerik section', hmi)) sct.hidden = sct.dataset.s !== ad;
  }
  $$('.hmi-sekmeler button', hmi).forEach((b) => b.addEventListener('click', () => sekme(b.dataset.s)));
  $('#hmi-kapat').addEventListener('click', hmiKapat);
  hmi.addEventListener('click', (e) => { if (e.target.closest('[data-hmi-kapat]')) hmiKapat(); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !e.defaultPrevented && !document.body.classList.contains('detay-acik')) hmiKapat();
  }, SIG);
  katmanlarEl.addEventListener('click', (e) => {
    const b = e.target.closest('.hmi-ac');
    if (!b) return;
    const i = +b.dataset.b;
    if (istasyon[i]) return hmiAc(istasyon[i]);
    const eski = b.textContent;
    b.disabled = true; b.textContent = Y('yukleniyor');
    istasyonuSimdiYukle(i).then((x) => { b.disabled = false; b.textContent = eski; if (x) hmiAc(x); });
  });
  async function istasyonuSimdiYukle(i) {
    const j = kuyruk.findIndex((q) => q.tur === 'ist' && q.b.i === i);
    if (j >= 0) {
      const [q] = kuyruk.splice(j, 1);
      try { await makineYukle(q.yer, 'ist', q.b); } catch (e) { console.error(e); }
    } else {
      for (let n = 0; n < 150 && !istasyon[i]; n++) await new Promise((r) => setTimeout(r, 100));   // zaten yükleniyor
    }
    return istasyon[i];
  }

  let kontrolSenk = [];
  function kontrolKur(m) {
    const kap = $('section[data-s="kontrol"]', hmi);
    kap.innerHTML = '';
    kontrolSenk = [];
    const yeni = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
    for (const k of m.kontroller || []) {
      if (k.tip === 'baslik') { const d = yeni('div', 'k-baslik'); d.textContent = k.metin.toLocaleUpperCase('tr'); kap.appendChild(d); }
      else if (k.tip === 'butonlar' || k.tip === 'basili') {
        const d = yeni('div', 'k-butonlar');
        for (const o of k.ogeler) {
          const b = yeni('button'); b.type = 'button'; b.textContent = o.metin;
          if (o.tur) b.classList.add(o.tur);
          if (k.tip === 'butonlar') b.addEventListener('click', () => { o.tik?.(); ses.role(); });
          else {
            b.addEventListener('pointerdown', () => o.bas?.());
            for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(ev, () => o.birak?.());
          }
          d.appendChild(b);
        }
        kap.appendChild(d);
      } else if (k.tip === 'kaydirici') {
        const d = yeni('label', 'k-satir');
        d.innerHTML = `<span>${kac(k.metin)}</span><span class="deger"></span><input type="range" min="${Number(k.min)}" max="${Number(k.max)}" step="${Number(k.adim ?? 1)}">`;
        const inp = $('input', d), dg = $('.deger', d);
        inp.addEventListener('input', () => k.set?.(+inp.value));
        kontrolSenk.push(() => { const v = k.get?.(); if (document.activeElement !== inp) inp.value = v; dg.textContent = `${lib.fmt(+v, (k.adim ?? 1) < 1 ? 1 : 0)} ${k.birim || ''}`; });
        kap.appendChild(d);
      } else if (k.tip === 'secim') {
        const d = yeni('label', 'k-satir');
        d.innerHTML = `<span>${kac(k.metin)}</span><select>${k.secenekler.map(([v, t]) => `<option value="${kac(v)}">${kac(t)}</option>`).join('')}</select>`;
        const sel = $('select', d);
        sel.addEventListener('change', () => { const o = k.secenekler.find(([v]) => String(v) === sel.value); k.set?.(o ? o[0] : sel.value); });
        kontrolSenk.push(() => { if (document.activeElement !== sel) sel.value = String(k.get?.()); });
        kap.appendChild(d);
      } else if (k.tip === 'anahtar') {
        const d = yeni('label', 'k-satir');
        d.innerHTML = `<span>${kac(k.metin)}</span><input type="checkbox">`;
        const c = $('input', d);
        c.addEventListener('change', () => k.set?.(c.checked));
        kontrolSenk.push(() => { c.checked = !!k.get?.(); });
        kap.appendChild(d);
      }
    }
    if (!kap.children.length) kap.innerHTML = `<p>${kac(Y('panelYok'))}</p>`;
  }
  function hmiGuncelle() {
    if (!hmiAcik) return;
    const html = guvenli(() => hmiAcik.m.degerler?.(), []).map(([e, v]) => `<tr><td>${kac(e)}</td><td>${kac(v)}</td></tr>`).join('');
    if (html !== hmiSon) { hmiSon = html; $('#hmi-degerler').innerHTML = html; }
    const dr = guvenli(() => hmiAcik.m.durum?.(), null);
    if (dr) { const el = $('#hmi-durum'); el.textContent = `● ${dr.metin.toLocaleUpperCase('tr')}`; el.style.color = SEV[dr.seviye] || ''; }
    for (const f of kontrolSenk) { try { f(); } catch { /* yoksay */ } }
  }

  // 3D'de makineye tıkla → HMI
  const ray = new THREE.Raycaster(), fare = new THREE.Vector2();
  let basNokta = null;
  function istasyonAltinda(e) {
    const r = canvas.getBoundingClientRect();
    fare.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(fare, camera);
    for (const x of istasyon) if (x && x.kutu.min.x < acikX && ray.ray.intersectsBox(x.kutu)) return x;
    return null;
  }
  canvas.addEventListener('pointerdown', (e) => { basNokta = [e.clientX, e.clientY]; });
  canvas.addEventListener('pointerup', (e) => {
    if (!calisiyor || !basNokta || hmiAcik) return;
    if (Math.hypot(e.clientX - basNokta[0], e.clientY - basNokta[1]) > 6) return;
    hmiAc(istasyonAltinda(e));
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!calisiyor || hmiAcik || e.pointerType !== 'mouse') return;
    canvas.style.cursor = istasyonAltinda(e) ? 'pointer' : '';
  });

  // ---------------------------------------------------------------- açılış ekranı yardımcıları
  const konsol = $('#konsol');
  const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
  const led = (id, cls) => { $(id).className = cls || ''; };
  const satirYaz = (html) => konsol.insertAdjacentHTML('beforeend', html + '\n');
  const ioLed = (el) => { el.innerHTML = '<i></i>'.repeat(8); return $$('i', el); };
  const diLed = ioLed($('#di-led')), dqLed = ioLed($('#dq-led'));
  let ledTarama = 0;
  const nokta = (ad, n = innerWidth < 560 ? ad.length + 3 : 30) => ad + ' ' + '.'.repeat(Math.max(2, n - ad.length)) + ' ';
  function calistir() {
    if (calisiyor) return;
    calisiyor = true;
    clearInterval(ledTarama);
    led('#led-stop'); led('#led-run', 'yesil');
    document.body.classList.add('calisiyor');
    ioGuncelle(s);
  }
  function acilisiKapat() {
    const a = $('#acilis');
    if (!a.hidden && !a.classList.contains('bitti')) {
      a.classList.add('bitti');
      setTimeout(() => { a.hidden = true; }, 900);
    }
    document.body.classList.remove('kilitli');
    calistir();
    snapGuncelle();
  }

  // dil değişimi (klasik.js yayınlar): 3D katmanın tüm metinleri yeniden yazılır
  function statikYaz() {
    const sk = Y('sekme');
    $$('.hmi-sekmeler button', hmi).forEach((b, i) => { b.textContent = sk[i] || b.textContent; });
    const kucuk = $('#basla small'); if (kucuk) kucuk.textContent = Y('basla');
    const ses2 = $('#ses'); if (ses2) ses2.textContent = Y('ses')[ses.acik ? 0 : 1];
    hmi.lang = dl();
    let not = $('#hmi-canli-not');
    if (!not) { not = document.createElement('p'); not.id = 'hmi-canli-not'; not.className = 'hmi-not mono'; $('section[data-s="canli"]', hmi)?.prepend(not); }
    not.textContent = Y('canliNot'); not.hidden = !Y('canliNot');
  }
  statikYaz();
  addEventListener('dil-degisti', async (e) => {
    DIL = e.detail?.dil === 'en' ? 'en' : 'tr';
    if (DIL === 'en') await enVeri();
    katmanlariCiz();
    ladder = ladderKur();
    for (const b of YER.bolgeler) if (b.tabela) tabelaYenile(b.tabela, tabelaSatir(b), 6.4, 1.6);
    if (kapiTabela) tabelaYenile(kapiTabela, kapiSatir(), 9, 1.6);
    statikYaz();
    ioSon = '';
    if (calisiyor) ioGuncelle(s);
  }, SIG);

  // klasik içerikten "Hatta gör"
  window.HAT_ISTASYONLAR = YER.bolgeler.map((b) => b.ist.slug);
  addEventListener('hat-git', (e) => {
    const b = YER.bolgeler.find((x) => x.ist.slug === e.detail?.slug);
    if (!b) return;
    if (location.hash.startsWith('#/p/')) { history.pushState(null, '', '#hat'); dispatchEvent(new HashChangeEvent('hashchange')); }
    acilisiKapat();
    requestAnimationFrame(() => kaydirK(b.i + 1));
  }, SIG);

  // ---------------------------------------------------------------- boyut
  let BOY = boyut(), boyutIstek = 0;
  addEventListener('resize', () => {
    if (boyutIstek) return;
    boyutIstek = requestAnimationFrame(() => {
      boyutIstek = 0;
      durakIsaretle(); snapGuncelle();   // adres çubuğu innerHeight'ı değiştirir: yakalama noktaları her seferinde yenilenir
      const [w, h] = boyut();
      if (w === BOY[0] && h === BOY[1]) return;   // mobil adres çubuğu vb.: boyut aynıysa tuval yeniden ayrılmaz
      BOY = [w, h];
      renderer.setSize(w, h, false);
      camera.aspect = w / h; fovAyarla(w, h);
      DURAK = duraklar();
    });
  }, SIG);

  // ---------------------------------------------------------------- döngü
  const saat = new THREE.Clock();
  const kullan = { PointLight: 0, SpotLight: 0 };
  let sahneHazir = false, ioT = 0, hmiT = 0, kuyrukT = 0, olcT = 0, ilkHazir = false, sCizilen = -1, calCizilen = null, kareSay = 0, kareSure = 0;
  const DPR_MAX = Math.min(devicePixelRatio, 1.75);
  let dpr = DPR_MAX;
  window.HAT_DURUM = () => ({ cizim: renderer.info.render.calls, makine: yuklu.length, kuyruk: kuyruk.length, s, calisiyor, dpr });
  const olc = new URLSearchParams(location.search).has('olc') ? { upd: {}, render: 0 } : null;
  // ölçüm (yalnız ?olc): kare süreleri, makine güncelleme süreleri, derlenmiş program sayısı
  window.HAT_OLCUM = () => olc && { ...olc, upd: { ...olc.upd }, prog: renderer.info.programs.length, kare: renderer.info.render.frame, progAd: renderer.info.programs.map((x) => (x.name || '(adsız)') + '#' + x.id), progAnahtar: renderer.info.programs.map((x) => x.id + '|' + (x.cacheKey || '')) };
  // ?olc: ekranda küçük ölçüm satırı (telefonda gerçek kare hızını görmek için; normal ziyaretçide yok)
  if (olc) {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:6px;bottom:6px;z-index:9999;font:11px/1.3 monospace;color:#39c5cf;background:#0b1117cc;padding:3px 6px;border-radius:4px;pointer-events:none';
    document.body.append(el);
    let n = 0, t0 = performance.now(), enKotu = 0, son = t0;
    const say = (t) => {
      if (kapandi) return;
      n++; enKotu = Math.max(enKotu, t - son); son = t;
      if (t - t0 > 1000) {
        const d = window.HAT_DURUM?.() || {};
        el.textContent = `${Math.round((n * 1000) / (t - t0))} fps · en uzun ${Math.round(enKotu)} ms · dpr ${d.dpr} · çağrı ${renderer.info.render.calls} · makine ${d.makine}`;
        n = 0; t0 = t; enKotu = 0;
      }
      requestAnimationFrame(say);
    };
    requestAnimationFrame(say);
  }
  window.HAT_OLCUM_SIFIRLA = () => { if (olc) { olc.tepe = 0; olc.upd = {}; } };
  // ?olc: kategori başına çizim çağrısı (kategoriyi gizleyip bir kez çizer, farkı verir)
  window.HAT_KATEGORI = () => {
    if (!olc) return null;
    const say = () => { renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera); return renderer.info.render.calls; };
    const gizle = (liste, f) => { const e = liste.map((o) => o.visible); liste.forEach((o) => { o.visible = false; }); const c = f(); liste.forEach((o, i) => { o.visible = e[i]; }); return c; };
    const top = say();
    const sonuc = { toplam: top };
    // gölge geçişi info'yu sıfırlamadan önce çizilir: autoReset kapalıyken ölç
    const auEski = renderer.shadowMap.autoUpdate;
    renderer.info.autoReset = false; renderer.info.reset(); renderer.shadowMap.needsUpdate = true; renderer.render(scene, camera);
    const golgeli = renderer.info.render.calls; renderer.info.reset();
    renderer.shadowMap.autoUpdate = false; renderer.shadowMap.needsUpdate = false; renderer.render(scene, camera);
    sonuc.golge = golgeli - renderer.info.render.calls; renderer.shadowMap.autoUpdate = auEski; renderer.info.autoReset = true;
    const mk = new Set(yuklu.map((x) => x.kok));
    const ortam = scene.children.filter((o) => !o.isLight && !mk.has(o) && o.visible);
    sonuc.ortam = top - gizle(ortam, say);
    const gor = yuklu.filter((x) => x.kok.visible);
    const yakin = (x) => x.kutu.distanceToPoint(camera.position) < 30;
    sonuc.istasyon = top - gizle(gor.filter((x) => x.tur === 'ist').map((x) => x.kok), say);
    sonuc.arkaAktif = top - gizle(gor.filter((x) => x.tur !== 'ist' && yakin(x)).map((x) => x.kok), say);
    sonuc.arkaDonuk = top - gizle(gor.filter((x) => x.tur !== 'ist' && !yakin(x)).map((x) => x.kok), say);
    sonuc.arkaAktifAd = gor.filter((x) => x.tur !== 'ist' && yakin(x)).map((x) => x.id).join(',');
    sonuc.ucgen = renderer.info.render.triangles;
    const gk = {};
    for (const o of scene.children) { if (!o.visible) continue; let n = 0; o.traverseVisible((c) => { if (c.castShadow && (c.isMesh) && c.layers.mask === 1) n++; }); if (n) { const ad = o.userData.makineId || o.type; gk[ad] = (gk[ad] || 0) + n; } }
    sonuc.golgeKaynak = gk;
    return sonuc;
  };
  let rafId = 0, gorunur = true, kapandi = false;
  const dongu = () => { if (!rafId && !kapandi) { saat.getDelta(); rafId = requestAnimationFrame(kare); } };
  const gozcu = new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; if (gorunur) dongu(); ses.seviye(); });
  gozcu.observe(hatSec);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) dongu(); ses.seviye(); }, SIG);
  function kare() {
    rafId = 0;
    // hat görünmüyorsa / sekme gizliyse döngü DURUR (CPU/GPU/pil); IntersectionObserver yeniden başlatır.
    // Arka plan makine yüklemesi de bununla durur: içerik okunurken ana iş parçacığı meşgul edilmez.
    if (kapandi || document.hidden || (!gorunur && !hmiAcik)) return;
    rafId = requestAnimationFrame(kare);
    const dt = Math.min(saat.getDelta(), 0.05);
    const t = saat.elapsedTime;
    // makine kurmak ana iş parçacığını birkaç yüz ms tutar: yalnız kaydırma dururken (takılma hissedilmesin)
    if ((kuyrukT += dt) > 0.2 && ilkHazir && !hmiAcik && performance.now() - sonKaydirma > 400 && Math.abs(s - sHedef) < 0.02) { kuyrukT = 0; kuyrukIsle(); }
    if (!sahneHazir) return;   // derlenmeden çizme
    const _k0 = performance.now();
    s = lerp(s, sHedef, 1 - Math.exp(-(BOY[0] / BOY[1] < 0.9 ? 4.5 : 7) * dt));   // telefonda daha sakin takip
    if (Math.abs(s - sHedef) < 1e-4) s = sHedef;

    let hedef = durakKonum(s);
    if (!calisiyor && !azH) { hedef.p.x += Math.sin(t * 0.25) * 0.6; hedef.p.y += Math.sin(t * 0.33) * 0.15; }
    if (hmiKamera) hedef = hmiKamera;
    const k = 1 - Math.exp(-(hmiKamera ? 3.2 : 5) * dt);
    kamP.lerp(hedef.p, k); kamH.lerp(hedef.h, k);
    camera.position.copy(kamP); camera.lookAt(kamH);
    viewKay = lerp(viewKay, viewKayHedef, 1 - Math.exp(-5 * dt));
    const [w, h] = BOY;
    // telefonda metin alt yarıyı kaplar: görüntü yukarı kaydırılır, makineler üst yarıda kalır
    const oy = !hmiAcik && w / h < 0.9 ? h * 0.07 : 0;
    if (viewKay > 0.002 || oy) camera.setViewOffset(w, h, w * viewKay, oy, w, h);
    else if (camera.view?.enabled) camera.clearViewOffset();

    gunes.position.set(kamH.x + 9, 22, 14);
    gunes.target.position.set(kamH.x, 0, -2);

    acikX = hmiAcik ? 1e4 : (calisiyor ? kamH.x + 9 : kamH.x - 4);
    KESME.uAcikX.value = acikX;
    telDuz.constant = -acikX;
    let perdeO = 0;
    for (const x of istasyon) {
      if (!x) continue;
      const yari = Math.min((x.kutu.max.x - x.kutu.min.x) / 2, 12) + 0.4;
      const mx = (x.kutu.max.x + x.kutu.min.x) / 2;
      if (Math.abs(acikX - mx) < yari) { perdeO = 0.16 * (1 - Math.abs(acikX - mx) / yari) + 0.05; perde.position.z = Math.max((x.kutu.max.z + x.kutu.min.z) / 2, -3); }
    }
    perde.position.x = acikX;
    perde.material.opacity = lerp(perde.material.opacity, perdeO, 1 - Math.exp(-8 * dt));

    const _k1 = performance.now();
    // görünürlük: sis sınırının ötesi çizilmez; tel yalnız katılaşmamış istasyonda; güncelleme yalnız yakında
    let enYakin = null, enYakinD = 1e9;
    for (const x of yuklu) {
      const d = x.kutu.distanceToPoint(camera.position);
      const gor = d < 82 || x === hmiAcik;
      if (x.kok.visible !== gor) x.kok.visible = gor;
      const tel = x.kok.userData.tel;
      if (tel) { const lazim = acikX < x.kutu.max.x + 0.5; if (tel.visible !== lazim) tel.visible = lazim; }
      // three her karede TÜM nesnelerin dünya matrisini yeniden hesaplar; güncellenmeyen (donmuş/uzak) makinenin
      // matrisi değişmez → onları matris güncellemesinden çıkar (telefonda karenin en büyük CPU kalemiydi)
      const guncel = gor && (d < 30 || x === hmiAcik);
      if (x.kok.matrixWorldAutoUpdate !== guncel) x.kok.matrixWorldAutoUpdate = guncel;
      if (guncel) { x.donukT = 0; if (x.anlik) anlikBoz(x); }
      else if (gor && OPT.birlestir && !x.anlik && (x.donukT = (x.donukT || 0) + dt) > 0.6 && !donukKuyruk.includes(x)) donukKuyruk.push(x);
      if (guncel) {
        const u0 = performance.now();
        try { x.m.update(dt, t); } catch (e) { console.error(e); x.m.update = () => {}; }
        if (olc) olc.upd[x.id] = (olc.upd[x.id] || 0) * 0.9 + (performance.now() - u0) * 0.1;
      }
      if (x.tur === 'ist') { const dx = Math.abs(x.merkez.x - kamH.x); if (dx < enYakinD) { enYakinD = dx; enYakin = x; } }
    }
    // makine ışıkları → havuz (yakından uzağa; havuz dolunca kalanlar sönük)
    kullan.PointLight = 0; kullan.SpotLight = 0;
    for (const mi of makineIsiklari) {
      const k = mi.kaynak, tip = k.type, h = havuz[tip]?.[kullan[tip]];
      k.visible = false;
      if (!h || !mi.x || !mi.x.kok.visible || k.intensity <= 0) continue;   // mi.x: makine kurulumu bitmeden boş
      kullan[tip]++;
      k.updateWorldMatrix(true, false);
      h.position.setFromMatrixPosition(k.matrixWorld);
      h.color.copy(k.color); h.intensity = k.intensity; h.distance = k.distance; h.decay = k.decay;
      if (tip === 'SpotLight') {
        h.angle = k.angle; h.penumbra = k.penumbra;
        k.target.updateWorldMatrix(true, false);
        h.target.position.setFromMatrixPosition(k.target.matrixWorld);
      }
    }
    for (const tip in havuz) for (let i = kullan[tip]; i < havuz[tip].length; i++) havuz[tip][i].intensity = 0;
    if (enYakin) {
      spot.target.position.lerp(enYakin.merkez, 1 - Math.exp(-4 * dt));
      spot.position.set(spot.target.position.x + 1, 9, spot.target.position.z + 6);
    }
    const _k2 = performance.now();
    bantGuncelle(calisiyor ? t : 0);
    const _k3 = performance.now();
    if (Math.abs(s - sCizilen) > 1e-4 || calisiyor !== calCizilen || katmanKirli) {
      sCizilen = s; calCizilen = calisiyor; katmanKirli = false;
      katmanGuncelle(s);
      ladder.guncelle(calisiyor ? s : -1);
    }
    // uyarlamalı çözünürlük: kare süresi uzunsa piksel oranını düşür, rahatsa geri al
    kareSay++; kareSure += dt;
    if (kareSure > 2) {
      const fps = kareSay / kareSure; kareSay = 0; kareSure = 0;
      const eski = dpr;
      if (fps < 42 && dpr > 1) dpr = Math.max(1, dpr - 0.25);
      else if (fps > 58 && dpr < DPR_MAX) dpr = Math.min(DPR_MAX, dpr + 0.25);
      if (dpr !== eski) { renderer.setPixelRatio(dpr); renderer.setSize(...BOY, false); }
    }
    if ((ioT += dt) > 0.25) { ioT = 0; if (calisiyor) ioGuncelle(s); }
    if ((hmiT += dt) > 0.25) { hmiT = 0; hmiGuncelle(); }
    matrisGuncelle();
    // telefonda gölge haritası iki karede bir (harita + matrisi birlikte kalır: kamera kayınca gölge kaymaz,
    // yalnız hareketli parçanın gölgesi 30 Hz güncellenir)
    if (GOLGE_SEYREK) renderer.shadowMap.needsUpdate = (golgeSay = (golgeSay + 1) % 2) === 0;
    const r0 = performance.now();
    renderer.render(scene, camera);
    if (olc) { const rd = performance.now() - r0; olc.render = olc.render * 0.9 + rd * 0.1; olc.tepe = Math.max(olc.tepe || 0, rd);
      const P = olc.parca ||= { bas: 0, makine: 0, bant: 0, diger: 0, cizim: 0 }; const a = 0.1;
      P.bas += ((_k1 - _k0) - P.bas) * a; P.makine += ((_k2 - _k1) - P.makine) * a; P.bant += ((_k3 - _k2) - P.bant) * a; P.diger += ((r0 - _k3) - P.diger) * a; P.cizim += (rd - P.cizim) * a; }
    if (donukKuyruk.length && Math.abs(s - sHedef) < 0.003) donukIsle(performance.now() + 5);
    if (window.HAT_OLC && (olcT += dt) > 2) { olcT = 0; console.debug('[hat]', JSON.stringify(window.HAT_DURUM())); }
  }

  $('#basla').addEventListener('click', () => { ses.role(); scrollTo(0, hatSec.offsetTop); sHedef = s = 0; setTimeout(acilisiKapat, 300); });
  $('#atla').addEventListener('click', () => {
    acilisiKapat();
    (document.getElementById('kimim') || document.getElementById('icerik'))?.scrollIntoView({ behavior: 'auto' });
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || e.target.closest?.('button,a,input,select,textarea')) return;
    if (!$('#acilis').hidden && !$('#basla').disabled && !calisiyor) $('#basla').click();
  }, SIG);

  const OPT = { birlestir: true, matris: true };
  const GOLGE_SEYREK = matchMedia('(pointer: coarse)').matches;
  let golgeSay = 0;
  if (GOLGE_SEYREK) renderer.shadowMap.autoUpdate = false;
  if (olc) window.HAT_OPT = (o) => { Object.assign(OPT, o); if (!OPT.birlestir) for (const x of yuklu) if (x.anlik) anlikBoz(x); return { ...OPT }; };
  function matrisGuncelle() {
    for (const o of scene.children) {
      if (o.matrixWorldAutoUpdate === false && OPT.matris) continue;
      o.updateMatrixWorld();
    }
  }

  // ---------------------------------------------------------------- donuk makine anlık birleşimi
  // Uzaktaki makine güncellenmezken (donuk) görüntüsü değişmez: o anki pozuyla tüm opak parçaları malzeme
  // başına tek mesh'e toplanır (Sanal Fabrika'nın sabitle()'si hareketli parçaları dışarıda bırakır; donukken
  // onlar da sabittir). Asıl parçalar katman maskesiyle çizimden çıkar (görünürlükleri modülün kalır).
  // Makine yeniden güncellenmeye başladığı karede birleşim atılır → görüntü birebir aynı.
  const donukKuyruk = [];
  let donukIs = null;
  const _ters = new THREE.Matrix4(), _rel = new THREE.Matrix4();
  const varsayilanOBR = THREE.Object3D.prototype.onBeforeRender;
  function birlesebilir(o) {
    if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh || Array.isArray(o.material)) return false;
    const mt = o.material, g = o.geometry;
    if (mt.transparent || mt.transmission > 0 || o.layers.mask !== 1 || o.onBeforeRender !== varsayilanOBR) return false;
    if (!g.attributes.position || g.morphAttributes.position || g.drawRange.start !== 0 || g.drawRange.count !== Infinity) return false;
    for (const k in g.attributes) if (g.attributes[k].isInterleavedBufferAttribute) return false;
    return true;
  }
  function* anlikUret(x) {
    const kok = x.kok;
    kok.updateMatrixWorld(true);
    _ters.copy(kok.matrixWorld).invert();
    const kovalar = new Map();
    const gez = (o) => {
      if (!o.visible) return;
      if (birlesebilir(o)) {
        const g = o.geometry;
        _rel.multiplyMatrices(_ters, o.matrixWorld);
        const ters = _rel.determinant() < 0;
        const adlar = Object.keys(g.attributes).sort().map((k) => { const a = g.attributes[k]; return `${k}:${a.itemSize}:${a.normalized}:${a.array.constructor.name}`; }).join(',');
        const anahtar = `${o.material.id}|${o.castShadow}|${o.receiveShadow}|${o.renderOrder}|${g.index ? 1 : 0}|${adlar}`;
        let k = kovalar.get(anahtar);
        if (!k) kovalar.set(anahtar, (k = { o, list: [] }));
        k.list.push({ o, rel: _rel.clone(), ters });
      }
      for (const c of o.children) gez(c);
    };
    gez(x.m.group);
    yield;
    const grup = new THREE.Group();
    grup.matrixAutoUpdate = false;
    const gizlenen = [];
    for (const k of kovalar.values()) {
      if (k.list.length < 2) continue;
      const geos = k.list.map(({ o, rel, ters }) => {
        const gg = new THREE.BufferGeometry();
        for (const ad in o.geometry.attributes) gg.setAttribute(ad, o.geometry.attributes[ad].clone());
        if (o.geometry.index) gg.setIndex(o.geometry.index.clone());
        gg.applyMatrix4(rel);
        if (ters) {   // aynalı parça: üçgen sarımını çevir (birleşik mesh'in determinantı pozitif)
          if (gg.index) { const ix = gg.index.array; for (let i = 0; i + 2 < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } }
          else for (const ad in gg.attributes) {
            const a = gg.attributes[ad].array, n = gg.attributes[ad].itemSize;
            for (let v = 0; v + 2 < gg.attributes[ad].count; v += 3) for (let c = 0; c < n; c++) { const i1 = (v + 1) * n + c, i2 = (v + 2) * n + c; const t = a[i1]; a[i1] = a[i2]; a[i2] = t; }
          }
        }
        return gg;
      });
      let mg = null;
      try { mg = mergeGeometries(geos, false); } catch { mg = null; }
      for (const gg of geos) gg.dispose();
      if (mg) {
        const m = new THREE.Mesh(mg, k.o.material);
        m.castShadow = k.o.castShadow; m.receiveShadow = k.o.receiveShadow; m.renderOrder = k.o.renderOrder;
        m.matrixAutoUpdate = false; m.raycast = () => {};
        grup.add(m);
        for (const { o } of k.list) gizlenen.push(o);
      }
      yield;
    }
    return { grup, gizlenen };
  }
  function donukIsle(sinir) {
    while (performance.now() < sinir) {
      if (!donukIs) {
        const x = donukKuyruk.shift();
        if (!x) return;
        if (x.anlik || x.kok.matrixWorldAutoUpdate || !x.kok.visible) continue;   // bu arada canlandı / uzaklaştı
        donukIs = { x, it: anlikUret(x) };
      }
      const { x, it } = donukIs;
      if (x.kok.matrixWorldAutoUpdate) { donukIs = null; continue; }   // üretim sürerken canlandı: bırak
      const r = it.next();
      if (!r.done) continue;
      donukIs = null;
      const { grup, gizlenen } = r.value;
      if (!grup.children.length) { x.anlik = { grup: null, gizlenen: [] }; continue; }
      for (const o of gizlenen) o.layers.disableAll();
      x.kok.add(grup);
      grup.updateMatrixWorld(true);
      x.anlik = { grup, gizlenen };
    }
  }
  function anlikBoz(x) {
    const a = x.anlik; x.anlik = null; x.donukT = 0;
    if (!a.grup) return;
    for (const o of a.gizlenen) o.layers.set(0);
    x.kok.remove(a.grup);
    for (const m of a.grup.children) m.geometry.dispose();
  }

  // sabit ortam (zemin, ızgara, konveyör gövdesi, tabelalar, kapı): matrisleri bir kez hesaplanır, sonra dondurulur.
  // Hareket edenler hariç: ışıklar, ışık hedefleri (Object3D), tarama perdesi. Makineler döngüde ayrıca yönetilir.
  function statikDondur() {
    scene.updateMatrixWorld(true);
    for (const o of scene.children) {
      if (o.isLight || o.type === 'Object3D' || o === perde || o.userData.makineId) continue;
      o.matrixWorldAutoUpdate = false;
    }
  }

  // ---------------------------------------------------------------- temizlik (ana.js hatsiz() çağırır)
  function kapat() {
    kapandi = true;
    ac.abort();
    gozcu.disconnect();
    if (rafId) cancelAnimationFrame(rafId);
    clearInterval(ledTarama);
    try { ses.ctx?.close(); } catch { /* yoksay */ }
    window.HAT_KAPANDI = true;
    // bekleyen paralel derlemeler bitince (en çok 3 sn) GPU kaynakları bırakılır
    Promise.race([Promise.allSettled([...bekleyenDerleme]), bekle(3000)]).then(() => { renderer.dispose(); renderer.forceContextLoss(); });
  }
  window.HAT_KAPAT = kapat;
  const sinirli = (p, ms) => Promise.race([p, bekle(ms)]);   // takılan bir bekleme START'ı sonsuza dek kilitlemesin

  dongu();

  if (acilisAtla || window.HAT_ATLANDI) {
    // derin bağlantı: açılış yok, kilit yok; hat kendi kendine RUN'a geçer
    $('#acilis').hidden = true;
    await sinirli(Promise.all([document.fonts.ready.catch(() => {}), lib.dokaLogoHazir]), 4000);
    await sinirli(derle(scene), 8000);
    sahneHazir = true;
    statikDondur();
    const ilk = kuyruk.shift();
    try { await makineYukle(ilk.yer, 'ist', ilk.b); } catch (e) { console.error(e); }
    ilkHazir = true;
    calistir();
  } else {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    scrollTo(0, 0);
    $('#acilis').hidden = false;
    document.body.classList.add('kilitli');
    ledTarama = setInterval(() => { for (const l of [...diLed, ...dqLed]) l.classList.toggle('on', Math.random() > 0.6); }, 140);
    for (const id of ['#led-run', '#led-stop', '#led-err', '#led-maint']) led(id, id === '#led-err' ? 'kirmizi' : id === '#led-run' ? 'yesil' : 'sari');
    const B = Y('boot');
    satirYaz(`<span class="soluk">${kac(B.ilk)}</span>`);
    await bekle(380);
    led('#led-run'); led('#led-err'); led('#led-maint'); led('#led-stop', 'sari');
    satirYaz(`&gt; ${nokta(B.post)}<span class="ok">OK</span>`); await bekle(200);
    satirYaz(`&gt; ${nokta(B.bellek)}<span class="ok">OK</span>`); await bekle(180);
    satirYaz(`&gt; ${nokta(B.gorev)}<span class="ok">${B.aktif}</span>`); await bekle(160);
    satirYaz(`&gt; ${nokta('PROFINET hat-01')}<span class="ok">LINK</span>`); await bekle(140);
    await sinirli(Promise.all([document.fonts.ready.catch(() => {}), lib.dokaLogoHazir]), 4000);
    iz('fontlar');
    await sinirli(derle(scene), 8000);
    iz('sahne-derlendi');
    sahneHazir = true;
    statikDondur();
    const ilk = kuyruk.shift();
    satirYaz(`&gt; ${nokta(`${B.modul} ${ilk.yer.id}.js`)}<span id="m-ilk" class="sari">${B.yuk}</span>`);
    try { await makineYukle(ilk.yer, 'ist', ilk.b); $('#m-ilk').className = 'ok'; $('#m-ilk').textContent = 'OK'; }
    catch (e) { console.error(e); $('#m-ilk').textContent = B.atlandi; }
    // ortam + ilk makine: paralel derleme (açılış animasyonu donmasın)
    await sinirli(derle(scene), 8000);
    ilkHazir = true;   // açılış ekranında beklerken sıradaki makineler yüklenmeye başlar
    satirYaz(`&gt; ${nokta(B.bolgeler)}<span class="ok">${B.hazir}</span>`); await bekle(160);
    satirYaz(`&gt; ${nokta(B.arka)}<span class="soluk">${B.bekle}</span>`); await bekle(160);
    satirYaz(`&gt; MOD: STOP → RUN <span class="sari">${kac(B.son)}</span>`);
    iz('START');
    $('#basla').disabled = false;
    $('#basla').focus({ preventScroll: true });
  }
  dispatchEvent(new CustomEvent('hat-hazir'));
  return kapat;
}

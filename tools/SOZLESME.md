# Portföy sitesi — parçalar arası sözleşme

Tek sayfa: üstte 3D üretim hattı (`#hat`, hat.js), altında klasik içerik (`#icerik`, klasik.js).
Yerel: `python tools/sunucu.py` → http://localhost:8765/  (`?hat=0` = 3D'siz). Kök: index.html, ana.js, hat.js, klasik.js, veri.js (+ .en).

## Dosya sahipliği
| Dosya | Sahibi | Not |
|---|---|---|
| index.html, ana.js, stil.css, hat.js, sunucu.py | 3D/iskelet | klasik tarafı DEĞİŞTİRMEZ |
| klasik.js, klasik.css | klasik içerik | 3D tarafı değiştirmez |
| veri.js | ortak, salt okunur | içerik TR; yeni metin uydurulmaz |

## DOM
- `#serit` üst şerit (index.html'de hazır): `#menu a[data-bolum]` → `#hat #vakalar #projeler #yetkinlik #kariyer #iletisim`; `#dil` (TR·EN düğmesi, **klasik.js yönetir**), `#menu-ac` (mobil, ana.js).
- `main#icerik` içine klasik.js şu bölümleri çizer, bu sırayla ve bu id'lerle:
  `#kimim` (30 sn'de kimim + şu anki görev + CV/LinkedIn/iletişim), `#vakalar`, `#projeler`, `#yetkinlik`, `#kariyer`, `#iletisim`, sonra altbilgi.
- `#detay` (proje ayrıntısı katmanı) ve `#isik-kutusu` (galeri) — klasik.js yönetir.
- `body.icerikte` → kaydırma hat bölümünün altına geçti (ana.js koyar). `body.hatsiz` → 3D yok.
- `body.kilitli` → sayfa kaydırması kapalı (yalnız hat.js açılış/HMI sırasında koyar). Ayrıntı katmanı kendi kilidini `body.detay-acik` ile yapmalı.

## Modül arayüzü
- `klasik.js`: `export async function klasikKur()` → içerik çizilir, `#/p/<slug>` yönlendirmesi kurulur. Döndürür: `{ projeAc(slug), filtrele({ kat, beceri }) }`.
- Hatta göster: `window.HAT_ISTASYONLAR` (hat.js koyar; slug dizisi: `pompa-test, welding, container, solarbot, personal-projects`). Bir proje bu listedeyse "Hatta gör" düğmesi `window.dispatchEvent(new CustomEvent('hat-git', { detail: { slug } }))` yollar. Liste yoksa düğme gösterilmez.
- Sanal Fabrika: `PROJECT_DETAILS[slug].fabrika = [{id, ad}]` → `fabrikaUrl(id)` ("3D'de gör ↗", yeni sekme).

## Veri
`import { VERI, KISI, KATEGORI, KOK, FABRIKA, fabrikaUrl, webImg, webVid } from './veri.js'`
- `VERI.projeler[]`: `{slug, cat, badge, img, title, desc, tags[], metric, featured?}`
- `VERI.beceriler[]`: `{title, items[]}` · `VERI.basarilar[]` (Doka maddeleri) · `VERI.bilgiler[]` `{k, v}`
- `KISI`: ad, unvan, simdi, hero, hakkimda[], iletisim[], cv{tr,en}, iletisimMetin, izinNotu, kariyer[]
- Proje ayrıntıları: `KOK + 'project-details.js'` klasik `<script>` olarak yüklenir → `window.PROJECT_DETAILS[slug]`
  alanlar: `fabrika metrics summary body tech highlights results gallery videos sim makineler`
- Bütün göreli varlık yolları `KOK +` ile kurulur (`images/...`, `assets/...`). Web sürümü yoksa `onerror` ile asıl dosyaya dön.

## Görsel dil (stil.css :root)
`--bg #0b1117 · --panel #121a22 · --panel2 #17212b · --cizgi #26323f · --metin #dfe6ec · --soluk #8b97a3 · --vurgu #39c5cf (camgöbeği) · --sari #f2c200 (ikaz) · --yesil #2ea043 · --kirmizi #f85149 · --mono "JetBrains Mono"`; gövde yazısı "Space Grotesk".
Endüstriyel editöryal: koyu zemin, büyük sıkı başlıklar, mono teknik etiketler (`ST.01 · TEST`), ince çizgi ızgaralar, tip etiketi / pano estetiği, ikaz sarısı yalnız vurgu için. Tek tema (koyu).

## three.js sürümü (DİKKAT)
- `three` portföyün KÜÇÜLTÜLMÜŞ kopyasından gelir: `/assets/vendor/three/three.{module,core}.min.js` (r184, esbuild ile fabrikanın
  `vendor/three` dosyalarından üretildi). Eklentiler (`three/addons/`), `lib.js` ve makineler `/fabrika/`'dan gelir.
- Sanal Fabrika three'yi YÜKSELTİRSE bu iki kopyayı da aynı sürümden yeniden üret (yoksa makineler farklı çekirdekle çalışır):
  `esbuild <fabrika>/vendor/three/three.core.js --minify --format=esm --legal-comments=eof --outfile=assets/vendor/three/three.core.min.js`
  (aynısı three.module.js için; sonra .min.js içindeki `"./three.core.js"` → `"./three.core.min.js"`).
- Kart kapakları için `images/web/<ad>-480.webp` varyantları var (srcset). Yeni proje eklenince bunlar da üretilmeli.

## Sağlamlık sözleşmesi
- `window.HAT_KAPAT` (hat.js): 3D'yi tümüyle kapatır (döngü, dinleyiciler, GPU). `window.HAT_YOK(neden)` (ana.js): 3D'siz moda geçer.
- project-details.js 8 sn'de gelmezse içerik ayrıntısız çizilir; proje sayfası kart verisiyle açılır.

## İçerik kuralları
- Yalnız var olan metin. Yeni sonuç/metrik uydurulmaz (Kaan metrikleri bilerek kaldırdı: 5924f0a, 496588b).
- Ücret vb. gizli bilgi yok. Müşteri adı yazılmaz.
- İngilizce: arayüz metinleri `METIN.en` ile; proje içerikleri sonraki aşama (EN seçilince içerik TR kalır, küçük not).

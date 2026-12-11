# Kaan Kırşan — Portfolyo

Canlı site: **https://kaankirsan.github.io** · Sanal fabrika: **https://kaankirsan.github.io/fabrika/** (ayrı depo: `kaankirsan/fabrika`)

Tek sayfa: üstte tarayıcıda gezilen **3D üretim hattı** (5 bölge; makineler Sanal Fabrika'nın modülleri), altında
**klasik içerik** (kimim, öne çıkan projeler, filtreli tüm projeler, yetkinlik → proje, kariyer, iletişim) ve
`#/p/<slug>` proje ayrıntıları. TR / EN. Parçalar arası sözleşme: `tools/SOZLESME.md`.

## Yapı

```
index.html            Kabuk: <head> (OG/Twitter, JSON-LD, GoatCounter), PLC açılışı, üst şerit, #hat, #icerik
ana.js                Giriş: klasik içerik ve 3D'yi paralel/bağımsız kurar; 3D bozulursa sayfa içerikle sürer (?hat=0)
hat.js                3D hat (three.js): bölgeler, istasyonlar, HMI, canlı I/O, ladder, ses; /fabrika/js/machines/<id>.js
klasik.js/.css        Klasik içerik, proje ayrıntısı, ışık kutusu, TR/EN
stil.css              Ortak görsel dil (SCADA paleti) + 3D katmanı
veri.js / veri.en.js  Sayfa içeriği (TR / EN): projeler, beceriler, kariyer, iletişim
project-details.js    window.PROJECT_DETAILS: proje ayrıntıları (#/p/<slug>); .en.js İngilizcesi (aynı yapı)
assets/vendor/three/  three r184, küçültülmüş (importmap 'three' buraya; fabrika sürüm yükseltirse yeniden üret)
assets/fonts/         404.html'in yazı tipleri; ana sayfa /fabrika/vendor/fonts'u kullanır
assets/*.pdf          CV: Kaan_Kırşan_Detailed_CV.pdf (TR, eski bağlantılar için ad korunur), Kaan_Kirsan_CV_EN.pdf
images/projects/      Orijinal proje fotoğrafları ve videoları: YALNIZ YERELDE (.gitignore), depoya girmez
images/web/           Web sürümleri: <ad>-480/800/1600.webp (srcset), <ad>-web.mp4
images/fabrika/       Sanal fabrika görüntüleri; vaka-<makine>.mp4/.webp = öne çıkan projelerin 3D döngüleri
404.html              Eski /projects/<slug>.html adreslerini #/p/<slug>'a yönlendirir
service-worker.js     Eski portföy önbelleğini ('portfolio-') temizleyip kendini kaldıran "kill switch"
tools/                Geliştirme (yayına girmez): sunucu.py, optimize-media.py, SOZLESME.md
```

## Yeni görsel / video eklerken

1. Dosyayı `images/projects/` altına koy, `project-details.js` (ve `.en.js`) içinde galeriye/videolara ekle.
   Bu klasör depoya girmez; orijinaller bilgisayarında (ve yedeğinde) kalır.
2. Web sürümlerini üret: `python -I tools/optimize-media.py hepsi` (Pillow + ffmpeg). Kart kapağıysa 480'lik
   sürüm de gerekir (`images/web/<ad>-480.webp`).
3. Yalnız `images/web/` altındaki yeni dosyaları commit'le. Web sürümü yoksa sitede o görsel/video görünmez,
   çünkü yedek olarak açılan orijinal artık yayında değil.

Neden: orijinaller ve eski sürümleri depoyu 2 GB'ın üstüne çıkarıyordu (GitHub Pages için önerilen sınır 1 GB).

## Yerelde çalıştırma

```
python tools/sunucu.py
```
→ `http://localhost:8765/` (`/fabrika/`'yı kardeş klasördeki Sanal Fabrika'ya bağlar; 3D için gerekli).

## Yayın

`main` dalına push → GitHub Pages 1–2 dakika içinde yayınlar.

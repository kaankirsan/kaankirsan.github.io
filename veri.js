// veri.js — sitenin TÜM içeriği (TR). Eski index.html dizilerinden çıkarıldı (2026-12-09).
// Proje ayrıntıları ayrı dosyada kalır: ../project-details.js -> window.PROJECT_DETAILS (aynı slug anahtarlarıyla).
// KOK: sitenin kökü (new URL("../") kökte yine kökü verir; alt klasörde de doğru çalışır).
export const KOK = new URL("../", import.meta.url).href;
export const FABRIKA = KOK + "fabrika/";
export const fabrikaUrl = (id) => FABRIKA + (id ? "?m=" + encodeURIComponent(id) : "");
export const KATEGORI = {
 "iot": "Enerji & IoT",
 "robotik": "Robotik",
 "test": "Test sistemleri",
 "otomasyon": "Otomasyon",
 "savunma": "Savunma",
 "kisisel": "Kişisel & Ar-Ge"
};
export const KISI = {
 "ad": "Kaan Kırşan",
 "unvan": "Elektrik-Elektronik Mühendisi",
 "konum": "Eskişehir, Türkiye",
 "simdi": {
  "kurum": "OEDAŞ · Osmangazi Elektrik Dağıtım A.Ş.",
  "kisa": "OEDAŞ",
  "birim": "Yatırım Planlama",
  "rol": "Elektrik-Elektronik Mühendisi",
  "bas": "ARALIK 2026"
 },
 "hero": {
  "baslik": [
   "Kritik Sistemleri",
   "Tasarımdan Sahaya",
   "Ayakta Tutuyorum"
  ],
  "metin": "Elektrik dağıtımından savunma test sistemlerine, üretim hatlarından robotlara; donanım, pano, PLC/SCADA ve yazılımı tek elden kurup sahada çalışır halde teslim eden bir Elektrik-Elektronik Mühendisiyim."
 },
 "hakkimda": [
  "Aralık 2026'dan bu yana OEDAŞ'ın Yatırım Planlama biriminde çalışıyorum. Öncesinde altı yıl, Ekim 2025'e kadar kurucu ortak olarak, Doka Mühendislik'te endüstriyel otomasyon ve robotik projeleri yürüttüm. Görüntü işleme, motor kontrolü ve PLC sistemleri temel uzmanlık alanlarım; gömülü sistemler, IoT ve web geliştirme tarafında da üretim yapıyorum.",
  "Dinamik, veriye dayalı karar alan ve kriz anlarında soğukkanlılığını koruyan bir yapım var. Amacım teknolojik sınırları zorlayan, yüksek kalite standartlarına sahip disiplinlerarası ekiplerde değer yaratmak."
 ],
 "iletisim": [
  {
   "k": "E-POSTA",
   "v": "kaankirsan@outlook.com",
   "href": "mailto:kaankirsan@outlook.com"
  },
  {
   "k": "TELEFON",
   "v": "+90 536 440 57 27",
   "href": "tel:+905364405727"
  },
  {
   "k": "WHATSAPP",
   "v": "Direkt mesaj",
   "href": "https://wa.me/905364405727"
  },
  {
   "k": "LINKEDIN",
   "v": "in/kaan-kirsan ↗",
   "href": "https://tr.linkedin.com/in/kaan-kirsan"
  },
  {
   "k": "GITHUB",
   "v": "@kaankirsan",
   "href": "https://github.com/kaankirsan"
  }
 ],
 "cv": {
  "tr": "assets/Kaan_K%C4%B1r%C5%9Fan_Detailed_CV.pdf",
  "en": "assets/Kaan_Kirsan_CV_EN.pdf"
 },
 "iletisimMetin": "Teknik sohbet, iş birliği ve mentorluk için ulaşabilirsiniz.",
 "izinNotu": "Tüm projeler Doka Mühendislik'in izniyle paylaşılmıştır. Gizlilik anlaşmaları gereği tescilli bilgiler paylaşılmamıştır.",
 "kariyer": [
  {
   "tarih": "ARALIK 2026 — GÜNÜMÜZ",
   "guncel": true,
   "rol": "Elektrik-Elektronik Mühendisi",
   "yer": "OEDAŞ · Osmangazi Elektrik Dağıtım A.Ş. · Yatırım Planlama",
   "metin": "Alçak ve orta gerilim şebeke yatırım projelerini inceliyor, yüklenici işlerini sahada denetliyorum."
  },
  {
   "tarih": "EYLÜL 2020 — ARALIK 2026",
   "rol": "Kurucu Ortak (Ekim 2025'e kadar) · Elektrik-Elektronik Mühendisi",
   "yer": "Doka Mühendislik · Eskişehir, Türkiye",
   "metin": "Savunma, enerji ve üretim sektörlerinde konsept aşamasından devreye almaya kadar robotik ve endüstriyel otomasyon projeleri yürüttüm.",
   "maddeler": "basarilar"
  },
  {
   "tarih": "LİSANS",
   "rol": "Elektrik-Elektronik Mühendisliği",
   "yer": "Eskişehir Osmangazi Üniversitesi",
   "metin": null,
   "etiketler": [
    "Endüstriyel Otomasyon Odağı",
    "Erasmus · Letonya, Polonya, Litvanya",
    "İHA Takım Üyesi",
    "Efficiency Challenge · MAVERA"
   ]
  }
 ]
};
export const VERI = {
 "projeler": [
  {
   "cat": "iot",
   "badge": "3B · VR",
   "img": "images/fabrika/fabrika-koridor.webp",
   "title": "Sanal Fabrika (VR)",
   "desc": "Sahada kurduğum 19 makine ve 4 Ar-Ge projesinin tarayıcıda ve Quest 2'de gezilebilen 3B modelleri: çalışan mekanizmalar, canlı kontrol panelleri ve SCADA ekranları.",
   "tags": [
    "three.js",
    "WebXR",
    "JavaScript"
   ],
   "metric": "23 istasyon",
   "slug": "sanal-fabrika"
  },
  {
   "cat": "robotik",
   "badge": "Robotik",
   "img": "images/projects/solarbot-img-02.jpg",
   "featured": true,
   "title": "Otonom Güneş Paneli Temizleme Robotu",
   "desc": "Derinlik kameraları, SLAM navigasyon ve YOLO tabanlı panel tespiti yapan otonom robot. Canlı halefi: ROS 2 + Gazebo üzerinde web/VR'dan kontrol edilen Robot Sim.",
   "tags": [
    "Python",
    "OpenCV",
    "SLAM",
    "ROS 2",
    "Jetson Orin"
   ],
   "metric": "SLAM · YOLO",
   "slug": "solarbot"
  },
  {
   "cat": "iot",
   "badge": "IoT",
   "img": "images/projects/container-img-02.jpg",
   "title": "Mobil Güneş Enerjisi Konteyneri",
   "desc": "Modbus TCP üzerinden PLC izleme, hidrolik valf kontrolü, hava durumu entegrasyonu ve üretim raporlama için Flutter uygulaması.",
   "tags": [
    "Flutter",
    "Dart",
    "Modbus"
   ],
   "metric": "5000+ satır",
   "slug": "container"
  },
  {
   "cat": "test",
   "badge": "Test",
   "img": "images/projects/testing-kapak.png",
   "featured": true,
   "title": "Jet Yakıtı Test Ünitesi",
   "desc": "WinCC Unified HMI ile Siemens PLC ve Profinet üzerinden 0.0001 L/dak akış ve 0.01 bar basınç hassasiyeti.",
   "tags": [
    "Siemens PLC",
    "WinCC",
    "ATEX"
   ],
   "metric": "0.0001 L/dak",
   "slug": "testing"
  },
  {
   "cat": "test",
   "badge": "Test",
   "img": "images/projects/pompa-test-img-01.jpg",
   "title": "Yakıt/Yağ Pompa Test Sehpası",
   "desc": "Raylı sistem araçları için yakıt ve yağ pompalarını aynı anda test eden sehpa: Delta PLC, RS-485 Modbus RTU ölçümü, Flutter Windows kontrol yazılımı ve PDF/Excel raporlama.",
   "tags": [
    "Delta PLC",
    "Modbus",
    "Flutter"
   ],
   "metric": "2 pompa · OK/NOK",
   "slug": "pompa-test"
  },
  {
   "cat": "otomasyon",
   "badge": "Otomasyon",
   "img": "images/projects/welding-img-02.jpg",
   "featured": true,
   "title": "ABB Kaynak Robotu Entegrasyonu",
   "desc": "Çok eksenli servo kontrol, PID ayarlama, güvenlik kilitleri ve kapsamlı PLC/HMI mimarisi ile robot hücresi.",
   "tags": [
    "PLC",
    "HMI",
    "Robotik"
   ],
   "metric": "ABB · S7-1200",
   "slug": "welding"
  },
  {
   "cat": "otomasyon",
   "badge": "Üretim",
   "img": "images/projects/warehouse-img-02.jpg",
   "title": "Konveyör Otomasyon Sistemleri",
   "desc": "Üç tesiste 500+ I/O noktası ve 20 AC sürücü için Modbus iletişimi.",
   "tags": [
    "Siemens PLC",
    "TIA Portal",
    "Modbus"
   ],
   "metric": "500+ I/O",
   "slug": "warehouse"
  },
  {
   "cat": "savunma",
   "badge": "Savunma",
   "img": "images/projects/mobile-target-img-01.jpg",
   "title": "Arayıcı Başlık Testi Hedef Sistemi",
   "desc": "Excel entegre hareket profilleri, WinCC SCADA ve servo motor kontrolü ile çift eksenli hedef hareket sistemi.",
   "tags": [
    "Hareket Kontrolü",
    "SCADA",
    "PLC"
   ],
   "metric": "SIL 2",
   "slug": "mobile-target"
  },
  {
   "cat": "test",
   "badge": "Test",
   "img": "images/projects/wagon-testing-img-01.jpg",
   "title": "Boji Test Makinesi",
   "desc": "50+ otomatik test senaryosu, yük hücresi entegrasyonu ve çok sensörlü veri toplama ile hidrolik test sistemi.",
   "tags": [
    "PLC",
    "HMI",
    "Yük Hücresi"
   ],
   "metric": "50+ koşul",
   "slug": "wagon-testing"
  },
  {
   "cat": "otomasyon",
   "badge": "Hizmet",
   "img": "images/projects/troubleshooting-img-01.jpg",
   "title": "Sistem Revizyonları ve Bakım",
   "desc": "Hidrolik makinelerde kablolama, sensör ve program hataları çözüldü; eski PLC/HMI revize edilip programlar sıfırdan yazıldı.",
   "tags": [
    "Arıza Giderme",
    "Saha Servisi"
   ],
   "metric": "30+ tesis",
   "slug": "troubleshooting"
  },
  {
   "cat": "otomasyon",
   "badge": "Elektriksel",
   "img": "images/projects/resistance-video-01-poster.jpg",
   "title": "Rezistans Otomasyon ve Güç Sistemleri",
   "desc": "Askeri ve endüstriyel PID kontrol sistemleri; ±%1 tolerans, kauçuk işleme uygulamaları, yangına dayanıklı tasarım.",
   "tags": [
    "Siemens PLC",
    "Güç Elektroniği"
   ],
   "metric": "40+ kurulum",
   "slug": "resistance-automation"
  },
  {
   "cat": "iot",
   "badge": "Altyapı",
   "img": "images/projects/webserver-kapak.jpg",
   "title": "Web Sunucu Kurulumu ve Yapılandırma",
   "desc": "Endüstriyel veri görselleştirme, kurumsal web siteleri, e-posta sistemi ve depolama çözümleri için 5+ sunucu.",
   "tags": [
    "Linux",
    "Docker",
    "Nginx"
   ],
   "metric": "5+ sunucu",
   "slug": "webserver-setup"
  },
  {
   "cat": "otomasyon",
   "badge": "Üretim",
   "img": "images/projects/other-machines-img-01.jpg",
   "title": "Diğer Makineler",
   "desc": "Farklı üretim makineleri için PLC/HMI revizyonları ve genel otomasyon iyileştirmeleriyle çevrim süreleri optimize edildi.",
   "tags": [
    "PLC",
    "HMI",
    "Optimizasyon"
   ],
   "metric": "30+ makine",
   "slug": "other-machines"
  },
  {
   "cat": "kisisel",
   "badge": "Eğitim",
   "img": "images/projects/exhibitions-img-01.jpg",
   "title": "Fuarlar, Sunum ve Eğitimler",
   "desc": "3+ endüstri fuarında teknik sunum, tedarikçi anlaşmaları ve üniversite öğrencilerine PLC programlama eğitimi.",
   "tags": [
    "Sunum",
    "Atölye",
    "Eğitim"
   ],
   "metric": "3+ fuar",
   "slug": "exhibitions-training"
  },
  {
   "cat": "kisisel",
   "badge": "Kişisel · Ar-Ge",
   "img": "images/projects/personal-img-06.jpg",
   "title": "Elektrikli Bisiklet Dönüşümü",
   "desc": "Sıradan bir dağ bisikletini 500 W arka göbek motoru ve 48 V jel akü paketiyle elektrikliye çevirdim; iki sürümde aşama aşama geliştirdim: 30 km/h hız, 45 km menzil.",
   "tags": [
    "500W göbek motoru",
    "48V jel akü",
    "Kontrolcü"
   ],
   "metric": "45 km menzil",
   "slug": "elektrikli-bisiklet"
  },
  {
   "cat": "kisisel",
   "badge": "Kişisel",
   "img": "images/projects/personal-img-09.jpg",
   "title": "Kişisel Projeler",
   "desc": "Üniversite İHA ve MAVERA elektrikli araç takımları, paletli RC robot, ESP32 ev otomasyonu, otomasyon araçları, kişisel NAS ve 3D baskı.",
   "tags": [
    "ESP32",
    "IoT",
    "3D Baskı"
   ],
   "metric": "5 proje",
   "slug": "personal-projects"
  }
 ],
 "beceriler": [
  {
   "title": "Endüstriyel Otomasyon",
   "items": [
    "Siemens S7-1200/1500",
    "TIA Portal",
    "WinCC Unified",
    "Delta DVP",
    "Omron",
    "Fatek",
    "Allen-Bradley",
    "HMI",
    "SCADA"
   ]
  },
  {
   "title": "Robotik & Gömülü",
   "items": [
    "ROS 2",
    "Jetson Nano/Orin",
    "ABB Robot",
    "STM32",
    "ESP32",
    "Raspberry Pi",
    "OAK-D"
   ]
  },
  {
   "title": "Görüntü İşleme",
   "items": [
    "OpenCV",
    "YOLOv5/v8",
    "SLAM",
    "Nesne Tespiti",
    "Derinlik Kamerası"
   ]
  },
  {
   "title": "Programlama",
   "items": [
    "Python",
    "C#",
    "C/C++",
    "Dart",
    "JavaScript",
    "Bash",
    "PowerShell"
   ]
  },
  {
   "title": "İletişim Protokolleri",
   "items": [
    "Modbus RTU/TCP",
    "Profinet",
    "RS232/485",
    "TCP/IP",
    "UDP"
   ]
  },
  {
   "title": "Elektriksel Tasarım",
   "items": [
    "EPLAN",
    "Pano Tasarımı",
    "BoM",
    "Kablaj",
    "Arıza Giderme"
   ]
  },
  {
   "title": "Bakım & Enerji",
   "items": [
    "Planlı / Önleyici Bakım",
    "Termografi & Titreşim",
    "OEE · MTBF/MTTR",
    "Pano Yük & Kablo Kesiti",
    "Şalter · Sigorta · Kontaktör",
    "Kompanzasyon",
    "Trafo · OG · UPS",
    "LOTO"
   ]
  },
  {
   "title": "Yalın Üretim & Kalite",
   "items": [
    "Kaizen",
    "5S",
    "PDCA",
    "Poka-Yoke",
    "SMED",
    "Kanban",
    "FMEA",
    "8D · Ishikawa",
    "ISO 9001 / IATF 16949"
   ]
  },
  {
   "title": "Donanım",
   "items": [
    "BMS",
    "Yük Hücresi",
    "LVDT",
    "Termokupl",
    "PT100",
    "3D Baskı",
    "Sensörler"
   ]
  },
  {
   "title": "Yazılım & Altyapı",
   "items": [
    "Flutter",
    "Git",
    "Docker",
    "Linux CLI",
    "REST API",
    "Nginx",
    "SSL/TLS",
    "VPN"
   ]
  },
  {
   "title": "3B & Simülasyon",
   "items": [
    "three.js",
    "WebXR",
    "Oculus Quest 2",
    "Gazebo",
    "Dijital ikiz",
    "Canvas HMI"
   ]
  },
  {
   "title": "Kurumsal",
   "items": [
    "SAP",
    "Paydaş Yönetimi",
    "Proje Yönetimi",
    "Teknik Sunum",
    "Takım Çalışması"
   ]
  }
 ],
 "basarilar": [
  "Jetson Orin Nano, OpenCV, YOLO ve SLAM ile otonom güneş paneli temizleme robotu geliştirdim; gerçek zamanlı navigasyon ve engel tespiti ekledim.",
  "ABB robot ve hassas pozisyonerli kaynak hücresinin entegrasyonunu yönettim; servo kontrol, PID ayarı, PLC/HMI mimarisi ve güvenlik kilitlerini kurdum.",
  "Siemens PLC, WinCC Unified ve patlama korumalı sertifikalı bileşenlerle 0.0001 L/dak hassasiyetinde jet yakıt test birimini tasarladım ve devreye aldım.",
  "Raylı sistem araçları için yakıt/yağ pompa test sehpasını elektrik ve pano tasarımından PLC (Delta DVP-SE) ve Flutter Windows kontrol yazılımına kadar geliştirip devreye aldım; Modbus RTU/TCP ile canlı izleme, fazlı test senaryoları ve PDF/Excel raporlama.",
  "Hidrolik güç üniteleri ve 50+ otomatik test senaryosuyla düzenleyici uyumu sağlayan boji test makinesi kurdum.",
  "Üç tesiste konveyör otomasyonu uygulayarak 500+ I/O ve 20 AC sürücü için Modbus iletişimi yapılandırdım.",
  "Modbus TCP üzerinden gerçek zamanlı PLC izleme ve hidrolik valf kontrolü sağlayan Flutter uygulamasıyla mobil güneş enerji konteyneri geliştirdim.",
  "Lityum pil paketleri, RS-485 Smart BMS entegrasyonu, SOC/SOH telemetri ve hücre dengeleme dahil enerji depolama sistemi tasarımını yönettim.",
  "5+ web sunucusu kurup yönettim; kurumsal siteyi ayakta tuttum ve makine satışları için Google Ads kampanyaları yürüttüm.",
  "2020–2022 arasında maden ve mineral işleme ile beyaz eşya fabrikalarında doğrudan bakım yürüttüm; sonrasında projelerle birlikte hat ve pano revizyonları, yeni kumanda panoları, motor, VFD, konveyör ve yardımcı tesis arızalarında desteği sürdürdüm."
 ],
 "bilgiler": [
  {
   "k": "KONUM",
   "v": "Eskişehir, Türkiye"
  },
  {
   "k": "ŞU AN",
   "v": "OEDAŞ · Elektrik-Elektronik Müh."
  },
  {
   "k": "DURUM",
   "v": "İletişime açık"
  },
  {
   "k": "DİLLER",
   "v": "Türkçe (ana dil) · İngilizce (ileri teknik)"
  },
  {
   "k": "ASKERLİK",
   "v": "Tamamlandı"
  },
  {
   "k": "EHLİYET",
   "v": "B sınıfı"
  },
  {
   "k": "SEYAHAT",
   "v": "Engel yok"
  }
 ],
 "fabrikaMakineler": [
  {
   "id": "kaynak",
   "kisa": "Kaynak hücresi",
   "ad": "Kaynak Robotu Hücresi"
  },
  {
   "id": "konveyor",
   "kisa": "Konveyör hattı",
   "ad": "Konveyör Hattı"
  },
  {
   "id": "pres",
   "kisa": "Vulkanizasyon presi",
   "ad": "Rezistanslı Vulkanizasyon Presi"
  },
  {
   "id": "vagon",
   "kisa": "Boji test makinesi",
   "ad": "Boji Test Makinesi"
  },
  {
   "id": "konteyner",
   "kisa": "GES konteyneri",
   "ad": "Güneş Enerjili Konteyner"
  },
  {
   "id": "hedef",
   "kisa": "Hareketli hedef",
   "ad": "Hareketli Hedef Sistemi"
  },
  {
   "id": "jetyakit",
   "kisa": "Jet yakıt testi",
   "ad": "Jet Yakıt Test Ünitesi"
  },
  {
   "id": "fikstur",
   "kisa": "Blok fikstürü",
   "ad": "Blok Döndürme Fikstürü"
  },
  {
   "id": "solarbot",
   "kisa": "SolarBot",
   "ad": "SolarBot"
  },
  {
   "id": "fk1000",
   "kisa": "FK-1000 V3",
   "ad": "FK-1000 V3 Panel Temizleme Robotu"
  },
  {
   "id": "bigbag",
   "kisa": "Big bag aparatı",
   "ad": "Big Bag Kıstırma ve Yükleme Aparatı"
  },
  {
   "id": "saft",
   "kisa": "Şaft sökme",
   "ad": "Şaft Başı Sökme Makinesi"
  },
  {
   "id": "yangin",
   "kisa": "Kovan hattı",
   "ad": "Yangın Tüpü Kovanı Hattı"
  },
  {
   "id": "sacpres",
   "kisa": "Sac presi",
   "ad": "Sac Şekillendirme Presi"
  },
  {
   "id": "sasi",
   "kisa": "Şase pozisyoneri",
   "ad": "Tren Şasesi Pozisyoneri"
  },
  {
   "id": "taslama",
   "kisa": "Yüzey taşlama",
   "ad": "Yüzey Taşlama Makinesi"
  },
  {
   "id": "disacma",
   "kisa": "Diş açma",
   "ad": "Diş Açma ve Ayıklama Makinesi"
  },
  {
   "id": "yikama",
   "kisa": "Klişe yıkama",
   "ad": "Klişe Yıkama Makinesi"
  },
  {
   "id": "pompatest",
   "kisa": "Pompa testi",
   "ad": "Pompa Test Makinesi"
  },
  {
   "id": "sunucu",
   "kisa": "Sunucu odası",
   "ad": "Sunucu Odası · Web & Veri Altyapısı"
  },
  {
   "id": "ebisiklet",
   "kisa": "E-bisiklet",
   "ad": "Elektrikli Bisiklet Dönüşümü"
  },
  {
   "id": "iha",
   "kisa": "Üniversite İHA",
   "ad": "Üniversite İHA Projesi"
  },
  {
   "id": "earac",
   "kisa": "MAVERA",
   "ad": "MAVERA Elektrikli Araç"
  }
 ],
 "fabrikaOzellik": [
  "Fotoğraf ve videolardan modellenen 19 makine; kaynak hücresi, konveyör hattı, presler, test makineleri",
  "C holünde Ar-Ge & BT: sunucu odası, elektrikli bisiklet, üniversite İHA ve MAVERA elektrikli aracı",
  "Her makinede canlı kontrol paneli, HMI ekranı, trend grafikleri ve arıza senaryoları",
  "Kurulumsuz VR: Quest 2 tarayıcısında linki aç, “VR'a gir”",
  "three.js + WebXR; geometri birleştirme (~%42) ve ekran boyutuna göre LOD (~%48) ile çok daha az çizim çağrısı"
 ]
};
// Görsel/video web sürümleri (eski index.html ile aynı kural): yoksa asıl dosyaya dönülür (onerror).
export function webImg(src, w) {
  if (!src) return src;
  let m = /^images\/projects\/([^/]+)\.(jpe?g|png)$/i.exec(src);
  if (m) return "images/web/" + m[1] + "-" + (w > 800 ? 1600 : 800) + ".webp";
  m = /^images\/fabrika\/([^/]+)\.webp$/i.exec(src);
  if (m && w <= 800 && !/-k$/.test(m[1])) return "images/fabrika/" + m[1] + "-k.webp";
  return src;
}
// images/projects/<ad>.jpg → "images/web/<ad>-800.webp 800w, …-1600.webp 1600w" (kucuk: + 480w; yalnız kart kapaklarında var)
export function webSrcset(src, kucuk = false) {
  const m = /^images\/projects\/([^/]+)\.(jpe?g|png)$/i.exec(src || '');
  if (!m) return '';
  const g = (w) => `images/web/${m[1]}-${w}.webp ${w}w`;
  return (kucuk ? [g(480)] : []).concat(g(800), g(1600)).join(', ');
}
export function webVid(src) {
  const m = /^images\/projects\/([^/]+)\.mp4$/i.exec(src || "");
  return m ? "images/web/" + m[1] + "-web.mp4" : src;
}

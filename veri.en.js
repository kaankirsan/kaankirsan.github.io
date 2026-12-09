// veri.en.js — English counterpart of veri.js data (generated 2026-12-09). Keep shapes, order and slugs in sync with veri.js; helpers (KOK, FABRIKA, fabrikaUrl, webImg, webSrcset, webVid) stay in veri.js.
export const KATEGORI_EN = {
 "iot": "Energy & IoT",
 "robotik": "Robotics",
 "test": "Test systems",
 "otomasyon": "Automation",
 "savunma": "Defense",
 "kisisel": "Personal & R&D"
};
export const KISI_EN = {
 "ad": "Kaan Kırşan",
 "unvan": "Electrical and Electronics Engineer",
 "konum": "Eskişehir, Türkiye",
 "simdi": {
  "kurum": "OEDAŞ · Osmangazi Elektrik Dağıtım A.Ş.",
  "kisa": "OEDAŞ",
  "birim": "Eskişehir Provincial Directorate",
  "rol": "Assistant System Operations Specialist",
  "bas": "DEC 2026"
 },
 "hero": {
  "baslik": [
   "Keeping Critical",
   "Systems Running",
   "From Design to Field"
  ],
  "metin": "From power distribution to defense test systems, from production lines to robots: I am an Electrical and Electronics Engineer who builds hardware, panels, PLC/SCADA and software end to end and hands them over running in the field."
 },
 "hakkimda": [
  "Since December 2026 I have been working in system operations at OEDAŞ. Before that, I spent six years at Doka Mühendislik delivering industrial automation and robotics projects. Computer vision, motor control and PLC systems are my core areas of expertise; I also build in embedded systems, IoT and web development.",
  "I am dynamic, make data-driven decisions and stay calm under pressure. My goal is to add value in interdisciplinary teams that push technological boundaries and hold high quality standards."
 ],
 "iletisim": [
  {
   "k": "EMAIL",
   "v": "kaankirsan@outlook.com",
   "href": "mailto:kaankirsan@outlook.com"
  },
  {
   "k": "PHONE",
   "v": "+90 536 440 57 27",
   "href": "tel:+905364405727"
  },
  {
   "k": "WHATSAPP",
   "v": "Direct message",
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
 "iletisimMetin": "Get in touch for technical discussions, collaboration and mentoring.",
 "izinNotu": "All projects are shared with the permission of Doka Mühendislik. Proprietary information has been withheld under confidentiality agreements.",
 "kariyer": [
  {
   "tarih": "DEC 2026 — PRESENT",
   "guncel": true,
   "rol": "Assistant System Operations Specialist",
   "yer": "OEDAŞ · Osmangazi Elektrik Dağıtım A.Ş. · Eskişehir Provincial Directorate",
   "metin": "I work in the system operations unit of the electricity distribution network, bringing the automation, energy and communications experience I gained in the field to the distribution side."
  },
  {
   "tarih": "SEP 2020 — DEC 2026",
   "rol": "Electrical and Electronics Engineer",
   "yer": "Doka Mühendislik · Eskişehir, Türkiye",
   "metin": "Delivered robotics and industrial automation projects from concept to commissioning in the defense, energy and manufacturing sectors.",
   "maddeler": "basarilar"
  },
  {
   "tarih": "B.Sc.",
   "rol": "Electrical and Electronics Engineering",
   "yer": "Eskişehir Osmangazi University",
   "metin": null,
   "etiketler": [
    "Industrial Automation Focus",
    "Erasmus · Latvia, Poland, Lithuania",
    "UAV Team Member",
    "Efficiency Challenge · MAVERA"
   ]
  }
 ]
};
export const VERI_EN = {
 "projeler": [
  {
   "cat": "iot",
   "badge": "3D · VR",
   "img": "images/fabrika/fabrika-koridor.webp",
   "title": "Virtual Factory (VR)",
   "desc": "3D models of 19 machines and 4 R&D projects I built in the field, explorable in the browser and on Quest 2: working mechanisms, live control panels and SCADA screens.",
   "tags": [
    "three.js",
    "WebXR",
    "JavaScript"
   ],
   "metric": "23 stations",
   "slug": "sanal-fabrika"
  },
  {
   "cat": "robotik",
   "badge": "Robotics",
   "img": "images/projects/solarbot-img-02.jpg",
   "featured": true,
   "title": "Autonomous Solar Panel Cleaning Robot",
   "desc": "Autonomous robot with depth cameras, SLAM navigation and YOLO-based panel detection. Live successor: Robot Sim on ROS 2 + Gazebo, controlled from the web and in VR.",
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
   "title": "Mobile Solar Energy Container",
   "desc": "Flutter app for PLC monitoring over Modbus TCP, hydraulic valve control, weather integration and production reporting.",
   "tags": [
    "Flutter",
    "Dart",
    "Modbus"
   ],
   "metric": "5000+ lines",
   "slug": "container"
  },
  {
   "cat": "test",
   "badge": "Test",
   "img": "images/projects/testing-kapak.png",
   "featured": true,
   "title": "Jet Fuel Test Unit",
   "desc": "0.0001 L/min flow and 0.01 bar pressure precision with a WinCC Unified HMI, Siemens PLC and Profinet.",
   "tags": [
    "Siemens PLC",
    "WinCC",
    "ATEX"
   ],
   "metric": "0.0001 L/min",
   "slug": "testing"
  },
  {
   "cat": "test",
   "badge": "Test",
   "img": "images/projects/pompa-test-img-01.jpg",
   "title": "Fuel/Oil Pump Test Bench",
   "desc": "Bench that tests fuel and oil pumps for rail vehicles simultaneously: Delta PLC, RS-485 Modbus RTU measurement, Flutter Windows control software and PDF/Excel reporting.",
   "tags": [
    "Delta PLC",
    "Modbus",
    "Flutter"
   ],
   "metric": "2 pumps · OK/NOK",
   "slug": "pompa-test"
  },
  {
   "cat": "otomasyon",
   "badge": "Automation",
   "img": "images/projects/welding-img-02.jpg",
   "featured": true,
   "title": "ABB Welding Robot Integration",
   "desc": "Robot cell with multi-axis servo control, PID tuning, safety interlocks and a comprehensive PLC/HMI architecture.",
   "tags": [
    "PLC",
    "HMI",
    "Robotics"
   ],
   "metric": "ABB · S7-1200",
   "slug": "welding"
  },
  {
   "cat": "otomasyon",
   "badge": "Manufacturing",
   "img": "images/projects/warehouse-img-02.jpg",
   "title": "Conveyor Automation Systems",
   "desc": "Modbus communication for 500+ I/O points and 20 AC drives across three facilities.",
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
   "badge": "Defense",
   "img": "images/projects/mobile-target-img-01.jpg",
   "title": "Seeker Head Test Target System",
   "desc": "Dual-axis target motion system with Excel-integrated motion profiles, WinCC SCADA and servo motor control.",
   "tags": [
    "Motion Control",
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
   "title": "Bogie Test Machine",
   "desc": "Hydraulic test system with 50+ automated test scenarios, load cell integration and multi-sensor data acquisition.",
   "tags": [
    "PLC",
    "HMI",
    "Load Cell"
   ],
   "metric": "50+ scenarios",
   "slug": "wagon-testing"
  },
  {
   "cat": "otomasyon",
   "badge": "Service",
   "img": "images/projects/troubleshooting-img-01.jpg",
   "title": "System Overhauls and Maintenance",
   "desc": "Resolved wiring, sensor and program faults on hydraulic machines; legacy PLCs/HMIs were overhauled and programs rewritten from scratch.",
   "tags": [
    "Troubleshooting",
    "Field Service"
   ],
   "metric": "30+ facilities",
   "slug": "troubleshooting"
  },
  {
   "cat": "otomasyon",
   "badge": "Electrical",
   "img": "images/projects/resistance-video-01-poster.jpg",
   "title": "Resistance Automation and Power Systems",
   "desc": "Military and industrial PID control systems; ±1% tolerance, rubber processing applications, fire-resistant design.",
   "tags": [
    "Siemens PLC",
    "Power Electronics"
   ],
   "metric": "40+ installations",
   "slug": "resistance-automation"
  },
  {
   "cat": "iot",
   "badge": "Infrastructure",
   "img": "images/projects/webserver-kapak.jpg",
   "title": "Web Server Setup and Configuration",
   "desc": "5+ servers for industrial data visualization, corporate websites, email and storage solutions.",
   "tags": [
    "Linux",
    "Docker",
    "Nginx"
   ],
   "metric": "5+ servers",
   "slug": "webserver-setup"
  },
  {
   "cat": "otomasyon",
   "badge": "Manufacturing",
   "img": "images/projects/other-machines-img-01.jpg",
   "title": "Other Machines",
   "desc": "Cycle times optimized through PLC/HMI retrofits and general automation improvements on a range of production machines.",
   "tags": [
    "PLC",
    "HMI",
    "Optimization"
   ],
   "metric": "30+ machines",
   "slug": "other-machines"
  },
  {
   "cat": "kisisel",
   "badge": "Training",
   "img": "images/projects/exhibitions-img-01.jpg",
   "title": "Trade Shows, Presentations and Training",
   "desc": "Technical presentations at 3+ industry trade shows, supplier agreements, and PLC programming training for university students.",
   "tags": [
    "Presentation",
    "Workshop",
    "Training"
   ],
   "metric": "3+ trade shows",
   "slug": "exhibitions-training"
  },
  {
   "cat": "kisisel",
   "badge": "Personal · R&D",
   "img": "images/projects/personal-img-06.jpg",
   "title": "Electric Bicycle Conversion",
   "desc": "Converted an ordinary mountain bike to electric with a 500 W rear hub motor and a 48 V gel battery pack, developed step by step over two versions: 30 km/h speed, 45 km range.",
   "tags": [
    "500W hub motor",
    "48V gel battery",
    "Controller"
   ],
   "metric": "45 km range",
   "slug": "elektrikli-bisiklet"
  },
  {
   "cat": "kisisel",
   "badge": "Personal",
   "img": "images/projects/personal-img-09.jpg",
   "title": "Personal Projects",
   "desc": "University UAV and MAVERA electric vehicle teams, tracked RC robot, ESP32 home automation, automation tools, personal NAS and 3D printing.",
   "tags": [
    "ESP32",
    "IoT",
    "3D Printing"
   ],
   "metric": "5 projects",
   "slug": "personal-projects"
  }
 ],
 "beceriler": [
  {
   "title": "Industrial Automation",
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
   "title": "Robotics & Embedded",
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
   "title": "Computer Vision",
   "items": [
    "OpenCV",
    "YOLOv5/v8",
    "SLAM",
    "Object Detection",
    "Depth Camera"
   ]
  },
  {
   "title": "Programming",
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
   "title": "Communication Protocols",
   "items": [
    "Modbus RTU/TCP",
    "Profinet",
    "RS232/485",
    "TCP/IP",
    "UDP"
   ]
  },
  {
   "title": "Electrical Design",
   "items": [
    "EPLAN",
    "Panel Design",
    "BoM",
    "Wiring",
    "Troubleshooting"
   ]
  },
  {
   "title": "Maintenance & Energy",
   "items": [
    "Planned / Preventive Maintenance",
    "Thermography & Vibration",
    "OEE · MTBF/MTTR",
    "Panel Load & Cable Sizing",
    "Breaker · Fuse · Contactor",
    "Power Factor Correction",
    "Transformer · MV · UPS",
    "LOTO"
   ]
  },
  {
   "title": "Lean Manufacturing & Quality",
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
   "title": "Hardware",
   "items": [
    "BMS",
    "Load Cell",
    "LVDT",
    "Thermocouple",
    "PT100",
    "3D Printing",
    "Sensors"
   ]
  },
  {
   "title": "Software & Infrastructure",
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
   "title": "3D & Simulation",
   "items": [
    "three.js",
    "WebXR",
    "Oculus Quest 2",
    "Gazebo",
    "Digital twin",
    "Canvas HMI"
   ]
  },
  {
   "title": "Professional",
   "items": [
    "SAP",
    "Stakeholder Management",
    "Project Management",
    "Technical Presentation",
    "Teamwork"
   ]
  }
 ],
 "basarilar": [
  "Developed an autonomous solar panel cleaning robot with Jetson Orin Nano, OpenCV, YOLO and SLAM, adding real-time navigation and obstacle detection.",
  "Led the integration of a welding cell with an ABB robot and precision positioner; set up servo control, PID tuning, the PLC/HMI architecture and safety interlocks.",
  "Designed and commissioned a jet fuel test unit with 0.0001 L/min precision using Siemens PLC, WinCC Unified and certified explosion-proof components.",
  "Developed and commissioned a fuel/oil pump test bench for rail vehicles, from electrical and panel design to the PLC (Delta DVP-SE) and Flutter Windows control software; live monitoring over Modbus RTU/TCP, phased test sequences and PDF/Excel reporting.",
  "Built a bogie test machine with hydraulic power units and 50+ automated test scenarios, ensuring regulatory compliance.",
  "Implemented conveyor automation across three facilities, configuring Modbus communication for 500+ I/O and 20 AC drives.",
  "Developed a mobile solar energy container with a Flutter app providing real-time PLC monitoring and hydraulic valve control over Modbus TCP.",
  "Led the design of an energy storage system including lithium battery packs, RS-485 Smart BMS integration, SOC/SOH telemetry and cell balancing.",
  "Set up and managed 5+ web servers; kept the corporate website running and ran Google Ads campaigns for machine sales.",
  "From 2020 to 2022, carried out hands-on maintenance at mining and mineral processing and white goods plants; afterwards, alongside projects, continued to support line and panel revisions, new control panels, and motor, VFD, conveyor and utility faults."
 ],
 "bilgiler": [
  {
   "k": "LOCATION",
   "v": "Eskişehir, Türkiye"
  },
  {
   "k": "CURRENT",
   "v": "OEDAŞ · Asst. System Operations Specialist"
  },
  {
   "k": "STATUS",
   "v": "Open to contact"
  },
  {
   "k": "LANGUAGES",
   "v": "Turkish (native) · English (advanced technical)"
  },
  {
   "k": "MILITARY SERVICE",
   "v": "Completed"
  },
  {
   "k": "DRIVING LICENSE",
   "v": "Class B"
  },
  {
   "k": "TRAVEL",
   "v": "No restrictions"
  }
 ],
 "fabrikaMakineler": [
  {
   "id": "kaynak",
   "kisa": "Welding cell",
   "ad": "Welding Robot Cell"
  },
  {
   "id": "konveyor",
   "kisa": "Conveyor line",
   "ad": "Conveyor Line"
  },
  {
   "id": "pres",
   "kisa": "Vulcanization press",
   "ad": "Resistance-Heated Vulcanization Press"
  },
  {
   "id": "vagon",
   "kisa": "Bogie test machine",
   "ad": "Bogie Test Machine"
  },
  {
   "id": "konteyner",
   "kisa": "Solar container",
   "ad": "Solar-Powered Container"
  },
  {
   "id": "hedef",
   "kisa": "Moving target",
   "ad": "Moving Target System"
  },
  {
   "id": "jetyakit",
   "kisa": "Jet fuel test",
   "ad": "Jet Fuel Test Unit"
  },
  {
   "id": "fikstur",
   "kisa": "Block fixture",
   "ad": "Block Tilting Fixture"
  },
  {
   "id": "solarbot",
   "kisa": "SolarBot",
   "ad": "SolarBot"
  },
  {
   "id": "fk1000",
   "kisa": "FK-1000 V3",
   "ad": "FK-1000 V3 Panel Cleaning Robot"
  },
  {
   "id": "bigbag",
   "kisa": "Big bag attachment",
   "ad": "Big Bag Clamping and Loading Attachment"
  },
  {
   "id": "saft",
   "kisa": "Shaft joint removal",
   "ad": "Shaft Joint Removal Machine"
  },
  {
   "id": "yangin",
   "kisa": "Cylinder line",
   "ad": "Fire Extinguisher Cylinder Line"
  },
  {
   "id": "sacpres",
   "kisa": "Sheet metal press",
   "ad": "Sheet Metal Forming Press"
  },
  {
   "id": "sasi",
   "kisa": "Chassis positioner",
   "ad": "Train Chassis Positioner"
  },
  {
   "id": "taslama",
   "kisa": "Surface grinding",
   "ad": "Surface Grinding Machine"
  },
  {
   "id": "disacma",
   "kisa": "Tapping",
   "ad": "Tapping and Sorting Machine"
  },
  {
   "id": "yikama",
   "kisa": "Plate washing",
   "ad": "Printing Plate Washing Machine"
  },
  {
   "id": "pompatest",
   "kisa": "Pump test",
   "ad": "Pump Test Machine"
  },
  {
   "id": "sunucu",
   "kisa": "Server room",
   "ad": "Server Room · Web & Data Infrastructure"
  },
  {
   "id": "ebisiklet",
   "kisa": "E-bike",
   "ad": "Electric Bicycle Conversion"
  },
  {
   "id": "iha",
   "kisa": "University UAV",
   "ad": "University UAV Project"
  },
  {
   "id": "earac",
   "kisa": "MAVERA",
   "ad": "MAVERA Electric Vehicle"
  }
 ],
 "fabrikaOzellik": [
  "19 machines modeled from photos and videos: welding cell, conveyor line, presses, test machines",
  "R&D & IT in Hall C: server room, electric bicycle, university UAV and MAVERA electric vehicle",
  "Live control panel, HMI screen, trend charts and fault scenarios on every machine",
  "VR with no installation: open the link in the Quest 2 browser, “Enter VR”",
  "three.js + WebXR; far fewer draw calls through geometry merging (~42%) and screen-size-based LOD (~48%)"
 ]
};

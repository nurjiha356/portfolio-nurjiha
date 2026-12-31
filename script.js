/* ==========================================================================
   NURJIHA // Y2K PORTFOLIO INTERACTION ENGINE + FULL BILINGUAL CV DATA (ID / EN)
   ========================================================================== */

const PORTFOLIO_DATA = {
  id: {
    nav: {
      overview: '01 PROFIL',
      modules: '02 SISTEM',
      projects: '03 PROYEK',
      experience: '04 PENGALAMAN',
      credentials: '05 SERTIFIKASI',
      skills: '06 KEAHLIAN',
      contact: '07 KONTAK'
    },
    rail: [
      { id: 'hero', num: '01', label: 'CHROME PROFILE' },
      { id: 'modules', num: '02', label: 'SISTEM & EDUKASI' },
      { id: 'projects', num: '03', label: 'ARSIP PROYEK' },
      { id: 'experience', num: '04', label: 'PENGALAMAN' },
      { id: 'credentials', num: '05', label: 'SERTIFIKASI' },
      { id: 'skills', num: '06', label: 'MATRIKS SKILL' },
      { id: 'contact', num: '07', label: 'KONTAK' }
    ],
    hero: {
      subtitle: 'MEKATRONIKA & KECERDASAN BUATAN',
      gpaLine: 'IPK 3,61 / 4,00 • SEMESTER 5 • PURWAKARTA, JAWA BARAT',
      chips: [
        'UPI Kampus Purwakarta (S1 MKB)',
        'Beasiswa BSI Inspirasi (Batch 5)',
        'Data Prep • AI/CV • Sistem & CAD'
      ],
      asideCaption:
        'ANTARMUKA PORTOFOLIO DIGITAL YANG MEMADUKAN DATA PREP AI, COMPUTER VISION (OPENCV), SISTEM IOT–ML, DAN GAMBAR TEKNIK 2D/3D.',
      windowTitle: 'RINGKASAN SISTEM',
      summary:
        'Mahasiswa Semester 5 S1 Mekatronika dan Kecerdasan Buatan (MKB) Universitas Pendidikan Indonesia – Kampus Purwakarta (IPK 3,61/4,00) dan penerima aktif Beasiswa BSI Inspirasi. Berpengalaman dalam persiapan data skala ribuan baris untuk diagnostik mesin, pengolahan citra dengan OpenCV, dokumentasi sistem IoT–ML, desain antarmuka awal (Lo-Fi), serta gambar teknik 2D/3D (AutoCAD & Autodesk Fusion). Terbuka untuk peluang magang di bidang Data/AI, Computer Vision, Analisis Sistem, Dokumentasi Teknis, maupun pengembangan teknologi dan rekayasa.',
      pills: [
        { href: '#projects', num: '01', label: 'PROYEK & RISET (11)' },
        { href: '#experience', num: '02', label: 'MENGAJAR & ORGANISASI' },
        { href: '#credentials', num: '03', label: 'BEASISWA & SERTIFIKASI' },
        { href: '#skills', num: '04', label: 'KEAHLIAN & BAHASA' }
      ],
      ctaCv: 'Unduh CV (ID)',
      cvHref: 'cv/CV_Nurjiha_ID.pdf',
      ctaPrimary: 'Hubungi Saya',
      ctaSecondary: 'Salin Email'
    },
    modules: {
      kicker: '02 // MODUL INTI & TELEMETRI',
      title: 'IDENTITAS, EDUKASI & METRIK',
      meta: 'DS.2026 // IPK 3,61 / 4,00',
      eduTrack: 'KBK KECERDASAN BUATAN',
      eduTitle: 'Universitas Pendidikan Indonesia (UPI) – Kampus di Purwakarta',
      eduDegree: 'S1 Mekatronika dan Kecerdasan Buatan (KBK Kecerdasan Buatan)',
      eduPeriod: '2024 – Sekarang',
      eduGpa: 'IPK: 3,61 / 4,00',
      eduSem: 'Semester 5',
      eduHighSchool: 'SMA Cahaya Islam • Pendidikan Menengah Atas (Lulus 2024)',
      eduCourseLabel: 'Mata Kuliah Relevan',
      courses: [
        'Machine Learning',
        'Pengolahan Citra Digital',
        'IoT & Sistem Tertanam',
        'Robotika',
        'Sensor',
        'Desain Interaksi',
        'CAD'
      ],
      tracks: [
        {
          file: '01 // AI_DATA_PIPELINE.WAV',
          desc: 'Audit 15.220 rekaman getaran bearing → 14.614 baris bersih & F1-score 0,7992.'
        },
        {
          file: '02 // OPENCV_STEREO_DEPTH.WAV',
          desc: 'Kalibrasi kamera stereo (calibrateCamera, StereoSGBM), peta disparitas & HSV masking.'
        },
        {
          file: '03 // CNC_ML_FASTAPI.WAV',
          desc: 'Deploy model ML mesin CNC berbasis FastAPI & Streamlit (github.com/nurjiha356/mkb-ml-p3).'
        }
      ],
      dashTitle: 'SYS_DASHBOARD',
      dashStatus: 'STATUS // TERVERIFIKASI',
      dashTabs: [
        {
          id: 'ai',
          tab: '01 AI & CV',
          big: '0.7992',
          label: 'MACRO F1 • 14.614 BARIS BERSIH',
          desc: 'Persiapan data diagnostik bearing industri (84,27% akurasi uji tim), OpenCV StereoSGBM & deploy CNC FastAPI.'
        },
        {
          id: 'gpa',
          tab: '02 AKADEMIK',
          big: '3.61',
          label: 'IPK / 4,00 • SEMESTER 5 MKB UPI',
          desc: 'KBK Kecerdasan Buatan, Penerima Beasiswa BSI Inspirasi Batch 5 & Juara 3 KSM Matematika Terintegrasi.'
        },
        {
          id: 'iot',
          tab: '03 IOT & CAD',
          big: '1,150 W',
          label: 'AUTOCAD A3 1:100 • FUSION 360',
          desc: 'Denah listrik 2D, sasis 3D robot pemadam api (Wokwi–MQTT), serta flowchart AquaFlow (17.723 baris).'
        },
        {
          id: 'certs',
          tab: '04 KREDENSIAL',
          big: '05+',
          label: 'LISENSI & 3 PENGHARGAAN',
          desc: 'Huawei AI, Google Gemini Certified Student, IBM SQL 101, Plan Int. AI, OJK Peduli & YLEC Malaysia.'
        }
      ]
    },
    projects: {
      kicker: '03 // ARSIP PROYEK TEKNIS & RISET',
      title: 'PROYEK PILIHAN & STUDI KASUS',
      meta: '11 PROYEK • KLIK KARTU UNTUK DETAIL',
      filters: [
        { key: 'all', label: 'SEMUA (11)' },
        { key: 'ai', label: 'AI, DATA & CV' },
        { key: 'cad', label: 'CAD & ROBOTIKA' },
        { key: 'iot', label: 'IOT & RISET' },
        { key: 'ui', label: 'UI & GAME' }
      ],
      inspectLabel: 'LIHAT DETAIL',
      repoLabel: 'Buka GitHub ↗',
      items: [
        {
          id: 'bearing',
          category: 'ai',
          catLabel: 'AI & PERSIAPAN DATA ML',
          year: '2026',
          featured: true,
          metricValue: '14.614 Rows',
          metricLabel: 'Akurasi Uji 84,27% • F1-score 0,7992',
          title: 'Diagnosis Kerusakan Bearing Industri (Persiapan Data ML)',
          role: 'Tim (Kasus 04) • Python, Pandas, NumPy, scikit-learn',
          bullets: [
            'Mengaudit dan menstandarkan 15.220 rekaman getaran bearing industri hingga tersisa 14.614 baris data bersih siap latih demi menjaga sinyal kerusakan impulsif.',
            'Memetakan 16 label mentah menjadi 4 kelas terstruktur (normal, outer_race, inner_race, bola), menerapkan Z-score scaling, dan stratified split 70/15/15 guna mendukung model ML tim (akurasi uji 84,27%; F1-score 0,7992).'
          ],
          tags: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Z-Score', 'Stratified Split']
        },
        {
          id: 'cnc-deploy',
          category: 'ai',
          catLabel: 'ML DEPLOYMENT // GITHUB',
          year: '2026',
          metricValue: 'FastAPI + UI',
          metricLabel: 'Public Repo • mkb-ml-p3',
          repoUrl: 'https://github.com/nurjiha356/mkb-ml-p3',
          title: 'Deploy Model Machine Learning Mesin CNC (mkb-ml-p3)',
          role: 'Repositori GitHub • FastAPI, Streamlit, Python',
          bullets: [
            'Implementasi hands-on Machine Learning MKB UPI P3 untuk deployment model prediksi mesin CNC menggunakan layanan API FastAPI dan antarmuka interaktif Streamlit.'
          ],
          tags: ['FastAPI', 'Streamlit', 'Python', 'ML Deployment', 'GitHub']
        },
        {
          id: 'stereo-opencv',
          category: 'ai',
          catLabel: 'COMPUTER VISION // OPENCV',
          year: '2026',
          metricValue: 'StereoSGBM',
          metricLabel: 'Disparity Map & Metric Depth',
          title: 'Pipeline Kalibrasi Kamera Stereo & Pengolahan Citra (OpenCV)',
          role: 'Computer Vision • Python, OpenCV, Google Colab',
          bullets: [
            'Membangun alur kalibrasi kamera stereo (calibrateCamera, StereoSGBM) untuk mengukur RMS error, peta disparitas, dan estimasi kedalaman dalam meter.',
            'Menerapkan prapemrosesan image thresholding dan HSV range masking serta mengevaluasi hasilnya melalui rasio piksel terseleksi.'
          ],
          tags: ['Python', 'OpenCV', 'StereoSGBM', 'HSV Masking', 'Google Colab']
        },
        {
          id: 'tiktok-eda',
          category: 'ai',
          catLabel: 'DATA PREP & ANALISIS',
          year: '2026',
          metricValue: 'Linear Reg.',
          metricLabel: 'EDA & Correlation • Pandas',
          title: 'Persiapan Data & Analisis Korelasi Lagu TikTok',
          role: 'Data Preparation • Python, Pandas, Google Colab',
          bullets: [
            'Menangani pembersihan dataset TikTok_songs_2022.csv, pemeriksaan distribusi fitur, analisis korelasi, dan pemisahan train-test split sebagai fondasi pemodelan regresi linear tim.'
          ],
          tags: ['Python', 'Pandas', 'Correlation Analysis', 'Train-Test Split', 'Google Colab']
        },
        {
          id: 'fire-robot',
          category: 'cad',
          catLabel: 'CAD 3D & PROTOTIPE IOT',
          year: '2026',
          metricValue: 'Fusion 360',
          metricLabel: 'Sasis 3D + Simulasi Wokwi–MQTT',
          title: 'Robot Line Follower Pemadam Api (CAD 3D & Prototipe IoT)',
          role: 'Autodesk Fusion 360 • ESP32, Wokwi, MQTT (Tim 5 Orang)',
          bullets: [
            'Merancang dan merakit sasis 3D robot pemadam api di Autodesk Fusion 360 lengkap dengan gambar multi-tampak A3 sebagai referensi tim.',
            'Mengintegrasikan ESP32, 5 sensor TCRT5000, 3 sensor api, kendali PID, dan driver L298N/L9110S serta membangun simulasi deteksi api IoT berbasis Wokwi–MQTT.'
          ],
          tags: ['Autodesk Fusion 360', 'ESP32', 'PID', 'Wokwi', 'MQTT', 'A3 CAD']
        },
        {
          id: 'aquaflow',
          category: 'iot',
          catLabel: 'IOT–ML & DOKUMENTASI SISTEM',
          year: '2026',
          metricValue: '17.723 Rows',
          metricLabel: '10 Sesi Telemetri • Tim 14 Orang',
          title: 'AquaFlow — Dokumentasi Sistem & Integrasi IoT–ML Deteksi Sumbatan',
          role: 'Tim 14 Orang • Flowchart Sistem, MQTT, Firebase, AI',
          bullets: [
            'Menyusun flowchart end-to-end integrasi IoT–ML (ESP32 → MQTT → Python ML → Firebase → Netlify) dan dasbor berbantuan AI.',
            'Menyusun dokumentasi perangkat lunak mencakup payload telemetri, pemisahan basis data, dan alur pantau (17.723 baris mentah, 10 sesi).'
          ],
          tags: ['ESP32', 'MQTT', 'Python ML', 'Firebase', 'Netlify', 'Flowchart']
        },
        {
          id: 'mindheal',
          category: 'ui',
          catLabel: 'DESAIN INTERAKSI & UX',
          year: '2026',
          metricValue: 'Lo-Fi UI/UX',
          metricLabel: 'Think-Aloud Testing • Tim 12 Orang',
          title: 'MindHeal — Konsep Produk & Desain Lo-Fi Aplikasi Kesehatan Mental',
          role: 'Tim 12 Orang • Figma (dasar), Wireframing, Think-Aloud',
          bullets: [
            'Mencetuskan konsep produk pelacakan suasana hati kampus, jurnal chatbot, artikel kesehatan mental, dan integrasi Stress Band.',
            'Merancang wireframe Lo-Fi antarmuka aplikasi lengkap dengan skenario tugas pengujian Think-Aloud.'
          ],
          tags: ['Figma', 'Wireframing', 'Lo-Fi UI', 'Think-Aloud', 'Interaction Design']
        },
        {
          id: 'chili-iot',
          category: 'iot',
          catLabel: 'SISTEM TERTANAM & FUZZY',
          year: '2026',
          metricValue: 'Fuzzy Logic',
          metricLabel: 'Arduino Uno R3 • Smart Farming',
          title: 'Sistem Pemantauan Kelembapan Tanah Tanaman Cabai (Proyek Mandiri)',
          role: 'Proyek Mandiri & Laporan • Arduino, Logika Fuzzy, Sensor',
          bullets: [
            'Mengembangkan secara mandiri sistem pemantauan kelembapan tanah berbasis Arduino (DHT11, TSL2561, sensor tanah) dan logika Fuzzy dengan peringatan otomatis serta pencatatan 150 sampel.'
          ],
          tags: ['Arduino', 'Fuzzy Logic', 'DHT11', 'TSL2561', 'Sensors']
        },
        {
          id: 'slr-supply',
          category: 'iot',
          catLabel: 'RISET AKADEMIK // SLR',
          year: '2026',
          metricValue: 'IEEE / Scopus',
          metricLabel: 'Systematic Literature Review',
          title: 'Systematic Literature Review (SLR) — AI pada Rantai Pasok',
          role: 'Peneliti Tim • Scopus, Zotero, Mendeley (IEEE)',
          bullets: [
            'Menelaah literatur berbasis Scopus mengenai pengambilan keputusan berbasis AI dalam rantai pasok dan mengelola metadata referensi (.ris) berformat IEEE untuk digabungkan ke laporan sintesis kelompok.'
          ],
          tags: ['Scopus', 'SLR', 'Zotero', 'Mendeley', 'IEEE Citation']
        },
        {
          id: 'petualangan-hijau',
          category: 'ui',
          catLabel: 'GAME EDUKASI 2D // JAVA',
          year: '2025',
          metricValue: 'JavaFX + SQL',
          metricLabel: 'NetBeans & Tiled Map Editor',
          title: 'Petualangan Hijau — Game Edukasi Lingkungan 2D',
          role: 'Developer • Java, JavaFX (FXML), MySQL, NetBeans, Tiled',
          bullets: [
            'Membangun game edukasi 2D keberlanjutan lingkungan & pencegahan banjir (kumpul sampah, tukar bibit, tanam pohon) berbasis Java/JavaFX, basis data MySQL, dan aset peta dari Tiled Map Editor.'
          ],
          tags: ['Java', 'JavaFX', 'MySQL', 'NetBeans', 'Tiled Map Editor']
        },
        {
          id: 'autocad-home',
          category: 'cad',
          catLabel: '2D DRAFTING & LISTRIK',
          year: 'Nov 2025',
          metricValue: '1.150 W',
          metricLabel: 'AutoCAD A3 Skala 1:100',
          title: 'Gambar Teknik Denah Instalasi Listrik 2D',
          role: 'CAD Drafter • AutoCAD 2024 (A3, Skala 1:100)',
          bullets: [
            'Menyusun gambar teknik denah instalasi listrik hunian ukuran A3 skala 1:100, diagram pengawatan, dan estimasi beban 1.150 W (27 lampu, 6 stopkontak, 10 arde).'
          ],
          tags: ['AutoCAD', '2D Drafting', 'Electrical Plan', 'A3 1:100']
        }
      ]
    },
    experience: {
      kicker: '04 // PENGALAMAN KERJA, ORGANISASI & PENGABDIAN',
      title: 'PENGALAMAN & KEPEMIMPINAN',
      meta: 'PURWAKARTA, JAWA BARAT',
      cards: [
        {
          num: '01',
          period: 'Agu 2026 – Sekarang',
          title: 'Guru Privat Akademik',
          org: 'ZoA Private / Independen • Purwakarta',
          desc: 'Mengajar Matematika, Bahasa Inggris, dan Kimia bagi total 9–10 siswa SD–SMA (5–6 aktif saat ini, mayoritas SMP–SMA) dengan alur penjelasan yang disesuaikan kecepatan belajar tiap siswa.'
        },
        {
          num: '02',
          period: 'Nov 2024 – Nov 2026',
          title: 'Staf Komisi 3 & Wakil Ketua Pengawas PSDM',
          org: 'HIMATRONIKA-AI, UPI Purwakarta',
          desc: 'Mengoordinasikan tim beranggotakan 3 orang dalam memantau, mengevaluasi, dan mendokumentasikan 4 program kerja PSDM (BYTE, JELAJAH, SEBAR, RAYAKARYA) serta mengikuti studi banding 30 peserta ke MPM Politeknik Bandung.'
        },
        {
          num: '03',
          period: '2024 – 2025',
          title: 'Kepanitiaan & Pengabdian Kampus',
          org: 'UPI Kampus Purwakarta',
          committees: [
            { name: 'Mentor Tahsin — Tutorial PAI 2025 (Okt–Nov 2025)', role: 'Masjid Al-Furqon UPI • Sesi rutin Sabtu (Sert. No. 125/UN40.C4/KM.06.02/2025)' },
            { name: 'Algorithmia Fest 2.0 & TRISULA SUAKA 2025', role: 'Pengawas Hubungan Masyarakat (tim pengawas 3 orang)' },
            { name: 'POSPEK — BEM UPI Purwakarta (2024/2025)', role: 'Wakil Koordinator Konsumsi' },
            { name: 'Sidang MUMAS 2024 — HIMATRONIKA-AI (Okt–Nov 2024)', role: 'Staf Acara (tim 5 orang)' }
          ]
        }
      ]
    },
    credentials: {
      kicker: '05 // BEASISWA, PENGHARGAAN & LISENSI',
      title: 'PRESTASI & SERTIFIKASI RESMI',
      meta: 'TERVERIFIKASI // AI • SQL • LITERASI',
      honors: [
        {
          badge: 'BEASISWA PRESTASI // NOV 2025 – SEKARANG',
          title: 'BSI Scholarship Inspirasi (Batch 5)',
          sub: 'Bank Syariah Indonesia — penerima aktif didanai hingga Semester 8 beserta mentoring & workshop.'
        },
        {
          badge: 'DELEGASI INTERNASIONAL // MAR – JUN 2025',
          title: 'YLEC Chapter 9 Malaysia',
          sub: 'Special Funded Delegate — Youth Leaders Exchange and Conference (pelaksanaan 25–27 Jun 2025).'
        },
        {
          badge: 'KOMPETISI SAINS // JUL 2023',
          title: 'Juara 3 KSM — Matematika Terintegrasi',
          sub: 'Kompetensi Sains Madrasah tingkat Kabupaten/Kota — Kementerian Agama RI.'
        }
      ],
      certs: [
        {
          issuer: 'Huawei ICT Academy',
          date: '5 Nov 2026',
          title: 'Overview of AI',
          idText: 'ID: ICT20261105109896'
        },
        {
          issuer: 'Google for Education',
          date: '13 Okt 2026',
          title: 'Gemini Certified Student – University',
          idText: 'Berlaku s.d. 13 Okt 2029 • Gemini Academy (Hacktiv8 & UPI)'
        },
        {
          issuer: 'IBM (Cognitive Class)',
          date: '29 Des 2025',
          title: 'SQL and Relational Databases 101 (DB0101EN)',
          idText: 'ID: 0c51bc6bf8af422f9936153892e7d8b0',
          verifyUrl: 'https://courses.cognitiveclass.ai/certificates/0c51bc6bf8af422f9936153892e7d8b0',
          verifyLabel: 'Verifikasi ↗'
        },
        {
          issuer: 'Plan International Indonesia & Kemenpora',
          date: '21 Sep 2025',
          title: 'Berinovasi dengan AI (Innovating with AI, 15 Jam)',
          idText: 'Kode: 1bFi5OGLRb',
          verifyUrl: 'https://lms.kitakerja.id/mod/customcert/verify_certificate.php?code=1bFi5OGLRb&qrcode=1',
          verifyLabel: 'Verifikasi ↗'
        },
        {
          issuer: 'OJK Peduli & Bank Syariah Indonesia',
          date: 'Mar – Mei 2026',
          title: 'Duta Literasi Keuangan (OJK Peduli) & Talkshow Literasi Keuangan Syariah BSI',
          idText: 'Penguatan Literasi Keuangan Generasi Muda'
        }
      ],
      note: 'Catatan: Beberapa sertifikat mencantumkan nama "Nurjiha Hendri" karena platform penerbit mewajibkan kolom nama belakang (nama resmi: Nurjiha).'
    },
    skills: {
      kicker: '06 // MATRIKS KEAHLIAN & PIXEL LAB',
      title: 'STACK TEKNIS & BAHASA',
      meta: 'DATA/AI • OPENCV • SISTEM • CAD/IOT',
      groups: [
        {
          title: 'Data, AI & Pemrograman',
          icon: 'hourglass',
          items: [
            { name: 'Python', detail: 'Pandas, NumPy, scikit-learn, Matplotlib, OpenCV, Pickle' },
            { name: 'FastAPI & Streamlit', detail: 'Deploy Model ML' },
            { name: 'SQL & MySQL', detail: 'Basis Data Relasional' },
            { name: 'Java (JavaFX)', detail: 'FXML & NetBeans' },
            { name: 'MATLAB', detail: 'Komputasi Rekayasa' },
            { name: 'Google Colab & Cursor IDE', detail: 'Workflow AI' }
          ]
        },
        {
          title: 'CAD & Rekayasa / IoT',
          icon: 'planet',
          items: [
            { name: 'AutoCAD', detail: 'Gambar Teknik 2D & Listrik' },
            { name: 'Autodesk Fusion 360', detail: 'Rakitan 3D & Gambar Kerja' },
            { name: 'SketchUp', detail: 'Pemodelan 3D' },
            { name: 'Wokwi & Tinkercad', detail: 'Simulasi IoT / ESP32' },
            { name: 'FluidSIM', detail: 'Simulasi Mekatronika' }
          ]
        },
        {
          title: 'Sistem, Desain & Riset',
          icon: 'folder',
          items: [
            { name: 'Flowchart & Dokumentasi Teknis', detail: 'Arsitektur IoT–ML' },
            { name: 'Wireframing (Lo-Fi) & Figma', detail: 'Desain Interaksi' },
            { name: 'SLR, Zotero & Mendeley', detail: 'Riset Scopus / IEEE' },
            { name: 'Tiled Map Editor & Canva', detail: 'Aset 2D & Visual' },
            { name: 'Microsoft Word & Excel', detail: 'Laporan & Data' }
          ]
        },
        {
          title: 'Fokus Peluang Magang',
          icon: 'smiley',
          items: [
            { name: 'Data / AI Engineering', detail: 'Data Prep & Pipeline' },
            { name: 'Computer Vision', detail: 'OpenCV & Stereo Depth' },
            { name: 'System Analysis & Tech Docs', detail: 'Flowchart & Spec' },
            { name: 'Engineering & CAD', detail: '2D/3D Drafting & IoT' }
          ]
        }
      ],
      studyLabel: 'GRADIENT & SPEKTRUM BAHASA',
      languages: [
        { name: 'Indonesia', level: 'Asli', pct: 100 },
        { name: 'Inggris', level: 'Komunikatif (L/R/W)', pct: 82 },
        { name: 'Arab', level: 'Komunikatif (L/R/W)', pct: 76 }
      ]
    },
    contact: {
      kicker: '07 // KONEKSI & KOLABORASI',
      title: 'TERBUKA UNTUK MAGANG & KOLABORASI',
      headline: 'MARI BANGUN PROYEK BERDAMPAK BERSAMA.',
      sub: 'Terbuka untuk peluang magang di bidang Data/AI, Computer Vision, Analisis Sistem, Dokumentasi Teknis, CAD 2D/3D, maupun kolaborasi riset & teknologi.',
      btnEmail: 'Kirim Email',
      btnCvId: 'Unduh CV (ID)',
      btnCvEn: 'Unduh CV (EN)',
      btnCopy: 'Salin Email',
      copiedToast: 'Email disalin: nurjiha0305@gmail.com',
      githubLabel: 'GitHub',
      locationLabel: 'Domisili & Kampus',
      locationVal: 'Purwakarta, Jawa Barat, Indonesia',
      emailLabel: 'Email Langsung',
      phoneLabel: 'WhatsApp / Telepon',
      linkedinLabel: 'LinkedIn Profesional',
      footerLeft: 'BUILT FOR SCALABILITY. DESIGNED FOR TOMORROW.',
      footerMid: 'FUTURE IN PROGRESS // 2026',
      footerRight: 'NURJIHA // MEKATRONIKA & AI'
    }
  },
  en: {
    nav: {
      overview: '01 PROFILE',
      modules: '02 SYSTEM',
      projects: '03 PROJECTS',
      experience: '04 EXPERIENCE',
      credentials: '05 CREDENTIALS',
      skills: '06 SKILLS',
      contact: '07 CONTACT'
    },
    rail: [
      { id: 'hero', num: '01', label: 'CHROME PROFILE' },
      { id: 'modules', num: '02', label: 'SYSTEM & EDU' },
      { id: 'projects', num: '03', label: 'PROJECT ARCHIVE' },
      { id: 'experience', num: '04', label: 'EXPERIENCE LOG' },
      { id: 'credentials', num: '05', label: 'CERTS & HONORS' },
      { id: 'skills', num: '06', label: 'SKILL MATRIX' },
      { id: 'contact', num: '07', label: 'SIGNAL CONTACT' }
    ],
    hero: {
      subtitle: 'MECHATRONICS & ARTIFICIAL INTELLIGENCE',
      gpaLine: 'GPA 3.61 / 4.00 • 5TH SEMESTER • PURWAKARTA, WEST JAVA',
      chips: [
        'UPI Purwakarta (B.Eng. MKB)',
        'BSI Scholarship Inspirasi (Batch 5)',
        'Data Prep • AI/CV • Systems & CAD'
      ],
      asideCaption:
        'A UNIFIED ENGINEERING PORTFOLIO BRIDGING AI DATA PREPARATION, OPENCV COMPUTER VISION, IOT–ML SYSTEMS & 2D/3D CAD.',
      windowTitle: 'SYSTEM OVERVIEW',
      summary:
        '5th-semester Undergraduate student in Mechatronics and Artificial Intelligence (MKB) at Universitas Pendidikan Indonesia – Purwakarta Campus (GPA: 3.61/4.00) and active recipient of the BSI Scholarship Inspirasi. Hands-on experience in tabular data preparation for industrial diagnostics, OpenCV image processing and stereo camera calibration, IoT–ML system documentation, Lo-Fi product wireframing, and 2D/3D engineering drawings (AutoCAD & Autodesk Fusion). Open to internship roles in Data/AI, Computer Vision, System Analysis, Technical Documentation, or engineering development.',
      pills: [
        { href: '#projects', num: '01', label: 'PROJECTS & RESEARCH (11)' },
        { href: '#experience', num: '02', label: 'EXPERIENCE & LEADERSHIP' },
        { href: '#credentials', num: '03', label: 'HONORS & CERTIFICATIONS' },
        { href: '#skills', num: '04', label: 'SKILLS & LANGUAGES' }
      ],
      ctaCv: 'Download CV (EN)',
      cvHref: 'cv/CV_Nurjiha_EN.pdf',
      ctaPrimary: 'Get in Touch',
      ctaSecondary: 'Copy Email'
    },
    modules: {
      kicker: '02 // CORE MODULES & TELEMETRY',
      title: 'IDENTITY, EDUCATION & METRICS',
      meta: 'DS.2026 // GPA 3.61 / 4.00',
      eduTrack: 'AI SPECIALIZATION TRACK',
      eduTitle: 'Universitas Pendidikan Indonesia (UPI) – Purwakarta Campus',
      eduDegree: 'B.Eng. in Mechatronics and Artificial Intelligence (AI Track)',
      eduPeriod: '2024 – Present',
      eduGpa: 'GPA: 3.61 / 4.00',
      eduSem: '5th Semester',
      eduHighSchool: 'SMA Cahaya Islam • Senior High School (Graduated 2024)',
      eduCourseLabel: 'Relevant Coursework',
      courses: [
        'Machine Learning',
        'Digital Image Processing',
        'IoT & Embedded Systems',
        'Robotics',
        'Sensors',
        'Interaction Design',
        'CAD'
      ],
      tracks: [
        {
          file: '01 // AI_DATA_PIPELINE.WAV',
          desc: 'Audited 15,220 bearing vibration records → 14,614 clean rows & 0.7992 team Macro F1.'
        },
        {
          file: '02 // OPENCV_STEREO_DEPTH.WAV',
          desc: 'Stereo camera calibration (calibrateCamera, StereoSGBM), disparity maps & HSV masking.'
        },
        {
          file: '03 // CNC_ML_FASTAPI.WAV',
          desc: 'CNC Machine ML model deployment with FastAPI & Streamlit (github.com/nurjiha356/mkb-ml-p3).'
        }
      ],
      dashTitle: 'SYS_DASHBOARD',
      dashStatus: 'STATUS // VERIFIED',
      dashTabs: [
        {
          id: 'ai',
          tab: '01 AI & CV',
          big: '0.7992',
          label: 'MACRO F1 • 14,614 CLEAN ROWS',
          desc: 'Industrial bearing fault prep (84.27% test acc), OpenCV StereoSGBM depth estimation & FastAPI CNC deploy.'
        },
        {
          id: 'gpa',
          tab: '02 ACADEMICS',
          big: '3.61',
          label: 'GPA / 4.00 • 5TH SEM MKB UPI',
          desc: 'AI Specialization Track, BSI Scholarship Inspirasi Batch 5 Awardee & 3rd Place KSM Integrated Mathematics.'
        },
        {
          id: 'iot',
          tab: '03 IOT & CAD',
          big: '1,150 W',
          label: 'AUTOCAD A3 1:100 • FUSION 360',
          desc: 'Residential 2D electrical drafting, 3D fire-fighting robot CAD (Wokwi–MQTT), & AquaFlow docs (17,723 rows).'
        },
        {
          id: 'certs',
          tab: '04 CREDENTIALS',
          big: '05+',
          label: 'CERTIFICATIONS & 3 HONORS',
          desc: 'Huawei AI, Google Gemini Certified Student, IBM SQL 101, Plan Int. AI, OJK Peduli & YLEC Malaysia.'
        }
      ]
    },
    projects: {
      kicker: '03 // TECHNICAL & RESEARCH ARCHIVE',
      title: 'SELECTED PROJECTS & CASE STUDIES',
      meta: '11 PROJECTS • CLICK CARD FOR FULL DETAILS',
      filters: [
        { key: 'all', label: 'ALL (11)' },
        { key: 'ai', label: 'AI, DATA & CV' },
        { key: 'cad', label: 'CAD & ROBOTICS' },
        { key: 'iot', label: 'IOT & RESEARCH' },
        { key: 'ui', label: 'UI & GAME' }
      ],
      inspectLabel: 'INSPECT MODULE',
      repoLabel: 'View GitHub ↗',
      items: [
        {
          id: 'bearing',
          category: 'ai',
          catLabel: 'AI & ML DATA PIPELINE',
          year: '2026',
          featured: true,
          metricValue: '14,614 Rows',
          metricLabel: '84.27% Test Acc • 0.7992 F1-Score',
          title: 'Industrial Bearing Fault Diagnosis (ML Data Preparation Pipeline)',
          role: 'Team (Case 04) • Python, Pandas, NumPy, scikit-learn',
          bullets: [
            'Audited and standardized 15,220 industrial bearing vibration records, retaining 14,614 clean rows ready for machine learning while preserving impulsive fault signals.',
            'Mapped 16 raw fault labels into 4 structured classes (normal, outer_race, inner_race, bola) and applied Z-score scaling with a 70/15/15 stratified split supporting the team ML model (84.27% test accuracy; 0.7992 F1-score).'
          ],
          tags: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'Z-Score', 'Stratified Split']
        },
        {
          id: 'cnc-deploy',
          category: 'ai',
          catLabel: 'ML DEPLOYMENT // GITHUB',
          year: '2026',
          metricValue: 'FastAPI + UI',
          metricLabel: 'Public Repo • mkb-ml-p3',
          repoUrl: 'https://github.com/nurjiha356/mkb-ml-p3',
          title: 'CNC Machine ML Model Deployment (mkb-ml-p3)',
          role: 'GitHub Repository • FastAPI, Streamlit, Python',
          bullets: [
            'Hands-on Machine Learning implementation (MKB UPI P3) deploying a CNC machine predictive model via FastAPI backend and interactive Streamlit frontend.'
          ],
          tags: ['FastAPI', 'Streamlit', 'Python', 'ML Deployment', 'GitHub']
        },
        {
          id: 'stereo-opencv',
          category: 'ai',
          catLabel: 'COMPUTER VISION // OPENCV',
          year: '2026',
          metricValue: 'StereoSGBM',
          metricLabel: 'Disparity Maps & Metric Depth',
          title: 'Stereo Camera Calibration & OpenCV Image Preprocessing Pipeline',
          role: 'Computer Vision • Python, OpenCV, Google Colab',
          bullets: [
            'Built a stereo camera calibration workflow (calibrateCamera, StereoSGBM) measuring RMS error, disparity maps, and metric depth estimation.',
            'Implemented image thresholding and HSV range masking pipelines evaluated by selected-pixel ratios.'
          ],
          tags: ['Python', 'OpenCV', 'StereoSGBM', 'HSV Masking', 'Google Colab']
        },
        {
          id: 'tiktok-eda',
          category: 'ai',
          catLabel: 'DATA PREP & CORRELATION',
          year: '2026',
          metricValue: 'Linear Reg.',
          metricLabel: 'EDA & Correlation • Pandas',
          title: 'TikTok Songs Dataset Preparation & Correlation Analysis',
          role: 'Data Preparation • Python, Pandas, Google Colab',
          bullets: [
            'Executed data cleaning, feature inspection, correlation analysis, and train-test splits on TikTok_songs_2022.csv to support a team linear regression study.'
          ],
          tags: ['Python', 'Pandas', 'Correlation Analysis', 'Train-Test Split', 'Google Colab']
        },
        {
          id: 'fire-robot',
          category: 'cad',
          catLabel: '3D CAD & IOT PROTOTYPE',
          year: '2026',
          metricValue: 'Fusion 360',
          metricLabel: '3D Chassis + Wokwi–MQTT Sim',
          title: 'Fire-Fighting Line-Follower Robot (3D CAD & IoT Prototype)',
          role: 'Autodesk Fusion 360 • ESP32, Wokwi, MQTT (5-Member Team)',
          bullets: [
            'Designed and assembled the 3D robot chassis in Autodesk Fusion 360 with an A3 multi-view technical reference drawing.',
            'Integrated ESP32, TCRT5000 sensors, flame sensors, PID control, and L298N drivers, plus a Wokwi–MQTT fire-detection IoT simulation.'
          ],
          tags: ['Autodesk Fusion 360', 'ESP32', 'PID', 'Wokwi', 'MQTT', 'A3 CAD']
        },
        {
          id: 'aquaflow',
          category: 'iot',
          catLabel: 'IOT–ML & SYSTEM DOCS',
          year: '2026',
          metricValue: '17,723 Rows',
          metricLabel: '10 Sessions • 14-Member Team',
          title: 'AquaFlow — IoT–ML Blockage Detection Documentation & Flowchart',
          role: '14-Member Team • System Flowcharts, MQTT, Firebase, AI',
          bullets: [
            'Created an end-to-end IoT–ML integration flowchart (ESP32 → MQTT → Python ML → Firebase → Netlify) and dashboard diagrams.',
            'Authored software documentation covering telemetry payloads, database separation, and monitoring flows (17,723 raw rows, 10 sessions).'
          ],
          tags: ['ESP32', 'MQTT', 'Python ML', 'Firebase', 'Netlify', 'Flowchart']
        },
        {
          id: 'mindheal',
          category: 'ui',
          catLabel: 'INTERACTION DESIGN & UX',
          year: '2026',
          metricValue: 'Lo-Fi UI/UX',
          metricLabel: 'Think-Aloud Testing • 12-Member Team',
          title: 'MindHeal — Mental Health App Concept & Lo-Fi UI/UX Wireframes',
          role: '12-Member Team • Figma (basic), Wireframing, Think-Aloud',
          bullets: [
            'Originated the product concept for campus mood tracking, chatbot journaling, wellness articles, and Stress Band pairing.',
            'Crafted Lo-Fi wireframes paired with Think-Aloud usability task scenarios.'
          ],
          tags: ['Figma', 'Wireframing', 'Lo-Fi UI', 'Think-Aloud', 'Interaction Design']
        },
        {
          id: 'chili-iot',
          category: 'iot',
          catLabel: 'EMBEDDED & FUZZY LOGIC',
          year: '2026',
          metricValue: 'Fuzzy Logic',
          metricLabel: 'Arduino Uno R3 • Smart Farming',
          title: 'Chili-Plant Soil Moisture Monitoring System (Independent Project)',
          role: 'Independent Project • Arduino, Fuzzy Logic, Sensors',
          bullets: [
            'Independently built an Arduino- and fuzzy-logic-based soil moisture monitor (DHT11, TSL2561, soil sensor) with automated alert mechanisms and 150-sample logs.'
          ],
          tags: ['Arduino', 'Fuzzy Logic', 'DHT11', 'TSL2561', 'Sensors']
        },
        {
          id: 'slr-supply',
          category: 'iot',
          catLabel: 'ACADEMIC RESEARCH // SLR',
          year: '2026',
          metricValue: 'IEEE / Scopus',
          metricLabel: 'Systematic Literature Review',
          title: 'Systematic Literature Review (SLR) — AI in Supply Chain Decisions',
          role: 'Team Researcher • Scopus, Zotero, Mendeley (IEEE)',
          bullets: [
            'Reviewed Scopus-indexed papers on AI-driven supply chain decision-making and managed IEEE citations (.ris) compiled into a joint group synthesis.'
          ],
          tags: ['Scopus', 'SLR', 'Zotero', 'Mendeley', 'IEEE Citation']
        },
        {
          id: 'petualangan-hijau',
          category: 'ui',
          catLabel: '2D EDU-GAME // JAVA',
          year: '2025',
          metricValue: 'JavaFX + SQL',
          metricLabel: 'NetBeans & Tiled Map Editor',
          title: 'Petualangan Hijau — 2D Environmental Education Game',
          role: 'Developer • Java, JavaFX (FXML), MySQL, NetBeans, Tiled',
          bullets: [
            'Developed a 2D sustainability & flood-prevention adventure game using Java, JavaFX, MySQL database integration, and Tiled Map Editor assets.'
          ],
          tags: ['Java', 'JavaFX', 'MySQL', 'NetBeans', 'Tiled Map Editor']
        },
        {
          id: 'autocad-home',
          category: 'cad',
          catLabel: '2D DRAFTING & ELECTRICAL',
          year: 'Nov 2025',
          metricValue: '1,150 W',
          metricLabel: 'AutoCAD A3 1:100 Scale',
          title: '2D Residential Electrical Floor Plan Drafting',
          role: 'CAD Drafter • AutoCAD 2024 (A3, 1:100 Scale)',
          bullets: [
            'Drafted an A3 2D electrical installation floor plan at 1:100 scale, wiring diagram, and calculated load schedule of 1,150 W (27 lamps, 6 outlets, 10 grounds).'
          ],
          tags: ['AutoCAD', '2D Drafting', 'Electrical Plan', 'A3 1:100']
        }
      ]
    },
    experience: {
      kicker: '04 // EXPERIENCE, LEADERSHIP & VOLUNTEERING',
      title: 'EXPERIENCE & CAMPUS ROLES',
      meta: 'PURWAKARTA, WEST JAVA, INDONESIA',
      cards: [
        {
          num: '01',
          period: 'Aug 2026 – Present',
          title: 'Private Academic Tutor',
          org: 'ZoA Private / Independent • Purwakarta',
          desc: 'Tutored 9–10 elementary to high school students (5–6 currently active, mostly junior & senior high) in Mathematics, English, and Chemistry, tailored to each student’s learning pace.'
        },
        {
          num: '02',
          period: 'Nov 2024 – Nov 2026',
          title: 'Commission 3 Staff & Deputy Head of PSDM Supervision',
          org: 'HIMATRONIKA-AI, UPI Purwakarta',
          desc: 'Coordinated with 3 team members to monitor, evaluate, and document 4 PSDM work programs (BYTE, JELAJAH, SEBAR, RAYAKARYA) and joined a 30-member organizational benchmarking visit to MPM Politeknik Bandung.'
        },
        {
          num: '03',
          period: '2024 – 2025',
          title: 'Volunteering & Campus Committees',
          org: 'UPI Purwakarta Campus',
          committees: [
            { name: 'Tahsin Mentor — Tutorial PAI 2025 (Oct–Nov 2025)', role: 'Masjid Al-Furqon UPI • Weekly Saturday mentoring (Cert. No. 125/UN40.C4/KM.06.02/2025)' },
            { name: 'Algorithmia Fest 2.0 & TRISULA SUAKA 2025', role: 'Public Relations Supervisor (3-person supervisory team)' },
            { name: 'POSPEK — BEM UPI Purwakarta (2024/2025)', role: 'Deputy Coordinator of Consumption' },
            { name: 'Sidang MUMAS 2024 — HIMATRONIKA-AI (Oct–Nov 2024)', role: 'Event Staff (5-person event team)' }
          ]
        }
      ]
    },
    credentials: {
      kicker: '05 // SCHOLARSHIPS, HONORS & LICENSES',
      title: 'HONORS & VERIFIED CREDENTIALS',
      meta: 'VERIFIED // AI • SQL • LITERACY',
      honors: [
        {
          badge: 'SCHOLARSHIP AWARDEE // NOV 2025 – PRESENT',
          title: 'BSI Scholarship Inspirasi (Batch 5)',
          sub: 'Bank Syariah Indonesia — funded through Semester 8 with structured mentoring & workshops.'
        },
        {
          badge: 'INTERNATIONAL DELEGATE // MAR – JUN 2025',
          title: 'YLEC Chapter 9 Malaysia',
          sub: 'Special Funded Delegate — Youth Leaders Exchange and Conference (attended Jun 25–27, 2025).'
        },
        {
          badge: 'SCIENCE COMPETITION // JUL 2023',
          title: '3rd Place, KSM — Integrated Mathematics',
          sub: 'Madrasah Science Competition — Ministry of Religious Affairs RI.'
        }
      ],
      certs: [
        {
          issuer: 'Huawei ICT Academy',
          date: 'Nov 5, 2026',
          title: 'Overview of AI',
          idText: 'ID: ICT20261105109896'
        },
        {
          issuer: 'Google for Education',
          date: 'Oct 13, 2026',
          title: 'Gemini Certified Student – University',
          idText: 'Valid until Oct 13, 2029 • Gemini Academy (Hacktiv8 & UPI)'
        },
        {
          issuer: 'IBM (Cognitive Class)',
          date: 'Dec 29, 2025',
          title: 'SQL and Relational Databases 101 (DB0101EN)',
          idText: 'ID: 0c51bc6bf8af422f9936153892e7d8b0',
          verifyUrl: 'https://courses.cognitiveclass.ai/certificates/0c51bc6bf8af422f9936153892e7d8b0',
          verifyLabel: 'Verify ↗'
        },
        {
          issuer: 'Plan International Indonesia & Kemenpora',
          date: 'Sep 21, 2025',
          title: 'Innovating with AI (“Berinovasi dengan AI”, 15 hrs)',
          idText: 'Code: 1bFi5OGLRb',
          verifyUrl: 'https://lms.kitakerja.id/mod/customcert/verify_certificate.php?code=1bFi5OGLRb&qrcode=1',
          verifyLabel: 'Verify ↗'
        },
        {
          issuer: 'OJK Peduli & Bank Syariah Indonesia',
          date: 'Mar – May 2026',
          title: 'OJK Financial Literacy Ambassador & BSI Islamic Financial Literacy Talkshow',
          idText: 'Youth Financial Literacy Advocacy'
        }
      ],
      note: 'Note: Some certificates list "Nurjiha Hendri" due to mandatory last-name fields on issuing platforms (legal name: Nurjiha).'
    },
    skills: {
      kicker: '06 // SKILL MATRIX & PIXEL LAB',
      title: 'TECHNICAL STACK & LANGUAGES',
      meta: 'DATA/AI • OPENCV • SYSTEMS • CAD/IOT',
      groups: [
        {
          title: 'Data, AI & Programming',
          icon: 'hourglass',
          items: [
            { name: 'Python', detail: 'Pandas, NumPy, scikit-learn, Matplotlib, OpenCV, Pickle' },
            { name: 'FastAPI & Streamlit', detail: 'ML Model Deployment' },
            { name: 'SQL & MySQL', detail: 'Relational Databases' },
            { name: 'Java (JavaFX)', detail: 'FXML & NetBeans' },
            { name: 'MATLAB', detail: 'Engineering Computing' },
            { name: 'Google Colab & Cursor IDE', detail: 'AI Workflow' }
          ]
        },
        {
          title: 'CAD & Engineering / IoT',
          icon: 'planet',
          items: [
            { name: 'AutoCAD', detail: '2D & Electrical Drafting' },
            { name: 'Autodesk Fusion 360', detail: '3D Assembly & Drawings' },
            { name: 'SketchUp', detail: '3D Modeling' },
            { name: 'Wokwi & Tinkercad', detail: 'IoT / ESP32 Simulation' },
            { name: 'FluidSIM', detail: 'Mechatronics Simulation' }
          ]
        },
        {
          title: 'Systems, Design & Research',
          icon: 'folder',
          items: [
            { name: 'System Flowcharts & Tech Docs', detail: 'IoT–ML Architecture' },
            { name: 'Lo-Fi Wireframing & Figma', detail: 'Interaction Design' },
            { name: 'SLR, Zotero & Mendeley', detail: 'Scopus / IEEE Research' },
            { name: 'Tiled Map Editor & Canva', detail: '2D Assets & Visuals' },
            { name: 'Microsoft Word & Excel', detail: 'Reports & Data' }
          ]
        },
        {
          title: 'Target Internship Roles',
          icon: 'smiley',
          items: [
            { name: 'Data / AI Engineering', detail: 'Data Prep & Pipelines' },
            { name: 'Computer Vision', detail: 'OpenCV & Stereo Depth' },
            { name: 'System Analysis & Tech Docs', detail: 'Flowcharts & Specs' },
            { name: 'Engineering & CAD', detail: '2D/3D Drafting & IoT' }
          ]
        }
      ],
      studyLabel: 'GRADIENT & LANGUAGE SPECTRUM',
      languages: [
        { name: 'Indonesian', level: 'Native', pct: 100 },
        { name: 'English', level: 'Communicative (L/R/W)', pct: 82 },
        { name: 'Arabic', level: 'Communicative (L/R/W)', pct: 76 }
      ]
    },
    contact: {
      kicker: '07 // SIGNAL & COLLABORATION',
      title: 'OPEN FOR INTERNSHIPS & PROJECTS',
      headline: 'LET’S BUILD FUTURE-READY SYSTEMS TOGETHER.',
      sub: 'Open to internship roles in Data/AI, Computer Vision, System Analysis, Technical Documentation, 2D/3D CAD, and engineering development.',
      btnEmail: 'Send Email',
      btnCvId: 'Download CV (ID)',
      btnCvEn: 'Download CV (EN)',
      btnCopy: 'Copy Email',
      copiedToast: 'Email copied: nurjiha0305@gmail.com',
      githubLabel: 'GitHub',
      locationLabel: 'Location & Campus',
      locationVal: 'Purwakarta, West Java, Indonesia',
      emailLabel: 'Direct Email',
      phoneLabel: 'WhatsApp / Phone',
      linkedinLabel: 'LinkedIn Profile',
      footerLeft: 'BUILT FOR SCALABILITY. DESIGNED FOR TOMORROW.',
      footerMid: 'FUTURE IN PROGRESS // 2026',
      footerRight: 'NURJIHA // MECHATRONICS & AI'
    }
  }
};

/* Crisp 8-Bit Pixel SVG Icons */
const PIXEL_ICONS = {
  planet: `<svg class="pixel-icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="5" y="3" width="6" height="2" fill="#b98cff"/>
    <rect x="4" y="5" width="8" height="2" fill="#89c8ff"/>
    <rect x="3" y="7" width="10" height="2" fill="#7be8ff"/>
    <rect x="4" y="9" width="8" height="2" fill="#89c8ff"/>
    <rect x="5" y="11" width="6" height="2" fill="#b98cff"/>
    <rect x="1" y="9" width="3" height="1" fill="#f4b7e2"/>
    <rect x="12" y="6" width="3" height="1" fill="#f4b7e2"/>
    <rect x="2" y="8" width="2" height="1" fill="#ffffff"/>
    <rect x="12" y="7" width="2" height="1" fill="#ffffff"/>
  </svg>`,
  hourglass: `<svg class="pixel-icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="2" width="10" height="2" fill="#a8d8ff"/>
    <rect x="4" y="4" width="8" height="2" fill="#7be8ff"/>
    <rect x="6" y="6" width="4" height="2" fill="#d3b2ff"/>
    <rect x="7" y="8" width="2" height="1" fill="#ffffff"/>
    <rect x="6" y="9" width="4" height="2" fill="#d3b2ff"/>
    <rect x="4" y="11" width="8" height="1" fill="#7be8ff"/>
    <rect x="3" y="12" width="10" height="2" fill="#a8d8ff"/>
  </svg>`,
  folder: `<svg class="pixel-icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="2" y="3" width="5" height="2" fill="#b98cff"/>
    <rect x="2" y="5" width="12" height="2" fill="#829eff"/>
    <rect x="2" y="7" width="12" height="5" fill="#1e2758" stroke="#9adfff" stroke-width="1"/>
    <rect x="4" y="9" width="4" height="1" fill="#f4b7e2"/>
  </svg>`,
  smiley: `<svg class="pixel-icon" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="2" width="8" height="1" fill="#c7dcff"/>
    <rect x="3" y="3" width="1" height="1" fill="#c7dcff"/>
    <rect x="12" y="3" width="1" height="1" fill="#c7dcff"/>
    <rect x="2" y="4" width="1" height="8" fill="#c7dcff"/>
    <rect x="13" y="4" width="1" height="8" fill="#c7dcff"/>
    <rect x="3" y="12" width="1" height="1" fill="#c7dcff"/>
    <rect x="12" y="12" width="1" height="1" fill="#c7dcff"/>
    <rect x="4" y="13" width="8" height="1" fill="#c7dcff"/>
    <rect x="5" y="6" width="2" height="2" fill="#7be8ff"/>
    <rect x="9" y="6" width="2" height="2" fill="#7be8ff"/>
    <rect x="5" y="10" width="1" height="1" fill="#f4b7e2"/>
    <rect x="6" y="11" width="4" height="1" fill="#f4b7e2"/>
    <rect x="10" y="10" width="1" height="1" fill="#f4b7e2"/>
  </svg>`
};

const state = {
  lang: 'id',
  filter: 'all',
  dashTab: 'ai',
  trackIdx: 0,
  isPlaying: false,
  audioCtx: null,
  oscTimer: null
};

try {
  const saved = localStorage.getItem('nurjiha_lang');
  if (saved === 'id' || saved === 'en') state.lang = saved;
} catch (_) {
  /* ignore */
}

function playSoftChime(freq) {
  try {
    if (!state.audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      state.audioCtx = new AC();
    }
    const ctx = state.audioCtx;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.025, ctx.currentTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.65);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.68);
  } catch (_) {
    /* ignore */
  }
}

function startAmbientPulse() {
  stopAmbientPulse();
  const notes = [523.25, 659.25, 783.99, 987.77, 659.25];
  let step = 0;
  playSoftChime(notes[0]);
  state.oscTimer = setInterval(() => {
    step = (step + 1) % notes.length;
    playSoftChime(notes[step]);
  }, 1500);
}

function stopAmbientPulse() {
  if (state.oscTimer) {
    clearInterval(state.oscTimer);
    state.oscTimer = null;
  }
}

function $(sel) {
  return document.querySelector(sel);
}

function renderAll() {
  const d = PORTFOLIO_DATA[state.lang];
  document.documentElement.lang = state.lang;

  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === state.lang);
  });

  const navEntries = [
    ['#hero', d.nav.overview],
    ['#modules', d.nav.modules],
    ['#projects', d.nav.projects],
    ['#experience', d.nav.experience],
    ['#credentials', d.nav.credentials],
    ['#skills', d.nav.skills],
    ['#contact', d.nav.contact]
  ];
  $('#topNav').innerHTML = navEntries
    .map(([href, text]) => `<a href="${href}" data-nav="${href.slice(1)}">${text}</a>`)
    .join('');
  $('#mobileDrawer').innerHTML = navEntries
    .map(([href, text]) => `<a href="${href}">${text}</a>`)
    .join('');

  $('#railList').innerHTML = d.rail
    .map(
      (item, idx) => `
      <li>
        <a class="index-rail__link ${idx === 0 ? 'is-active' : ''}" href="#${item.id}" data-rail="${item.id}">
          <span class="index-rail__num-row">
            <span class="index-rail__num">${item.num}</span>
            <span class="index-rail__star">●</span>
          </span>
          <span class="index-rail__name">${item.label}</span>
        </a>
      </li>`
    )
    .join('');

  // Hero
  $('#heroSubtitle').textContent = d.hero.subtitle;
  $('#heroGpaLine').textContent = d.hero.gpaLine;
  $('#heroChips').innerHTML = d.hero.chips
    .map((c, idx) => `<span class="chrome-chip ${idx === 0 ? 'chrome-chip--holo' : ''}">${c}</span>`)
    .join('');
  $('#heroAsideCaption').textContent = d.hero.asideCaption;
  $('#heroWindowTitle').textContent = d.hero.windowTitle;
  $('#heroSummary').textContent = d.hero.summary;
  $('#heroPills').innerHTML = d.hero.pills
    .map(
      (p) => `
      <a class="os-pill-btn" href="${p.href}">
        <span class="os-pill-btn__left">
          <span class="os-pill-btn__num">${p.num}</span>
          <span>${p.label}</span>
        </span>
        <span>→</span>
      </a>`
    )
    .join('');
  $('#heroCtaCv').textContent = d.hero.ctaCv;
  $('#heroCtaCv').setAttribute('href', d.hero.cvHref);
  $('#heroCtaPrimary').textContent = d.hero.ctaPrimary;
  $('#heroCtaSecondary').textContent = d.hero.ctaSecondary;

  // Section 02 — Modules
  $('#modKicker').textContent = d.modules.kicker;
  $('#modTitle').textContent = d.modules.title;
  $('#modMeta').textContent = d.modules.meta;
  $('#eduTrackTag').textContent = d.modules.eduTrack;
  $('#eduPeriod').textContent = d.modules.eduPeriod;
  $('#eduUni').textContent = d.modules.eduTitle;
  $('#eduDegree').textContent = d.modules.eduDegree;
  $('#eduGpaChip').textContent = d.modules.eduGpa;
  $('#eduSemChip').textContent = d.modules.eduSem;
  $('#eduHighSchool').textContent = d.modules.eduHighSchool;
  $('#eduCourseLabel').textContent = d.modules.eduCourseLabel;
  $('#eduCourses').innerHTML = d.modules.courses.map((c) => `<span class="mini-tag">${c}</span>`).join('');

  renderDiscTrack();
  renderDash();

  // Section 03 — Projects
  $('#projKicker').textContent = d.projects.kicker;
  $('#projTitle').textContent = d.projects.title;
  $('#projMeta').textContent = d.projects.meta;
  $('#filterBar').innerHTML = d.projects.filters
    .map(
      (f) =>
        `<button type="button" class="filter-pill ${state.filter === f.key ? 'is-active' : ''}" data-filter="${f.key}">${f.label}</button>`
    )
    .join('');
  renderProjects();

  // Section 04 — Experience
  $('#expKicker').textContent = d.experience.kicker;
  $('#expTitle').textContent = d.experience.title;
  $('#expMeta').textContent = d.experience.meta;
  $('#expGrid').innerHTML = d.experience.cards
    .map((c) => {
      const body = c.committees
        ? `<div class="committee-list">
            ${c.committees
              .map((cm) => `<div class="committee-item"><strong>${cm.name}</strong>${cm.role}</div>`)
              .join('')}
           </div>`
        : `<p class="exp-card__desc">${c.desc}</p>`;
      return `
        <article class="glass-card exp-card">
          <div class="exp-card__head">
            <span class="exp-card__index">${c.num}</span>
            <span class="exp-card__period">${c.period}</span>
          </div>
          <div>
            <h3 class="exp-card__title">${c.title}</h3>
            <p class="exp-card__org">${c.org}</p>
          </div>
          ${body}
        </article>`;
    })
    .join('');

  // Section 05 — Credentials
  $('#credKicker').textContent = d.credentials.kicker;
  $('#credTitle').textContent = d.credentials.title;
  $('#credMeta').textContent = d.credentials.meta;
  $('#honorsGrid').innerHTML = d.credentials.honors
    .map(
      (h) => `
      <article class="glass-card honor-card">
        <span class="honor-card__badge">// ${h.badge}</span>
        <h3 class="honor-card__title">${h.title}</h3>
        <p class="honor-card__sub">${h.sub}</p>
      </article>`
    )
    .join('');
  $('#certsGrid').innerHTML = d.credentials.certs
    .map(
      (c) => `
      <article class="glass-card cert-card">
        <div>
          <div class="cert-card__top">
            <span class="cert-card__issuer">${c.issuer}</span>
            <span class="cert-card__date">${c.date}</span>
          </div>
          <h3 class="cert-card__title">${c.title}</h3>
        </div>
        <div class="cert-card__foot">
          <span>${c.idText}</span>
          ${
            c.verifyUrl
              ? `<a class="cert-verify" href="${c.verifyUrl}" target="_blank" rel="noopener noreferrer">${c.verifyLabel}</a>`
              : `<span>//</span>`
          }
        </div>
      </article>`
    )
    .join('');
  $('#certNote').textContent = d.credentials.note;

  // Section 06 — Skills
  $('#skillsKicker').textContent = d.skills.kicker;
  $('#skillsTitle').textContent = d.skills.title;
  $('#skillsMeta').textContent = d.skills.meta;
  $('#skillsGrid').innerHTML = d.skills.groups
    .map(
      (g) => `
      <article class="glass-card skill-card">
        <div class="skill-card__head">
          <h3 class="skill-card__title">${g.title}</h3>
          ${PIXEL_ICONS[g.icon] || ''}
        </div>
        <div class="skill-chips">
          ${g.items
            .map((it) => `<span class="skill-chip">${it.name} <small>// ${it.detail}</small></span>`)
            .join('')}
        </div>
      </article>`
    )
    .join('');
  $('#studyLabel').textContent = d.skills.studyLabel;
  $('#langBars').innerHTML = d.skills.languages
    .map(
      (l) => `
      <div class="lang-meter">
        <div class="lang-meter__label">
          <span>${l.name}</span>
          <span>${l.level}</span>
        </div>
        <div class="lang-meter__track">
          <div class="lang-meter__fill" style="width:${l.pct}%"></div>
        </div>
      </div>`
    )
    .join('');

  // Section 07 — Contact
  $('#contactKicker').textContent = d.contact.kicker;
  $('#contactTitle').textContent = d.contact.title;
  $('#contactHeadline').textContent = d.contact.headline;
  $('#contactSub').textContent = d.contact.sub;
  $('#contactBtnEmail').textContent = d.contact.btnEmail;
  $('#contactBtnCvId').textContent = d.contact.btnCvId;
  $('#contactBtnCvEn').textContent = d.contact.btnCvEn;
  $('#contactBtnCopy').textContent = d.contact.btnCopy;
  $('#cGithubLabel').textContent = d.contact.githubLabel;
  $('#cLocLabel').textContent = d.contact.locationLabel;
  $('#cLocVal').textContent = d.contact.locationVal;
  $('#cEmailLabel').textContent = d.contact.emailLabel;
  $('#cPhoneLabel').textContent = d.contact.phoneLabel;
  $('#cLinkedinLabel').textContent = d.contact.linkedinLabel;
  $('#footerLeft').textContent = d.contact.footerLeft;
  $('#footerMid').textContent = d.contact.footerMid;
  $('#footerRight').textContent = d.contact.footerRight;

  renderGallery();
  bindCardSpotlight();
  bindScrollSpy();
}

/* Real Project & Campus Photography Archive */
const PROJECT_MEDIA = {
  'fire-robot': [
    {
      src: 'assets/gallery/robot-unit.webp',
      pos: 'center 52%',
      idCap: 'Unit Prototipe Robot Line Follower Pemadam Api',
      enCap: 'Fire-Fighting Line-Follower Robot Prototype Unit'
    },
    {
      src: 'assets/gallery/robot-team.webp',
      pos: 'center 58%',
      idCap: 'Tim 5 Orang Robot Line Follower Pemadam Api — UPI Purwakarta',
      enCap: '5-Member Fire-Fighting Robot Team — UPI Purwakarta'
    }
  ],
  'chili-iot': [
    {
      src: 'assets/gallery/chili-device.webp',
      pos: 'center 52%',
      idCap: 'Perangkat Smart Chili Farming (Arduino, LCD & Sensor Tanah)',
      enCap: 'Smart Chili Farming Device (Arduino, LCD & Soil Sensor)'
    },
    {
      src: 'assets/gallery/chili-team.webp',
      pos: 'center 68%',
      idCap: 'Dokumentasi Tim Smart Chili Farming',
      enCap: 'Smart Chili Farming Team Documentation'
    }
  ],
  aquaflow: [
    {
      src: 'assets/gallery/aquaflow.webp',
      pos: 'center 16%',
      idCap: 'Kabar AquaFlow — Tim & Prototipe Deteksi Sumbatan IoT–ML',
      enCap: 'AquaFlow — IoT–ML Drainage Blockage Team & Prototype'
    }
  ],
  mindheal: [
    {
      src: 'assets/gallery/mindheal.webp',
      pos: 'center 66%',
      idCap: 'Tim Konsep Produk & Desain Lo-Fi MindHeal',
      enCap: 'MindHeal Product Concept & Lo-Fi Design Team'
    }
  ]
};

const GALLERY_META = {
  id: {
    kicker: '// VISUAL ARCHIVE • 10 DOKUMENTASI',
    title: 'DOKUMENTASI PROYEK & KEGIATAN KAMPUS',
    photoLabel: 'FOTO',
    filters: [
      { key: 'all', label: 'SEMUA (10)' },
      { key: 'project', label: 'PROYEK (6)' },
      { key: 'campus', label: 'ORGANISASI & KAMPUS (4)' }
    ]
  },
  en: {
    kicker: '// VISUAL ARCHIVE • 10 PHOTOS',
    title: 'PROJECT & CAMPUS DOCUMENTATION',
    photoLabel: 'PHOTOS',
    filters: [
      { key: 'all', label: 'ALL (10)' },
      { key: 'project', label: 'PROJECTS (6)' },
      { key: 'campus', label: 'CAMPUS & ORG (4)' }
    ]
  }
};

const GALLERY_ITEMS = [
  {
    src: 'assets/gallery/robot-unit.webp',
    pos: 'center 52%',
    cat: 'project',
    idTag: 'ROBOT LINE FOLLOWER',
    enTag: 'FIRE-FIGHTING ROBOT',
    idCap: 'Prototipe Robot Line Follower Pemadam Api',
    enCap: 'Fire-Fighting Line-Follower Robot Prototype'
  },
  {
    src: 'assets/gallery/robot-team.webp',
    pos: 'center 58%',
    cat: 'project',
    idTag: 'ROBOT LINE FOLLOWER',
    enTag: 'FIRE-FIGHTING ROBOT',
    idCap: 'Tim 5 Orang Robot Pemadam Api — UPI',
    enCap: '5-Member Robotics Team — UPI Purwakarta'
  },
  {
    src: 'assets/gallery/algorithmia.webp',
    pos: 'center 68%',
    cat: 'campus',
    idTag: 'KEPANITIAAN',
    enTag: 'COMMITTEE',
    idCap: 'Kepanitiaan Algorithmia Fest 2.0',
    enCap: 'Algorithmia Fest 2.0 Committee'
  },
  {
    src: 'assets/gallery/chili-device.webp',
    pos: 'center 52%',
    cat: 'project',
    idTag: 'SMART CHILI FARMING',
    enTag: 'SMART CHILI FARMING',
    idCap: 'Perangkat Smart Chili Farming (Sensor & LCD)',
    enCap: 'Smart Chili Farming Prototype (Sensor & LCD)'
  },
  {
    src: 'assets/gallery/pospek.webp',
    pos: 'center center',
    cat: 'campus',
    wide: true,
    idTag: 'KEPANITIAAN BEM UPI',
    enTag: 'BEM UPI COMMITTEE',
    idCap: 'Tim Panitia POSPEK — BEM UPI Purwakarta',
    enCap: 'POSPEK Orientation Committee — BEM UPI Purwakarta'
  },
  {
    src: 'assets/gallery/chili-team.webp',
    pos: 'center 68%',
    cat: 'project',
    idTag: 'SMART CHILI FARMING',
    enTag: 'SMART CHILI FARMING',
    idCap: 'Tim Sistem Pemantauan Tanaman Cabai',
    enCap: 'Chili-Plant Soil Moisture Monitoring Team'
  },
  {
    src: 'assets/gallery/aquaflow.webp',
    pos: 'center 16%',
    cat: 'project',
    idTag: 'AQUAFLOW IOT–ML',
    enTag: 'AQUAFLOW IOT–ML',
    idCap: 'Kabar AquaFlow — Photobooth & Prototipe',
    enCap: 'AquaFlow — Team Photobooth & Prototype'
  },
  {
    src: 'assets/gallery/mindheal.webp',
    pos: 'center 66%',
    cat: 'project',
    idTag: 'MINDHEAL UI/UX',
    enTag: 'MINDHEAL UI/UX',
    idCap: 'Sesi Diskusi Tim Prototipe MindHeal',
    enCap: 'MindHeal Prototype Team Workshop'
  },
  {
    src: 'assets/gallery/deltavia-strip.webp',
    pos: 'center 22%',
    cat: 'campus',
    idTag: 'HIMATRONIKA-AI',
    enTag: 'HIMATRONIKA-AI',
    idCap: 'Photobooth Deltavia — MKB UPI Angk. 2024',
    enCap: 'Deltavia Photobooth — MKB UPI Class of 2024'
  },
  {
    src: 'assets/gallery/deltavia-upi.webp',
    pos: 'center 42%',
    cat: 'campus',
    wide: true,
    idTag: 'MKB UPI PURWAKARTA',
    enTag: 'MKB UPI PURWAKARTA',
    idCap: 'Kebersamaan Mahasiswi MKB UPI (Deltavia 2024)',
    enCap: 'Mechatronics & AI Cohort — UPI Purwakarta'
  }
];

state.galleryFilter = 'all';
state.lightboxList = [];
state.lightboxIdx = 0;

function renderGallery() {
  const meta = GALLERY_META[state.lang];
  const kEl = $('#galleryKicker');
  if (!kEl) return;
  kEl.textContent = meta.kicker;
  $('#galleryTitle').textContent = meta.title;
  $('#galleryFilterBar').innerHTML = meta.filters
    .map(
      (f) =>
        `<button type="button" class="filter-pill ${state.galleryFilter === f.key ? 'is-active' : ''}" data-gfilter="${f.key}">${f.label}</button>`
    )
    .join('');

  $('#galleryGrid').innerHTML = GALLERY_ITEMS.map((item, idx) => {
    const hidden = state.galleryFilter !== 'all' && item.cat !== state.galleryFilter;
    const tag = state.lang === 'id' ? item.idTag : item.enTag;
    const cap = state.lang === 'id' ? item.idCap : item.enCap;
    return `
      <button type="button" class="gallery-card ${item.wide && state.galleryFilter === 'all' ? 'gallery-card--wide' : ''} ${hidden ? 'is-hidden' : ''}" data-gidx="${idx}" aria-label="${cap}">
        <img src="${item.src}" alt="${cap}" style="object-position:${item.pos};" />
        <span class="gallery-card__overlay">
          <span class="gallery-card__tag">${tag}</span>
          <span class="gallery-card__cap">${cap}</span>
        </span>
      </button>`;
  }).join('');
}

function openLightbox(list, startIdx) {
  state.lightboxList = list;
  state.lightboxIdx = startIdx;
  updateLightboxView();
  $('#lightboxModal').classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function updateLightboxView() {
  const list = state.lightboxList;
  if (!list.length) return;
  const idx = ((state.lightboxIdx % list.length) + list.length) % list.length;
  state.lightboxIdx = idx;
  const cur = list[idx];
  $('#lightboxImg').src = cur.src;
  $('#lightboxImg').alt = cur.cap;
  $('#lightboxTag').textContent = cur.tag;
  $('#lightboxCap').textContent = cur.cap;
  $('#lightboxCounter').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
}

function closeLightbox() {
  $('#lightboxModal').classList.remove('is-open');
  if (!$('#projectModal').classList.contains('is-open')) {
    document.body.style.overflow = '';
  }
}

function renderDiscTrack() {
  const tracks = PORTFOLIO_DATA[state.lang].modules.tracks;
  const t = tracks[state.trackIdx % tracks.length];
  $('#discTrackName').textContent = t.file;
  $('#discTrackDesc').textContent = t.desc;
  $('#discCard').classList.toggle('is-playing', state.isPlaying);
  $('#discPlayBtn').innerHTML = state.isPlaying ? '❚❚' : '▶';
}

function renderDash() {
  const d = PORTFOLIO_DATA[state.lang].modules;
  $('#dashTitle').textContent = d.dashTitle;
  $('#dashStatus').textContent = d.dashStatus;
  $('#dashTabs').innerHTML = d.dashTabs
    .map(
      (t) =>
        `<button type="button" class="dash-tab ${state.dashTab === t.id ? 'is-active' : ''}" data-dash="${t.id}">${t.tab}</button>`
    )
    .join('');
  const active = d.dashTabs.find((t) => t.id === state.dashTab) || d.dashTabs[0];
  $('#dashBig').textContent = active.big;
  $('#dashLabel').textContent = active.label;
  $('#dashDesc').textContent = active.desc;
}

function renderProjects() {
  const p = PORTFOLIO_DATA[state.lang].projects;
  const photoWord = state.lang === 'id' ? 'FOTO' : 'PHOTO';
  const knotSrc = window.__KNOT_IMG_SRC__ || 'assets/chrome-knot.webp';
  $('#projectsGrid').innerHTML = p.items
    .map((item) => {
      const hidden = state.filter !== 'all' && item.category !== state.filter;
      const featuredClass = item.featured && state.filter === 'all' ? 'project-card--featured' : '';
      const mediaList = PROJECT_MEDIA[item.id];
      const mediaBlock = mediaList
        ? `<div class="project-card__media">
            <img src="${mediaList[0].src}" alt="${state.lang === 'id' ? mediaList[0].idCap : mediaList[0].enCap}" style="object-position:${mediaList[0].pos};" />
            <span class="project-card__media-badge">${mediaList.length} ${photoWord}</span>
          </div>`
        : '';
      const sideVisual =
        item.featured && state.filter === 'all'
          ? `<div class="project-card__metric-box">
              <img class="project-card__sculpture" src="${knotSrc}" alt="3D Chrome Sculpture" />
              <div class="project-card__stat-val">${item.metricValue}</div>
              <div class="micro-label">${item.metricLabel}</div>
            </div>`
          : '';
      const repoBadge = item.repoUrl
        ? `<a class="repo-pill-link" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">${p.repoLabel}</a>`
        : '';
      return `
        <article class="glass-card project-card ${featuredClass} ${hidden ? 'is-hidden' : ''}" data-project="${item.id}" tabindex="0" role="button" aria-label="${item.title}">
          <div>
            ${mediaBlock}
            <div class="project-card__top">
              <span class="project-card__cat">${item.catLabel}</span>
              <span class="project-card__year">${item.year}</span>
            </div>
            <h3 class="project-card__title">${item.title}</h3>
            <p class="project-card__role">${item.role}</p>
            <ul class="project-card__bullets">
              ${item.bullets.map((b) => `<li>${b}</li>`).join('')}
            </ul>
            <div class="project-card__footer">
              <div class="course-tags">
                ${item.tags.map((tg) => `<span class="mini-tag">${tg}</span>`).join('')}
              </div>
              <div style="display:inline-flex; align-items:center; gap:10px;">
                ${repoBadge}
                <span class="project-card__inspect">${p.inspectLabel} →</span>
              </div>
            </div>
          </div>
          ${sideVisual}
        </article>`;
    })
    .join('');

  bindCardSpotlight();
}

function openProjectModal(projectId) {
  const p = PORTFOLIO_DATA[state.lang].projects;
  const item = p.items.find((x) => x.id === projectId);
  if (!item) return;

  $('#modalCat').textContent = `${item.catLabel} // ${item.year}`;
  $('#modalTitle').textContent = item.title;
  $('#modalRole').textContent = item.role;
  $('#modalMetric').textContent = `${item.metricValue} — ${item.metricLabel}`;

  const repoEl = $('#modalRepoLink');
  if (item.repoUrl) {
    repoEl.href = item.repoUrl;
    repoEl.textContent = p.repoLabel;
    repoEl.style.display = 'inline-flex';
  } else {
    repoEl.style.display = 'none';
  }

  const photosEl = $('#modalPhotos');
  const mediaList = PROJECT_MEDIA[projectId];
  if (photosEl && mediaList && mediaList.length) {
    photosEl.style.display = 'grid';
    photosEl.dataset.pid = projectId;
    photosEl.innerHTML = mediaList
      .map((m, i) => {
        const cap = state.lang === 'id' ? m.idCap : m.enCap;
        return `<button type="button" class="modal-photo-btn" data-mpidx="${i}" aria-label="${cap}">
          <img src="${m.src}" alt="${cap}" style="object-position:${m.pos};" />
        </button>`;
      })
      .join('');
  } else if (photosEl) {
    photosEl.style.display = 'none';
    photosEl.innerHTML = '';
  }

  $('#modalBullets').innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join('');
  $('#modalTags').innerHTML = item.tags.map((t) => `<span class="mini-tag">${t}</span>`).join('');
  $('#projectModal').classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  $('#projectModal').classList.remove('is-open');
  document.body.style.overflow = '';
}

function showToast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('is-show'), 2600);
}

function copyEmail() {
  const email = 'nurjiha0305@gmail.com';
  const msg = PORTFOLIO_DATA[state.lang].contact.copiedToast;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(() => showToast(msg)).catch(() => fallbackCopy(email, msg));
  } else {
    fallbackCopy(email, msg);
  }
}

function fallbackCopy(text, msg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
  } catch (_) {
    /* ignore */
  }
  document.body.removeChild(ta);
  showToast(msg);
}

function bindCardSpotlight() {
  document.querySelectorAll('.glass-card').forEach((card) => {
    if (card.dataset.spotBound) return;
    card.dataset.spotBound = '1';
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

let spyObserver = null;
function bindScrollSpy() {
  if (spyObserver) spyObserver.disconnect();
  const sections = document.querySelectorAll('section[id]');
  spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          document.querySelectorAll('[data-rail]').forEach((el) => {
            el.classList.toggle('is-active', el.dataset.rail === id);
          });
          document.querySelectorAll('[data-nav]').forEach((el) => {
            el.classList.toggle('is-active', el.dataset.nav === id);
          });
        }
      });
    },
    { rootMargin: '-32% 0px -54% 0px', threshold: 0.02 }
  );
  sections.forEach((s) => spyObserver.observe(s));
}

function initReveals() {
  const revObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revObserver.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
  initReveals();

  document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      try {
        localStorage.setItem('nurjiha_lang', state.lang);
      } catch (_) {
        /* ignore */
      }
      renderAll();
    });
  });

  $('#mobileMenuBtn').addEventListener('click', () => {
    $('#mobileDrawer').classList.toggle('is-open');
  });
  $('#mobileDrawer').addEventListener('click', (e) => {
    if (e.target.tagName === 'A') $('#mobileDrawer').classList.remove('is-open');
  });

  $('#discPlayBtn').addEventListener('click', () => {
    state.isPlaying = !state.isPlaying;
    if (state.isPlaying) startAmbientPulse();
    else stopAmbientPulse();
    renderDiscTrack();
  });
  $('#discPrevBtn').addEventListener('click', () => {
    const len = PORTFOLIO_DATA[state.lang].modules.tracks.length;
    state.trackIdx = (state.trackIdx - 1 + len) % len;
    renderDiscTrack();
  });
  $('#discNextBtn').addEventListener('click', () => {
    const len = PORTFOLIO_DATA[state.lang].modules.tracks.length;
    state.trackIdx = (state.trackIdx + 1) % len;
    renderDiscTrack();
  });

  $('#dashTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dash]');
    if (!btn) return;
    state.dashTab = btn.dataset.dash;
    renderDash();
  });

  $('#filterBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    document.querySelectorAll('#filterBar .filter-pill').forEach((p) => {
      p.classList.toggle('is-active', p.dataset.filter === state.filter);
    });
    renderProjects();
  });

  $('#galleryFilterBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-gfilter]');
    if (!btn) return;
    state.galleryFilter = btn.dataset.gfilter;
    renderGallery();
  });

  $('#galleryGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-gidx]');
    if (!card) return;
    const clickedIdx = Number(card.dataset.gidx);
    const visibleItems = GALLERY_ITEMS.map((it, idx) => ({ it, idx })).filter(
      ({ it }) => state.galleryFilter === 'all' || it.cat === state.galleryFilter
    );
    const mapped = visibleItems.map(({ it }) => ({
      src: it.src,
      tag: state.lang === 'id' ? it.idTag : it.enTag,
      cap: state.lang === 'id' ? it.idCap : it.enCap
    }));
    const startAt = Math.max(
      0,
      visibleItems.findIndex((x) => x.idx === clickedIdx)
    );
    openLightbox(mapped, startAt);
  });

  $('#modalPhotos').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mpidx]');
    if (!btn) return;
    const pid = $('#modalPhotos').dataset.pid;
    const mediaList = PROJECT_MEDIA[pid] || [];
    const proj = PORTFOLIO_DATA[state.lang].projects.items.find((x) => x.id === pid);
    const mapped = mediaList.map((m) => ({
      src: m.src,
      tag: proj ? proj.catLabel : 'PROJECT',
      cap: state.lang === 'id' ? m.idCap : m.enCap
    }));
    openLightbox(mapped, Number(btn.dataset.mpidx));
  });

  $('#projectsGrid').addEventListener('click', (e) => {
    const card = e.target.closest('[data-project]');
    if (!card) return;
    openProjectModal(card.dataset.project);
  });
  $('#projectsGrid').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('[data-project]');
      if (card) {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    }
  });

  $('#modalCloseBtn').addEventListener('click', closeProjectModal);
  $('#projectModal').addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') closeProjectModal();
  });

  $('#lightboxCloseBtn').addEventListener('click', closeLightbox);
  $('#lightboxPrevBtn').addEventListener('click', () => {
    state.lightboxIdx -= 1;
    updateLightboxView();
  });
  $('#lightboxNextBtn').addEventListener('click', () => {
    state.lightboxIdx += 1;
    updateLightboxView();
  });
  $('#lightboxModal').addEventListener('click', (e) => {
    if (e.target.id === 'lightboxModal') closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if ($('#lightboxModal').classList.contains('is-open')) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') {
        state.lightboxIdx -= 1;
        updateLightboxView();
      } else if (e.key === 'ArrowRight') {
        state.lightboxIdx += 1;
        updateLightboxView();
      }
      return;
    }
    if (e.key === 'Escape') closeProjectModal();
  });

  $('#heroCtaSecondary').addEventListener('click', copyEmail);
  $('#contactBtnCopy').addEventListener('click', copyEmail);
});

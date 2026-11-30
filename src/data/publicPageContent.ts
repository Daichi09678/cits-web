import type { PublicPageDefinition } from "@/lib/publicPageContent";

const awardDocumentDefaults = { imageUrl: "", year: "", status: "", detailDescription: "" };

export const publicPageDefinitions = {
  about: {
    title: "Tentang Kami",
    sections: [
      {
        key: "about-hero-heading",
        title: "Profil, Logo & Tombol Pembuka",
        fields: [
          {
            key: "about_hero_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "about_hero_text_2",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "about_hero_text_3",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "about_hero_text_4",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "about_hero_src_5",
            label: "Alamat gambar / logo",
            kind: "image",
          },
          {
            key: "about_hero_alt_6",
            label: "Teks alternatif logo",
            kind: "text",
          },
          {
            key: "about_hero_src_7",
            label: "Alamat gambar / logo",
            kind: "image",
          },
          {
            key: "about_hero_alt_8",
            label: "Teks alternatif logo",
            kind: "text",
          },
          {
            key: "about_hero_text_9",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "about_hero_text_10",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "about_hero_href_11",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "about_hero_text_12",
            label: "Label",
            kind: "text",
          },
          {
            key: "about_hero_href_13",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "about_hero_text_14",
            label: "Label",
            kind: "text",
          },
          { key: "footer_description", label: "Deskripsi footer", kind: "textarea", hidden: true },
          { key: "footer_legal", label: "Nama legal dan NIB", kind: "text", hidden: true },
          { key: "footer_contact_heading", label: "Judul kontak", kind: "text", hidden: true },
          { key: "footer_map_label", label: "Teks tautan peta", kind: "text", hidden: true },
          { key: "footer_whatsapp_label", label: "Teks tombol WhatsApp", kind: "text", hidden: true },
          { key: "footer_copyright", label: "Teks hak cipta setelah tahun", kind: "text", hidden: true },
        ],
      },
      {
        key: "vision-mission-heading",
        title: "Pengantar Visi & Misi",
        fields: [
          {
            key: "vision_mission_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "vision_mission_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "vision_mission_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "vision_mission_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "vision_mission_text_5",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "vision_mission_text_6",
            label: "Judul",
            kind: "text",
          },
          {
            key: "vision_mission_text_7",
            label: "Teks",
            kind: "text",
          },
          {
            key: "vision_mission_text_8",
            label: "Teks",
            kind: "text",
          },
          {
            key: "vision_mission_text_9",
            label: "Label",
            kind: "text",
          },
          {
            key: "vision_mission_text_10",
            label: "Label",
            kind: "text",
          },
          {
            key: "vision_mission_text_11",
            label: "Label",
            kind: "text",
          },
          {
            key: "vision_mission_text_12",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "vision_mission_text_13",
            label: "Judul",
            kind: "text",
          },
          {
            key: "vision_mission_text_14",
            label: "Deskripsi",
            kind: "textarea",
          },
        ],
      },
      {
        key: "values-heading",
        title: "Budaya Kerja & Prinsip FOCUS",
        fields: [
          {
            key: "values_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "values_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "values_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "values_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "values_text_5",
            hidden: true,
            label: "Label",
            kind: "text",
          },
        ],
      },
      {
        key: "milestones-heading",
        title: "Riwayat Perusahaan",
        fields: [
          {
            key: "milestones_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "milestones_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "milestones_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "milestones_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
        ],
      },
      {
        key: "awards-heading",
        title: "Sertifikasi & Penghargaan",
        fields: [
          {
            key: "awards_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "awards_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "awards_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "awards_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "awards_text_5",
            hidden: true,
            label: "Label",
            kind: "text",
          },
        ],
      },
      {
        key: "governance-heading",
        title: "Legalitas & Tata Kelola",
        fields: [
          {
            key: "governance_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "governance_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "governance_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "governance_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "governance_text_5",
            hidden: true,
            label: "Label",
            kind: "text",
          },
        ],
      },
      {
        key: "about-cta-heading",
        title: "Ajakan Kerja Sama & Jaminan Layanan",
        fields: [
          {
            key: "about_cta_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "about_cta_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "about_cta_text_3",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "about_cta_href_4",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "about_cta_text_5",
            label: "Label",
            kind: "text",
          },
          {
            key: "about_cta_href_6",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "about_cta_text_7",
            label: "Label",
            kind: "text",
          },
          {
            key: "about_cta_href_8",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "about_cta_text_9",
            label: "Label",
            kind: "text",
          },
          {
            key: "about_cta_text_10",
            label: "Label",
            kind: "text",
          },
          {
            key: "about_cta_text_11",
            label: "Label",
            kind: "text",
          },
          {
            key: "about_cta_text_12",
            label: "Label",
            kind: "text",
          },
        ],
      },
    ],
    texts: {
      about_hero_text_1: "Kepatuhan SPBE & Keamanan Siber",
      about_hero_text_2: "Mitra Rekayasa 18+ Tahun",
      about_hero_text_3: "Tenaga Ahli Bersertifikasi Nasional",
      about_hero_text_4: "Terdaftar OSS-RBA & SIKaP LKPP",
      about_hero_src_5: "/logo.webp",
      about_hero_alt_6: "Logo Resmi CITS Indonesia - Cipta Integrasi Teknologi Solusi",
      about_hero_src_7: "/logo-dark.webp",
      about_hero_alt_8: "Logo Resmi CITS Indonesia - Cipta Integrasi Teknologi Solusi",
      about_hero_text_9: "Cipta Integrasi Teknologi Solusi",
      about_hero_text_10: "Legalitas Resmi",
      about_hero_href_11:
        "/contact?source=about&service=Kemitraan%20Strategis%20%2F%20Kebutuhan%20Lainnya#consultation-form",
      about_hero_text_12: "Konsultasi Kemitraan Bersama Tim CITS",
      about_hero_href_13: "#legalitas-governance",
      about_hero_text_14: "Verifikasi Legalitas & Kepatuhan SPBE",
      footer_description: "",
      footer_legal: "PT Cipta Integrasi Teknologi Solusi • NIB 0220205842886",
      footer_contact_heading: "Hubungi Kami",
      footer_map_label: "Buka di Google Maps",
      footer_whatsapp_label: "Konsultasi Gratis",
      footer_copyright: "CITS Indonesia. Seluruh hak cipta dilindungi.",
      vision_mission_text_1: "Komitmen & Landasan Filosofis",
      vision_mission_text_2: "Visi & Misi",
      vision_mission_text_3: "Perusahaan",
      vision_mission_text_4:
        "Panduan terarah yang mendasari setiap rekayasa arsitektur, kepatuhan tata kelola, dan hubungan kerja sama strategis CITS bersama pemangku kepentingan digital Indonesia.",
      vision_mission_text_5: "Arah Jangka Panjang",
      vision_mission_text_6: "Visi CITS Indonesia",
      vision_mission_text_7: "“",
      vision_mission_text_8: "”",
      vision_mission_text_9: "Kemandirian dan ketahanan teknologi informasi nasional",
      vision_mission_text_10: "Daya saing berstandar mutu rekayasa enterprise global",
      vision_mission_text_11: "Dampak nyata bagi efisiensi dan transparansi publik",
      vision_mission_text_12: "Tiga Pilar Misi",
      vision_mission_text_13: "Misi Strategis Perusahaan",
      vision_mission_text_14:
        "Tiga komitmen nyata yang kami laksanakan secara berkesinambungan untuk merealisasikan visi perusahaan:",
      values_text_1: "Etos Kerja & Budaya Mutu",
      values_text_2: "Prinsip Layanan",
      values_text_3: "FOCUS",
      values_text_4:
        "Lima pilar operasional terpadu yang memandu etos kerja profesional seluruh personel CITS dalam memastikan keberhasilan proyek rekayasa teknologi informasi.",
      values_text_5: "Standar Mutu #",
      milestones_text_1: "Rekam Jejak & Pengalaman",
      milestones_text_2: "Linimasa Perjalanan",
      milestones_text_3: "CITS Indonesia",
      milestones_text_4:
        "Bukti konsistensi dedikasi kami dalam menghadirkan solusi teknologi informasi strategis di berbagai sektor krusial tanah air secara berkesinambungan sejak 2006.",
      awards_text_1: "Kredibilitas & Pengakuan Resmi",
      awards_text_2: "Sertifikasi &",
      awards_text_3: "Penghargaan Resmi",
      awards_text_4:
        "Dokumentasi resmi apresiasi dan sertifikat penyelesaian proyek dari kementerian, BUMN, dan lembaga negara atas integritas layanan CITS Indonesia.",
      awards_text_5: "Sertifikat Terdokumentasi & Sah",
      governance_text_1: "Kredibilitas Hukum & Transparansi",
      governance_text_2: "Tata Kelola &",
      governance_text_3: "Legalitas Perusahaan",
      governance_text_4:
        "Kepatuhan institusional dan perizinan berusaha resmi yang menjamin akuntabilitas serta keamanan CITS Indonesia sebagai penyedia pengadaan barang/jasa instansi publik.",
      governance_text_5: "Kepatuhan Terverifikasi",
      about_cta_text_1: "Kolaborasi Solusi Digital Terpadu",
      about_cta_text_2: "Siap Bermitra Membangun Solusi TI Bersama CITS Indonesia?",
      about_cta_text_3:
        "Diskusikan rencana transformasi digital, kebutuhan konsultasi arsitektur SPBE, atau pengembangan sistem kustom instansi Anda bersama tim tenaga ahli kami.",
      about_cta_href_4: "/contact?source=about#consultation-form",
      about_cta_text_5: "Hubungi Tim Ahli Kami",
      about_cta_href_6: "/portfolio",
      about_cta_text_7: "Lihat Seluruh Portofolio",
      about_cta_href_8: "/products",
      about_cta_text_9: "Katalog Solusi Produk",
      about_cta_text_10: "Komitmen SLA Respon Cepat (< 24 Jam Kerja)",
      about_cta_text_11: "Perjanjian Kerahasiaan Data (NDA) Dijamin",
      about_cta_text_12: "Kantor Operasional & Representasi Resmi",
    },
    collections: {
      values: {
        title: "Budaya Kerja & Prinsip FOCUS",
        section: "values-heading",
        items: [
          {
            letter: "F",
            word: "Focus & Agile",
            subtitle: "Ketajaman Prioritas",
            description:
              "Fokus presisi pada kebutuhan inti dan pencapaian target strategis organisasi klien dengan pendekatan rekayasa yang adaptif serta terukur.",
          },
          {
            letter: "O",
            word: "Objective & Strategic",
            subtitle: "Rasional & Terukur",
            description:
              "Menganalisis proses bisnis secara objektif guna merumuskan arsitektur teknologi yang tepat guna, efisien, dan bernilai jangka panjang.",
          },
          {
            letter: "C",
            word: "Customer-Centric",
            subtitle: "Kemitraan Terpercaya",
            description:
              "Menempatkan kepuasan pengguna dan keberlanjutan kemitraan jangka panjang sebagai tolok ukur kesuksesan setiap implementasi kesisteman.",
          },
          {
            letter: "U",
            word: "Up-to-Date Tech",
            subtitle: "Standar Terkini",
            description:
              "Mengadopsi inovasi teknologi modern, standar microservices, integrasi API terpadu, dan kepatuhan keamanan data berstandar enterprise.",
          },
          {
            letter: "S",
            word: "Solid Synergy",
            subtitle: "Kolaborasi Tim Ahli",
            description:
              "Sinergi tenaga ahli multidisiplin yang berintegritas tinggi untuk menghadirkan kualitas rekayasa sistem yang unggul dan dapat diandalkan.",
          },
        ],
      },
      milestones: {
        title: "Riwayat Perusahaan",
        section: "milestones-heading",
        items: [
          {
            year: "2006",
            category: "Awal Pendirian",
            scope: "Rekayasa Sistem Mandiri",
            title: "Pendirian CV CITS Indonesia",
            description:
              "Memulai kiprah sebagai perusahaan mandiri dalam rekayasa perangkat lunak dan pengembangan portal web sistemik berbasis teknologi open-source.",
          },
          {
            year: "2008",
            category: "Layanan Publik",
            scope: "Kesehatan & Perizinan Terpadu",
            title: "Sistem Kesehatan & Perizinan Batam Online",
            description:
              "Pengembangan Sistem Informasi Rumah Sakit, SMS Gateway gateway interaktif, dan portal perizinan terintegrasi Batam Online.",
          },
          {
            year: "2009",
            category: "Instansi Pusat",
            scope: "BKPM RI & Pemerintah Provinsi",
            title: "Kemitraan Strategis BKPM & Sektor Publik",
            description:
              "Dipercaya mengembangkan sistem pendukung perizinan investasi pada BKPM RI serta sistem informasi Dinas Peternakan Jawa Barat.",
          },
          {
            year: "2011",
            category: "Portal Nasional",
            scope: "LPP RRI & Pemeliharaan BKPM",
            title: "Portal Nasional RRI & Pemeliharaan BKPM",
            description:
              "Pembangunan portal nasional terpadu Lembaga Penyiaran Publik RRI dan pelaksanaan pemeliharaan kesisteman berkala infrastruktur BKPM.",
          },
          {
            year: "2014",
            category: "Enterprise BI",
            scope: "IBM Cognos & SPIPISE BKPM",
            title: "BI & EIS SPIPISE Berbasis IBM Cognos",
            description:
              "Pengembangan sistem Business Intelligence & Executive Information System perizinan penanaman modal berskala nasional untuk BKPM RI.",
          },
          {
            year: "2017",
            category: "Lembaga Yudikatif",
            scope: "Mahkamah Agung RI",
            title: "Sistem Manajemen Kepegawaian (SIMKEP) MA RI",
            description:
              "Pengembangan dan modernisasi fungsi Sistem Informasi Kepegawaian (SIMKEP) untuk ribuan aparatur peradilan di seluruh lingkungan Mahkamah Agung RI.",
          },
          {
            year: "2019",
            category: "Riset & Sains",
            scope: "BPPT / BRIN Oseanografi",
            title: "Portal Data Kelautan Nasional (NODC) BPPT / BRIN",
            description:
              "Pembangunan portal integrasi data kelautan nasional dengan visualisasi peta geospasial interaktif dan katalog data oseanografi terpusat.",
          },
          {
            year: "2021",
            category: "Transportasi Laut",
            scope: "Kemenhub & ESDM RI",
            title: "SIMLALA Kemenhub & Managed Service TI ESDM",
            description:
              "Rekayasa ulang platform Sistem Informasi Manajemen Lalu Lintas Angkutan Laut (SIMLALA) serta pendampingan operasional kesisteman TI BPSDM ESDM.",
          },
          {
            year: "2023",
            category: "Kependudukan Nasional",
            scope: "Kemendagri & Ketenagakerjaan",
            title: "Pemeliharaan KTP-el Kemendagri & Satu Data",
            description:
              "Dukungan keandalan kesisteman pada platform kependudukan KTP-el Ditjen Dukcapil yang melayani ratusan juta transaksi data kependudukan nasional.",
          },
          {
            year: "2025",
            category: "Transformasi Digital",
            scope: "Kementerian Investasi & Smart City",
            title: "Satu Data Investasi & Analitik Cerdas Wilayah",
            description:
              "Pengembangan portal interoperabilitas Satu Data Kementerian Investasi/BKPM dan modernisasi platform analitik cerdas lintas kementerian/lembaga.",
          },
        ],
      },
      awards: {
        title: "Sertifikasi & Penghargaan",
        section: "awards-heading",
        items: [
          {
            id: "award-1",
            ...awardDocumentDefaults,
            title: "BI & EIS for SPIPISE",
            issuer: "Badan Koordinasi Penanaman Modal RI",
            badge: "Kementerian / BKPM",
            category: "kementerian",
            description:
              "Sertifikat pengembangan Business Intelligence dan Executive Information System untuk pemantauan perizinan modal nasional secara real-time.",
            projectScope: [
              "Mengembangkan Business Intelligence dan dasbor eksekutif untuk SPIPISE.",
              "Mendukung pemantauan perizinan penanaman modal secara real-time.",
            ],
          },
          {
            id: "award-2",
            ...awardDocumentDefaults,
            title: "5 Tahun Operasional Simbakar",
            issuer: "PT Indonesia Power (PLN Nusantara Power)",
            badge: "BUMN Energi",
            category: "bumn",
            description:
              "Apresiasi atas keandalan operasional Sistem Informasi Bahan Bakar PLTU Suralaya selama 5 tahun berturut-turut tanpa insiden sistemik.",
            projectScope: [
              "Memantau pasokan dan inventaris bahan bakar PLTU Suralaya.",
              "Mendukung rekonsiliasi pasokan dan pelaporan audit logistik energi.",
            ],
          },
          {
            id: "award-3",
            ...awardDocumentDefaults,
            title: "Situng Pilgub Jawa Barat 2008",
            issuer: "KPU Provinsi Jawa Barat",
            badge: "Penyelenggara Pemilu",
            category: "egov",
            description:
              "Sertifikat keberhasilan rekayasa portal web dan Sistem Informasi Perhitungan Suara Pilgub Jawa Barat secara transparan dan akuntabel.",
            projectScope: [
              "Mengembangkan portal web dan sistem informasi penghitungan suara Pilgub Jawa Barat.",
              "Mendukung transparansi dan akuntabilitas publik dalam penyajian hasil penghitungan.",
            ],
            year: "2008",
          },
          {
            id: "award-4",
            ...awardDocumentDefaults,
            title: "e-Governance Award Nasional",
            issuer: "Badan Pengembangan SIT Daerah Prov. Jabar",
            badge: "Penghargaan Nasional",
            category: "egov",
            description:
              "Penghargaan e-Governance Award Provinsi Tingkat Nasional atas kontribusi pengembangan tata kelola pemerintahan digital terintegrasi.",
            projectScope: ["Mendukung pengembangan tata kelola pemerintahan digital yang terintegrasi."],
          },
          {
            id: "award-5",
            ...awardDocumentDefaults,
            title: "Juara 2 Lomba Website SKPD",
            issuer: "Departemen Pertanian RI",
            badge: "Kementerian Pertanian",
            category: "kementerian",
            description:
              "Penghargaan peringkat kedua dalam ajang seleksi portal informasi unit kerja se-Indonesia lingkup kementerian untuk keterbukaan publik.",
            projectScope: [
              "Mengembangkan portal informasi unit kerja di lingkungan Departemen Pertanian.",
              "Mendukung keterbukaan informasi kepada publik.",
            ],
          },
          {
            id: "award-6",
            ...awardDocumentDefaults,
            title: "Sistem Informasi Diklat BPSDM",
            issuer: "BPSDM Kementerian ESDM RI",
            badge: "Kementerian ESDM",
            category: "kementerian",
            description:
              "Sertifikat pengembangan modul terintegrasi SIA, eLearning, DUPAK Online, dan platform kerja sama kelembagaan aparatur energi.",
            projectScope: [
              "Mengembangkan modul SIA, eLearning, dan DUPAK Online dalam satu sistem.",
              "Mendukung kerja sama kelembagaan aparatur sektor energi.",
            ],
          },
          {
            id: "award-7",
            ...awardDocumentDefaults,
            title: "Portal Data Kelautan Nasional",
            issuer: "BPPT / BRIN",
            badge: "Riset & Inovasi",
            category: "kementerian",
            description:
              "Sertifikat pengembangan portal pertukaran data oseanografi nasional berbasis visualisasi peta geospasial interaktif dan katalog terpusat.",
            projectScope: [
              "Menyediakan katalog terpusat untuk pertukaran data oseanografi.",
              "Menyajikan data melalui peta geospasial interaktif.",
            ],
          },
          {
            id: "award-8",
            ...awardDocumentDefaults,
            title: "Sistem Informasi Kepegawaian",
            issuer: "Mahkamah Agung RI",
            badge: "Lembaga Yudikatif",
            category: "kementerian",
            description:
              "Sertifikat peningkatan dan optimalisasi arsitektur Sistem Informasi Kepegawaian (SIMKEP) bagi seluruh satuan kerja pengadilan se-Indonesia.",
            projectScope: [
              "Mengoptimalkan arsitektur Sistem Informasi Kepegawaian (SIMKEP).",
              "Mendukung pengelolaan data aparatur di satuan kerja pengadilan.",
            ],
          },
          {
            id: "award-9",
            ...awardDocumentDefaults,
            title: "SIMLALA Pelayanan Publik",
            issuer: "Kementerian Perhubungan RI",
            badge: "Pelayanan Publik",
            category: "bumn",
            description:
              "Sertifikat rekayasa ulang dan pemeliharaan platform Manajemen Lalu Lintas Angkutan Laut untuk percepatan perizinan operasional kapal.",
            projectScope: [
              "Merekayasa ulang dan memelihara platform manajemen lalu lintas angkutan laut.",
              "Mendukung percepatan perizinan operasional kapal.",
            ],
          },
          {
            id: "award-10",
            ...awardDocumentDefaults,
            title: "E-PNBP Minerba & Operasional TI",
            issuer: "Kementerian ESDM RI",
            badge: "Pendapatan Negara",
            category: "kementerian",
            description:
              "Sertifikat penyediaan helpdesk dan rekayasa modul transaksi sistem pelaporan penerimaan negara bukan pajak sektor pertambangan minerba.",
            projectScope: [
              "Menyediakan layanan helpdesk untuk operasional sistem.",
              "Mengembangkan modul transaksi pelaporan penerimaan negara bukan pajak sektor minerba.",
            ],
          },
          {
            id: "award-11",
            ...awardDocumentDefaults,
            title: "Portal Pos & Informatika serta DRC",
            issuer: "Kementerian Kominfo RI",
            badge: "Regulasi & Kominfo",
            category: "egov",
            description:
              "Sertifikat pengembangan portal pelaporan penyelenggaraan pos dan informatika beserta infrastruktur Disaster Recovery Center (DRC).",
            projectScope: [
              "Mengembangkan portal pelaporan penyelenggaraan pos dan informatika.",
              "Menyiapkan infrastruktur pemulihan bencana (DRC).",
            ],
          },
          {
            id: "award-12",
            ...awardDocumentDefaults,
            title: "Integrasi Satu Data & Kepatuhan SPBE",
            issuer: "Kementerian Investasi / BKPM RI",
            badge: "Satu Data & SPBE",
            category: "kementerian",
            description:
              "Sertifikat perancangan arsitektur integrasi Satu Data Investasi dan kepatuhan interoperabilitas sistem pemerintahan berbasis elektronik nasional.",
            projectScope: [
              "Merancang arsitektur integrasi Satu Data Investasi.",
              "Mendukung interoperabilitas dalam kerangka Sistem Pemerintahan Berbasis Elektronik (SPBE).",
            ],
          },
        ],
      },
      governancePillars: {
        title: "Legalitas & Tata Kelola",
        section: "governance-heading",
        items: [
          {
            title: "Legalitas Usaha OSS-RBA & KBLI",
            badge: "Perizinan Berusaha Terverifikasi",
            description:
              "Memiliki legalitas hukum resmi dan kepatuhan perizinan berusaha berbasis risiko yang terdaftar sah di sistem OSS Republik Indonesia.",
            icon: "Building2",
            items: [
              "Nomor Induk Berusaha (NIB) Resmi Berbasis Risiko",
              "KBLI 62019: Aktivitas Pemrograman Komputer Lainnya",
              "KBLI 62020: Aktivitas Konsultasi Komputer & Fasilitas TI",
              "KBLI 62090: Aktivitas Teknologi Informasi & Jasa Komputer",
              "KBLI 63111: Aktivitas Pengolahan Data & Web Hosting",
            ],
          },
          {
            title: "Kualifikasi Pengadaan Pemerintah",
            badge: "Mitra Sah LKPP & LPSE",
            description:
              "Memenuhi kualifikasi tertib administrasi fiskal dan terdaftar aktif dalam ekosistem Pengadaan Barang/Jasa Pemerintah (PBJ).",
            icon: "FileCheck",
            items: [
              "Penyedia Terdaftar Aktif di SIKaP LKPP Nasional",
              "Akun Rekanan Terverifikasi di LPSE K/L/D",
              "Kesiapan Penyedia Katalog Elektronik (e-Katalog LKPP)",
              "Kepatuhan Faktur Pajak & Konfirmasi Status Wajib Pajak (KSWP)",
              "Rekam Jejak Berita Acara Serah Terima (BAST) 100% Selesai",
            ],
          },
          {
            title: "Kepatuhan Regulasi SPBE & Siber",
            badge: "Standar Regulasi Nasional",
            description:
              "Arsitektur perangkat lunak dan tata kelola data dirancang selaras dengan kerangka kebijakan digital pemerintah pusat.",
            icon: "ShieldCheck",
            items: [
              "Kepatuhan Arsitektur SPBE (Perpres No. 95 Tahun 2018)",
              "Penerapan Standar Interoperabilitas Satu Data (Perpres 39/2019)",
              "Kepatuhan UU Perlindungan Data Pribadi (UU No. 27/2022)",
              "Penerapan Prinsip Kesiapan ISO/IEC 27001 Sistem Manajemen Keamanan",
              "Prosedur Disaster Recovery Plan (DRP) & Audit Trail Teruji",
            ],
          },
          {
            title: "Kompetensi Tenaga Ahli Bersertifikasi",
            badge: "Keahlian Multi-Disiplin",
            description:
              "Didukung oleh tenaga ahli rekayasa perangkat lunak, analis data, dan arsitek sistem yang memegang sertifikasi profesi resmi.",
            icon: "Users",
            items: [
              "Arsitek Perangkat Lunak Enterprise (TOGAF, Microservices)",
              "Spesialis Keamanan Siber & DevSecOps (CISA / CEH Ready)",
              "Database Administrator & Spesialis Big Data / BI",
              "Manajer Proyek Tersertifikasi (PMP, Scrum Master, ITIL v4)",
              "Komitmen Integritas Non-Disclosure Agreement (NDA) Ketat",
            ],
          },
        ],
      },
    },
  },
  footer: {
    title: "Footer",
    sections: [
      {
        key: "footer",
        title: "Isi footer",
        fields: [
          { key: "footer_logo_light", label: "Logo tema terang", kind: "image" },
          { key: "footer_logo_dark", label: "Logo tema gelap", kind: "image" },
          { key: "footer_logo_alt_light", label: "Teks alternatif logo terang", kind: "text" },
          { key: "footer_logo_alt_dark", label: "Teks alternatif logo gelap", kind: "text" },
          { key: "footer_description", label: "Deskripsi perusahaan", kind: "textarea" },
          { key: "footer_legal", label: "Nama legal dan NIB", kind: "text" },
          { key: "footer_contact_heading", label: "Judul kontak", kind: "text" },
          { key: "footer_map_label", label: "Teks tautan Google Maps", kind: "text" },
          { key: "footer_whatsapp_label", label: "Teks tombol WhatsApp", kind: "text" },
          { key: "footer_copyright_year", label: "Tahun hak cipta", kind: "text" },
          { key: "footer_copyright", label: "Teks hak cipta", kind: "text" },
        ],
      },
    ],
    texts: {},
    collections: {},
  },
  portfolio: {
    title: "Portofolio",
    sections: [
      {
        key: "portfolio-hero-heading",
        title: "Pembuka Halaman Portofolio",
        fields: [
          {
            key: "portfolio_hero_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "portfolio_hero_text_5",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_6",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_7",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_8",
            label: "Judul",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_9",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "portfolio_hero_text_10",
            label: "Teks",
            kind: "text",
          },
          {
            key: "portfolio_hero_text_11",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "portfolio_hero_href_12",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "portfolio_hero_text_13",
            label: "Teks",
            kind: "text",
          },
        ],
      },
      {
        key: "flagship-heading",
        title: "Proyek Strategis Unggulan",
        fields: [
          {
            key: "flagship_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "flagship_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "flagship_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "flagship_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "flagship_text_5",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "flagship_text_6",
            label: "Label",
            kind: "text",
          },
          {
            key: "flagship_text_7",
            label: "Label",
            kind: "text",
          },
          {
            key: "flagship_text_8",
            label: "Teks",
            kind: "text",
          },
          {
            key: "flagship_href_9",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "flagship_text_10",
            label: "Teks",
            kind: "text",
          },
        ],
      },
      {
        key: "case-studies-list-heading",
        title: "Daftar & Pencarian Proyek",
        fields: [
          {
            key: "case_studies_list_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "case_studies_list_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "case_studies_list_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "case_studies_list_text_5",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "case_studies_list_text_6",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "case_studies_list_text_7",
            label: "Label",
            kind: "text",
          },
          {
            key: "case_studies_list_text_8",
            label: "Label",
            kind: "text",
          },
          {
            key: "case_studies_list_text_9",
            label: "Label",
            kind: "text",
          },
          {
            key: "case_studies_list_text_10",
            label: "Label",
            kind: "text",
          },
          {
            key: "case_studies_list_text_11",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "case_studies_list_text_12",
            label: "Label",
            kind: "text",
          },
          {
            key: "case_studies_list_text_13",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_14",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_15",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_16",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_17",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_18",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_19",
            label: "Teks",
            kind: "text",
          },
          {
            key: "case_studies_list_text_20",
            label: "Label",
            kind: "text",
          },
        ],
      },
      {
        key: "metrics-heading",
        title: "Capaian & Dampak Proyek",
        fields: [
          {
            key: "metrics_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "metrics_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "metrics_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "metrics_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "metrics_text_5",
            label: "Label",
            kind: "text",
          },
        ],
      },
      {
        key: "testimonials-heading",
        title: "Testimoni Klien",
        fields: [
          {
            key: "testimonials_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "testimonials_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "testimonials_text_3",
            label: "Teks",
            kind: "text",
          },
          {
            key: "testimonials_text_4",
            label: "Deskripsi",
            kind: "textarea",
          },
        ],
      },
      {
        key: "portfolio-cta-heading",
        title: "Ajakan Konsultasi Proyek",
        fields: [
          {
            key: "portfolio_cta_text_1",
            hidden: true,
            label: "Label",
            kind: "text",
          },
          {
            key: "portfolio_cta_text_2",
            label: "Judul",
            kind: "text",
          },
          {
            key: "portfolio_cta_text_3",
            label: "Deskripsi",
            kind: "textarea",
          },
          {
            key: "portfolio_cta_href_4",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "portfolio_cta_text_5",
            label: "Teks",
            kind: "text",
          },
          {
            key: "portfolio_cta_href_6",
            label: "Tujuan tombol",
            kind: "link",
          },
          {
            key: "portfolio_cta_text_7",
            label: "Teks",
            kind: "text",
          },
        ],
      },
    ],
    texts: {
      portfolio_hero_text_1: "Rekam Jejak Kemitraan & Studi Kasus Enterprise",
      portfolio_hero_text_2: "Studi Kasus Rekayasa Sistem",
      portfolio_hero_text_3: "Skala Nasional & Kemitraan Strategis",
      portfolio_hero_text_4:
        "Dokumentasi proyek nyata bagaimana CITS Indonesia memecahkan tantangan arsitektur, integrasi data, dan keandalan sistem mission-critical bersama kementerian, lembaga tinggi negara, dan BUMN sejak 2006.",
      portfolio_hero_text_5: "Mitra Resmi Kementerian & BUMN",
      portfolio_hero_text_6: "Kepatuhan Standar SPBE & Keamanan Siber",
      portfolio_hero_text_7: "18+ Tahun Rekam Jejak Teruji Sejak 2006",
      portfolio_hero_text_8: "Membutuhkan Paket Perangkat Lunak Siap Pakai?",
      portfolio_hero_text_9: "Halaman ini menampilkan",
      portfolio_hero_text_10: "Studi Kasus Proyek Custom & Penugasan Klien",
      portfolio_hero_text_11:
        ". Untuk modul perangkat lunak mandiri seperti Pelacakan Armada IoT, Manajemen Aset, atau E-Filing, silakan telusuri katalog produk kami.",
      portfolio_hero_href_12: "/products",
      portfolio_hero_text_13: "Lihat Katalog Produk",
      flagship_text_1: "Sorotan Proyek Strategis Nasional",
      flagship_text_2: "Tulang Punggung",
      flagship_text_3: "Layanan Publik Nasional",
      flagship_text_4:
        "Dua sistem berskala masif yang dipercayakan kepada tim rekayasa CITS Indonesia untuk menjamin kelancaran layanan vital jutaan masyarakat.",
      flagship_text_5: "Proyek Unggulan",
      flagship_text_6: "Tantangan Klien",
      flagship_text_7: "Solusi Rekayasa CITS",
      flagship_text_8: "Bedah Studi Kasus Lengkap",
      flagship_href_9: "/contact?source=portfolio#consultation-form",
      flagship_text_10: "Konsultasi Kebutuhan Serupa",
      case_studies_list_text_1: "Katalog Rekam Jejak Penugasan",
      case_studies_list_text_2: "Seluruh Portofolio",
      case_studies_list_text_3: "Implementasi Klien",
      case_studies_list_text_4:
        "Pilih sektor instansi untuk menelusuri rincian tantangan, solusi arsitektur, dan dampak nyata yang telah kami serahkan.",
      case_studies_list_text_5: "Menampilkan",
      case_studies_list_text_6: "studi kasus terverifikasi",
      case_studies_list_text_7: "Kartu Simetris",
      case_studies_list_text_8: "Tabel Rekapitulasi",
      case_studies_list_text_9: "Tantangan Inti:",
      case_studies_list_text_10: "Solusi Rekayasa:",
      case_studies_list_text_11: "Terverifikasi",
      case_studies_list_text_12: "Bedah Studi Kasus",
      case_studies_list_text_13: "Instansi Klien",
      case_studies_list_text_14: "Judul Penugasan & Sektor",
      case_studies_list_text_15: "Tantangan & Solusi",
      case_studies_list_text_16: "Capaian Utama (KPI)",
      case_studies_list_text_17: "Aksi",
      case_studies_list_text_18: "Tantangan:",
      case_studies_list_text_19: "Solusi:",
      case_studies_list_text_20: "Bedah Kasus",
      metrics_text_1: "Capaian Nyata",
      metrics_text_2: "Tolok Ukur Keberhasilan",
      metrics_text_3: "Proyek CITS",
      metrics_text_4:
        "Bukti keandalan operasional dan konsistensi rekayasa sistem yang dirasakan langsung oleh puluhan institusi nasional.",
      metrics_text_5: "Terverifikasi Sah",
      testimonials_text_1: "Apresiasi Kemitraan",
      testimonials_text_2: "Apa Kata",
      testimonials_text_3: "Klien Kami",
      testimonials_text_4:
        "Tanggapan langsung dari pejabat pengadaan dan pimpinan teknologi informasi kementerian serta BUMN atas integritas layanan CITS Indonesia.",
      portfolio_cta_text_1: "Kolaborasi Berdampak Nyata",
      portfolio_cta_text_2: "Siap Mengembangkan Solusi Teknologi Informasi untuk Instansi Anda?",
      portfolio_cta_text_3:
        "Diskusikan tantangan arsitektur sistem, integrasi antar-lembaga, atau modernisasi platform digital organisasi Anda bersama tim ahli CITS Indonesia.",
      portfolio_cta_href_4: "/contact?source=portfolio#consultation-form",
      portfolio_cta_text_5: "Konsultasikan Kebutuhan Proyek",
      portfolio_cta_href_6: "/services",
      portfolio_cta_text_7: "Lihat Pilar Layanan",
    },
    collections: {
      impactMetrics: {
        title: "Angka Capaian Proyek",
        section: "metrics-heading",
        items: [
          {
            value: "50+",
            label: "Proyek Strategis Nasional",
            description: "Tuntas dikembangkan untuk kementerian, lembaga tinggi negara, dan BUMN.",
          },
          {
            value: "18+",
            label: "Tahun Dedikasi Berkelanjutan",
            description: "Kiprah konsisten rekayasa teknologi informasi terpercaya sejak 2006.",
          },
          {
            value: "15+",
            label: "Kementerian & Lembaga Klien",
            description: "Kemitraan jangka panjang dengan institusi strategis tanah air.",
          },
          {
            value: "100%",
            label: "Tingkat Keberhasilan Implementasi",
            description: "Didukung kepatuhan tata kelola SPBE dan sertifikasi tenaga ahli.",
          },
        ],
      },
      testimonials: {
        title: "Testimoni Klien",
        section: "testimonials-heading",
        items: [
          {
            quote:
              "CITS Indonesia membantu kami memelihara dan mengoperasikan ekosistem KTP-el yang melayani jutaan transaksi data penduduk setiap hari. Tim yang sangat profesional, tanggap, dan berdedikasi tinggi dalam menjaga stabilitas sistem kependudukan nasional.",
            name: "Pejabat Pembuat Komitmen (PPK)",
            company: "Kementerian Dalam Negeri RI",
          },
          {
            quote:
              "Sistem SIMLALA yang dikembangkan CITS berjalan stabil dengan layanan dukungan helpdesk siaga 24/7. Integrasi dengan sistem kepelabuhanan Inaportnet dan OSS berjalan sangat lancar dan transparan bagi pengguna jasa transportasi laut.",
            name: "Direktur Teknologi Informasi",
            company: "Kementerian Perhubungan RI",
          },
          {
            quote:
              "Pembangunan Business Intelligence dan Executive Information System untuk SPIPISE sangat membantu pimpinan kementerian dalam merumuskan keputusan strategis evaluasi penanaman modal skala nasional secara real-time.",
            name: "Kepala Bidang Sistem Informasi",
            company: "Kementerian Investasi / BKPM",
          },
          {
            quote:
              "Simbakar telah beroperasi lebih dari 5 tahun berturut-turut dengan keandalan luar biasa untuk memantau logistik pasokan bahan bakar pembangkit PLTU Suralaya. Mitra teknologi yang sangat kami andalkan.",
            name: "Manajer Teknologi Informasi",
            company: "PT Indonesia Power (PLN Indonesia Power)",
          },
          {
            quote:
              "Portal Data Kelautan NODC yang dibangun CITS menjadi rujukan utama data riset kelautan nasional dengan visualisasi interaktif geospasial yang akurat dan berstandar internasional.",
            name: "Kepala Pusat Data & Informasi",
            company: "BPPT / BRIN",
          },
          {
            quote:
              "Kualitas kerja, kedisiplinan jadwal, dan ketepatan arsitektur tim CITS dalam pengembangan portal pelayanan publik serta fasilitas DRC sangat memuaskan dan taat regulasi.",
            name: "Manajer Proyek Sistem Informasi",
            company: "Kementerian Kominfo RI",
          },
        ],
      },
    },
  },
} satisfies Record<"about" | "portfolio" | "footer", PublicPageDefinition>;

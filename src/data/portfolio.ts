export type WindowType = "web" | "plugin" | "desktop";

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  indexLabel: string;
  dockLabel: string;
  title: string;
  category: string;
  badge: string;
  windowType: WindowType;
  titleBarLabel: string;
  summary: string;
  problem: string;
  solution: string;
  liveUrl?: string;
  githubUrl?: string;
  screenshots: ProjectScreenshot[];
}

export interface PublicationItem {
  id: string;
  title: string;
  venue: string;
  year: number;
  indexBadge: string;
  url: string;
  summary: string;
  tags: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  badge: string;
  detail?: string;
}

export interface ProfileInfo {
  name: string;
  shortName: string;
  roleBadge: string;
  location: string;
  bio: string;
  email: string;
  phone: string;
  avatarSrc: string;
  cvPdfUrl: string;
  links: {
    scholar: string;
    github: string;
    linkedin: string;
    website: string;
  };
}

export interface PortfolioData {
  profile: ProfileInfo;
  projects: ProjectItem[];
  publications: PublicationItem[];
  experiences: ExperienceItem[];
  education: {
    degree: string;
    institution: string;
    period: string;
    location: string;
    gpa: string;
    thesis: string;
  };
  credentials: CredentialItem[];
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Gusnaldi Kristiadi Syah",
    shortName: "GUSNALDI.KS",
    roleBadge: "Pustakawan & Tech Enthusiast",
    location: "Garut, Jawa Barat",
    bio: "Pustakawan yang mengelola layanan dan koleksi perpustakaan sekaligus membangun alat bantu kerja, seperti OPAC SLiMS, repositori SUAKA, dan skrip otomasi.",
    email: "gusnaldikrist@gmail.com",
    phone: "+6281214733783",
    avatarSrc: "/images/profile.jpg",
    cvPdfUrl: "/cv/CV_Gusnaldi-Kristiadi-Syah.pdf",
    links: {
      scholar: "https://scholar.google.co.id/citations?user=YO8D3lYAAAAJ",
      github: "https://github.com/gusnaldikrist",
      linkedin: "https://id.linkedin.com/in/tristiadis",
      website: "https://tristiadis.vercel.app/",
    },
  },
  projects: [
    {
      id: "suaka",
      indexLabel: "01",
      dockLabel: "01 SUAKA",
      title: "SUAKA (Sistem Unggah Akses Karya Ilmiah)",
      category: "Repositori Sistem",
      badge: "WEB APP · LIVE",
      windowType: "web",
      titleBarLabel: "https://lib.fkominfo.uniga.ac.id",
      summary:
        "Repositori web karya ilmiah untuk menyimpan, menelusuri, dan membaca skripsi secara daring dengan ekspor sitasi APA 7th dan BibTeX.",
      problem:
        "Arsip skripsi mahasiswa sebelumnya tersimpan di komputer lokal sehingga sulit ditelusuri secara daring.",
      solution:
        "Sistem web ini menyediakan pencarian metadata, pratinjau PDF di browser, dan ekspor sitasi APA 7th serta BibTeX.",
      liveUrl: "https://lib.fkominfo.uniga.ac.id",
      githubUrl: "https://github.com/gusnaldikrist/thesis-repo",
      screenshots: [
        {
          src: "/images/projects/suaka-0.png",
          alt: "Halaman beranda repositori SUAKA",
          caption: "Beranda utama repositori karya ilmiah SUAKA",
        },
        {
          src: "/images/projects/suaka-1.png",
          alt: "Antarmuka penelusuran repositori SUAKA",
          caption: "Pencarian dan daftar karya ilmiah di repositori SUAKA",
        },
        {
          src: "/images/projects/suaka-2.png",
          alt: "Pratinjau dokumen dan ekspor sitasi SUAKA",
          caption: "Pratinjau PDF publik beserta ekspor sitasi APA 7th & BibTeX",
        },
        {
          src: "/images/projects/suaka-3.png",
          alt: "Halaman detail dan pengelolaan SUAKA",
          caption: "Tampilan detail arsip karya ilmiah dan metadata SUAKA",
        },
      ],
    },
    {
      id: "slims-excel",
      indexLabel: "02",
      dockLabel: "02 SLiMS Excel",
      title: "SLiMS Ekspor Koleksi & Eksemplar Excel",
      category: "Plugin SLiMS",
      badge: "PHP PLUGIN · OPEN SOURCE",
      windowType: "plugin",
      titleBarLabel: "SLiMS 9 Bulian · Plugin Pelaporan (.xlsx)",
      summary:
        "Plugin SLiMS 9 Bulian untuk mengekspor data inventaris dan stok opname 21 kolom ke file Excel (.xlsx) dengan hitungan stok otomatis.",
      problem:
        "Ekspor bawaan SLiMS hanya mengunduh daftar judul tanpa menghitung jumlah eksemplar di rak, dipinjam, atau rusak.",
      solution:
        "Plugin ini merangkum satu judul per baris dalam 21 kolom beserta total stok, freeze pane, dan filter tabel.",
      githubUrl: "https://github.com/gusnaldikrist/slims-export-koleksi-excel",
      screenshots: [
        {
          src: "/images/projects/slims-excel-1.png",
          alt: "Panel plugin Ekspor Koleksi & Eksemplar di SLiMS 9 Bulian",
          caption: "Halaman filter & unduh laporan pada menu Reporting SLiMS",
        },
        {
          src: "/images/projects/slims-excel-2.png",
          alt: "Hasil file Excel 21 kolom dari plugin SLiMS",
          caption: "Output spreadsheet .xlsx 21 kolom dengan kalkulasi stok otomatis",
        },
      ],
    },
    {
      id: "slims-self-checkout",
      indexLabel: "03",
      dockLabel: "03 Self-Checkout",
      title: "SLiMS Self-Checkout (Anjungan Sirkulasi Mandiri)",
      category: "Plugin SLiMS",
      badge: "PLUGIN KIOSK",
      windowType: "plugin",
      titleBarLabel: "SLiMS 9 Bulian · Kiosk Anjungan Mandiri",
      summary:
        "Plugin anjungan SLiMS 9 Bulian agar pemustaka dapat meminjam dan memperpanjang buku sendiri lewat pemindai barcode.",
      problem:
        "Antrean sirkulasi pada jam sibuk membuat pustakawan harus menangani transaksi pinjam dan perpanjangan rutin secara manual.",
      solution:
        "Anjungan kiosk ini membaca kartu anggota dan barcode buku lalu mencatat transaksi langsung ke database SLiMS 9 Bulian.",
      screenshots: [
        {
          src: "/images/projects/slims-kiosk-1.png",
          alt: "Antarmuka kiosk SLiMS Self-Checkout",
          caption: "Tampilan anjungan peminjaman mandiri dengan barcode scanner",
        },
        {
          src: "/images/projects/slims-kiosk-2.png",
          alt: "Proses transaksi perpanjangan SLiMS Self-Checkout",
          caption: "Status transaksi dan perpanjangan masa pinjam mandiri",
        },
      ],
    },
    {
      id: "pindex",
      indexLabel: "04",
      dockLabel: "04 PINDEX",
      title: "PINDEX",
      category: "Aplikasi Desktop",
      badge: "DESKTOP · OFFLINE-FIRST",
      windowType: "desktop",
      titleBarLabel: "PINDEX.exe · Pencarian Dokumen Kerja",
      summary:
        "Aplikasi desktop Windows offline untuk mencari dokumen kerja, SOP operasional, dan logbook di folder lokal.",
      problem:
        "Berkas SOP dan arsip kerja yang tersebar di banyak folder lokal memakan waktu saat dicari.",
      solution:
        "Aplikasi ini mengindeks folder lokal agar pengguna dapat mencari isi dan nama dokumen kerja tanpa koneksi internet.",
      screenshots: [
        {
          src: "/images/projects/pindex-1.png",
          alt: "Antarmuka aplikasi desktop PINDEX",
          caption: "Pencarian cepat dokumen SOP dan logbook kerja secara offline",
        },
      ],
    },
    {
      id: "bibliosheet",
      indexLabel: "05",
      dockLabel: "05 BiblioSheet",
      title: "BiblioSheet",
      category: "Bibliometrik Tool",
      badge: "WEB TOOL · LIVE",
      windowType: "web",
      titleBarLabel: "https://biblio-dash.vercel.app",
      summary:
        "Alat web untuk membantu penelitian bibliometrik dengan mengubah file metadata sitasi (.bib) menjadi tabel spreadsheet (.xlsx) agar mudah dianalisis.",
      problem:
        "Pengolahan file bibliografi (.bib) secara manual untuk tabulasi tren publikasi dan kolaborasi penulis memerlukan banyak langkah berulang.",
      solution:
        "Alat web ini membaca file .bib lalu mengekspor daftar penulis, tahun, sumber, dan kata kunci ke format tabel.",
      liveUrl: "https://biblio-dash.vercel.app/",
      screenshots: [
        {
          src: "/images/projects/bibliosheet-1.png",
          alt: "Antarmuka web tool BiblioSheet",
          caption: "Halaman unggah dan konversi metadata .bib pada BiblioSheet",
        },
        {
          src: "/images/projects/bibliosheet-2.png",
          alt: "Hasil tabel analisis bibliometrik BiblioSheet",
          caption: "Pratinjau tabel analisis tren publikasi dan ekspor .xlsx",
        },
      ],
    },
  ],
  publications: [
    {
      id: "pub-mp-2026",
      title:
        "Bibliometric-Systematic Literature Review Implementasi Transformasi Perpustakaan Berbasis Inklusi Sosial di Indonesia Periode 2018-2025",
      venue: "Media Pustakawan",
      year: 2026,
      indexBadge: "SINTA 4",
      url: "https://ejournal.perpusnas.go.id/mp/article/view/5927",
      summary:
        "Kajian bibliometrik dan systematic literature review terhadap implementasi transformasi perpustakaan berbasis inklusi sosial di Indonesia periode 2018–2025.",
      tags: ["SLR", "Bibliometrik", "Inklusi Sosial"],
    },
    {
      id: "pub-jip-2025",
      title:
        "Analisis Bibliometrik Kajian Fenomenologi pada Skripsi Mahasiswa Ilmu Komunikasi Universitas Garut Periode 2013-2024",
      venue: "Jurnal Ilmu Perpustakaan (JIP)",
      year: 2025,
      indexBadge: "NON-SINTA",
      url: "https://ejournal3.undip.ac.id/index.php/jip/article/view/52710",
      summary:
        "Pemetaan tren riset dan klaster kata kunci dari pangkalan data 803 skripsi fakultas menggunakan Mendeley dan VOSviewer.",
      tags: ["Bibliometrik", "VOSviewer", "Mendeley"],
    },
    {
      id: "pub-icocas-2024",
      title: "ChatGPT Potential for Improving Library Services",
      venue: "ICOCAS 2024 · Atlantis Press",
      year: 2024,
      indexBadge: "PROSIDING",
      url: "https://www.atlantis-press.com/proceedings/icocas-24/126005731",
      summary:
        "Tinjauan sistematis potensi pemanfaatan generative AI untuk otomasi layanan referensi, literasi informasi, dan efisiensi operasional perpustakaan.",
      tags: ["AI", "ChatGPT", "SLR"],
    },
  ],
  experiences: [
    {
      role: "Pustakawan",
      organization: "Universitas Garut, Fakultas Komunikasi dan Informasi",
      period: "Sep 2024 – Sekarang",
      location: "Garut, Jawa Barat",
      highlights: [
        "Mengembangkan sistem repositori mandiri SUAKA (447 karya ilmiah) serta menginisiasi alur serah simpan digital skripsi & laporan magang beserta SOP perpustakaan.",
        "Memproses ulang 947 judul (2.615 eksemplar) koleksi fisik dari nol ke OPAC SLiMS 9 Bulian serta menyelamatkan 166 arsip CD dan 803 metadata skripsi.",
        "Menyusun pangkalan data 803 skripsi di Mendeley dan memetakan tren riset fakultas via VOSviewer hingga dipublikasikan di Jurnal Ilmu Perpustakaan (2025).",
        "Menerapkan otomasi pengolahan data dengan skrip Python & spreadsheet terstruktur untuk penyiapan pangkalan data dukung akreditasi program studi.",
        "Menyusun pedoman SOP perpustakaan (sirkulasi, pengolahan koleksi, panduan Turnitin) serta mengelola layanan sirkulasi harian & keanggotaan.",
        "Mengompilasi direktori jurnal SINTA serta menjalankan pengecekan plagiarisme Turnitin bagi civitas akademika.",
      ],
    },
    {
      role: "Pustakawan Magang",
      organization: "SMPN 27 Semarang",
      period: "Des 2022 – Feb 2023",
      location: "Semarang, Jawa Tengah",
      highlights: [
        "Entri data 1.000+ koleksi buku ke sistem InlisLite, klasifikasi 300+ judul DDC, dan evaluasi stock opname fisik rutin.",
      ],
    },
  ],
  education: {
    degree: "S1 Ilmu Perpustakaan dan Informasi",
    institution: "Universitas Diponegoro",
    period: "Sep 2020 – Jun 2024",
    location: "Semarang, Jawa Tengah",
    gpa: "IPK 3.46/4.00",
    thesis:
      "Potensi ChatGPT Terhadap Layanan Perpustakaan: A Systematic Literature Review",
  },
  credentials: [
    {
      id: "cred-undip",
      title: "S1 Ilmu Perpustakaan & Informasi",
      issuer: "Universitas Diponegoro",
      period: "2020–2024",
      badge: "IPK 3.46",
    },
    {
      id: "cred-dbs",
      title: "DBS Foundation Coding Camp 2026",
      issuer: "Dicoding (Daring)",
      period: "Apr – Jun 2026",
      badge: "Data Scientist",
      detail:
        "Analisis data berbasis Python, data wrangling, EDA, dan visualisasi dataset terstruktur.",
    },
    {
      id: "cred-perpusnas",
      title: "Pelatihan Teknis Pengelolaan Perpustakaan",
      issuer: "Perpustakaan Nasional RI",
      period: "Jul – Ags 2025",
      badge: "152 JPL · Memuaskan",
    },
    {
      id: "cred-bangkit",
      title: "Studi Independen Bangkit Academy",
      issuer: "Google, Tokopedia, Gojek, Traveloka",
      period: "Feb – Jun 2024",
      badge: "AI & Tech",
    },
    {
      id: "cred-toefl",
      title: "TOEFL ITP",
      issuer: "Service English Unit UNDIP",
      period: "Nov 2023 – Nov 2025",
      badge: "Skor 508",
    },
  ],
};

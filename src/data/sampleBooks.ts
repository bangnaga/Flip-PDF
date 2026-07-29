import { DocumentMeta, BookPage } from '../types';

export interface SampleBookData {
  meta: DocumentMeta;
  pages: BookPage[];
  toc: { title: string; pageNumber: number }[];
}

/**
 * Renders crisp SVG vector canvas illustrations for sample book pages
 */
function createSamplePageSVG(
  title: string,
  subtitle: string,
  contentParagraphs: string[],
  pageNumber: number,
  totalPages: number,
  themeColor: string = '#2563eb',
  accentBg: string = '#f8fafc',
  cover: boolean = false
): string {
  const width = 800;
  const height = 1130; // standard A4 aspect ratio ~ 1.414

  if (cover) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
      <defs>
        <linearGradient id="coverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${themeColor}" />
          <stop offset="100%" stop-color="#1e1b4b" />
        </linearGradient>
        <linearGradient id="goldAcc" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#fbbf24" />
          <stop offset="100%" stop-color="#f59e0b" />
        </linearGradient>
      </defs>
      <!-- Cover BG -->
      <rect width="100%" height="100%" fill="url(#coverGrad)" />
      
      <!-- Decorative Spine Shade -->
      <rect width="40" height="100%" fill="#000" opacity="0.25" />
      <rect x="38" width="4" height="100%" fill="url(#goldAcc)" opacity="0.8" />
      
      <!-- Geometric Patterns -->
      <circle cx="650" cy="200" r="280" fill="#ffffff" opacity="0.04" />
      <circle cx="150" cy="850" r="320" fill="#ffffff" opacity="0.03" />

      <!-- Title Frame -->
      <rect x="90" y="180" width="620" height="420" rx="20" fill="#ffffff" opacity="0.08" stroke="url(#goldAcc)" stroke-width="2" />
      
      <!-- Badge -->
      <rect x="120" y="220" width="180" height="36" rx="18" fill="url(#goldAcc)" />
      <text x="210" y="243" fill="#1e1b4b" font-family="system-ui, sans-serif" font-weight="bold" font-size="14" text-anchor="middle" letter-spacing="1.5">E-FLIPBOOK 3D</text>

      <!-- Main Title -->
      <text x="120" y="320" fill="#ffffff" font-family="'Georgia', serif" font-weight="bold" font-size="42">${title}</text>
      <text x="120" y="375" fill="#e0e7ff" font-family="'Segoe UI', sans-serif" font-size="22" opacity="0.9">${subtitle}</text>

      <!-- Divider line -->
      <line x1="120" y1="420" x2="650" y2="420" stroke="#fbbf24" stroke-width="3" opacity="0.8" />

      <!-- Sub-description -->
      <text x="120" y="460" fill="#cbd5e1" font-family="sans-serif" font-size="16">Modul Interaktif Digital dengan Fitur Realistic 3D Flip & Fullscreen</text>

      <!-- Bottom Info -->
      <rect x="90" y="900" width="620" height="120" rx="12" fill="#000000" opacity="0.3" />
      <text x="120" y="945" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="600">Disusun oleh: Tim Pengembang Kurikulum Digital</text>
      <text x="120" y="980" fill="#94a3b8" font-family="sans-serif" font-size="14">Format dFlip Offline Compatible • Dukungan Layar Penuh (100vh)</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // Inside Page template
  const isLeftPage = pageNumber % 2 === 0;
  const spineOffset = isLeftPage ? 'x="0" width="25"' : 'x="775" width="25"';

  let paragraphsSvg = '';
  let yPos = 240;
  contentParagraphs.forEach((p, idx) => {
    if (p.startsWith('HEADER:')) {
      const headerText = p.replace('HEADER:', '');
      paragraphsSvg += `<text x="70" y="${yPos}" fill="#1e293b" font-family="'Georgia', serif" font-size="22" font-weight="bold">${headerText}</text>
      <line x1="70" y1="${yPos + 8}" x2="730" y2="${yPos + 8}" stroke="${themeColor}" stroke-width="2" opacity="0.3" />`;
      yPos += 50;
    } else if (p.startsWith('BOX:')) {
      const boxText = p.replace('BOX:', '');
      paragraphsSvg += `<rect x="70" y="${yPos - 15}" width="660" height="90" rx="10" fill="${themeColor}10" stroke="${themeColor}40" stroke-width="1.5" />
      <text x="95" y="${yPos + 20}" fill="#1e293b" font-family="sans-serif" font-size="15" font-weight="600">💡 Catatan Kunci:</text>
      <text x="95" y="${yPos + 48}" fill="#334155" font-family="sans-serif" font-size="14">${boxText}</text>`;
      yPos += 115;
    } else {
      // Normal paragraph text split lines
      const words = p.split(' ');
      let currentLine = '';
      const lines = [];
      for (const w of words) {
        if ((currentLine + w).length > 68) {
          lines.push(currentLine);
          currentLine = w + ' ';
        } else {
          currentLine += w + ' ';
        }
      }
      if (currentLine) lines.push(currentLine);

      lines.forEach((l) => {
        paragraphsSvg += `<text x="70" y="${yPos}" fill="#334155" font-family="system-ui, sans-serif" font-size="16" line-height="1.6">${l}</text>`;
        yPos += 26;
      });
      yPos += 16;
    }
  });

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
    <defs>
      <linearGradient id="paperBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${accentBg}" />
        <stop offset="100%" stop-color="#ffffff" />
      </linearGradient>
      <linearGradient id="spineShade" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.12" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0" />
      </linearGradient>
    </defs>
    
    <!-- Page Paper Background -->
    <rect width="100%" height="100%" fill="url(#paperBg)" />
    <rect width="100%" height="100%" stroke="#e2e8f0" stroke-width="2" fill="none" />

    <!-- Spine shadow effect -->
    <rect ${spineOffset} height="100%" fill="url(#spineShade)" />

    <!-- Header Bar -->
    <rect x="70" y="45" width="660" height="2" fill="${themeColor}" opacity="0.3" />
    <text x="70" y="36" fill="#64748b" font-family="sans-serif" font-size="12" font-weight="600" letter-spacing="1">${title.toUpperCase()}</text>
    <text x="730" y="36" fill="#94a3b8" font-family="sans-serif" font-size="12" text-anchor="end">${subtitle}</text>

    <!-- Content Area -->
    ${paragraphsSvg}

    <!-- Illustration Graphic Element -->
    <rect x="70" y="880" width="660" height="150" rx="12" fill="#f1f5f9" stroke="#cbd5e1" stroke-dasharray="4 4" />
    <circle cx="150" cy="955" r="35" fill="${themeColor}" opacity="0.15" />
    <text x="150" y="962" fill="${themeColor}" font-family="sans-serif" font-size="24" text-anchor="middle">📖</text>
    <text x="210" y="945" fill="#0f172a" font-family="sans-serif" font-size="16" font-weight="bold">Diagram Visual &amp; Latihan Interaktif</text>
    <text x="210" y="972" fill="#64748b" font-family="sans-serif" font-size="14">Gunakan mode Layar Penuh (Full Screen) atau fitur Zoom untuk mengamati detail materi.</text>

    <!-- Footer Page Number -->
    <line x1="70" y1="1060" x2="730" y2="1060" stroke="#cbd5e1" stroke-width="1" />
    <text x="${isLeftPage ? '70' : '730'}" y="1085" fill="#475569" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="${isLeftPage ? 'start' : 'end'}">Halaman ${pageNumber} dari ${totalPages}</text>
    <text x="${isLeftPage ? '730' : '70'}" y="1085" fill="#94a3b8" font-family="sans-serif" font-size="12" text-anchor="${isLeftPage ? 'end' : 'start'}">3D Flipbook dFlip Reader</text>
  </svg>`;

  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export const SAMPLE_BOOKS: SampleBookData[] = [
  {
    meta: {
      id: 'materi-pembelajaran',
      title: 'Materi Pembelajaran - Modul Bahasa & Sains',
      author: 'Tim Pengembang Kurikulum',
      totalPages: 8,
      fileSize: '2.4 MB',
      fileType: 'sample',
      fileName: 'materi.pdf'
    },
    toc: [
      { title: 'Halaman Judul & Sampul', pageNumber: 1 },
      { title: 'BAB 1: Pengenalan Pembelajaran Flipbook', pageNumber: 2 },
      { title: 'BAB 2: Teknologi 3D WebGL & dFlip', pageNumber: 4 },
      { title: 'BAB 3: Panduan Mode Offline & Local Server', pageNumber: 6 },
      { title: 'Rangkuman & Referensi', pageNumber: 8 }
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'Sampul Depan',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran',
          'Modul Sains & Teknologi Digital',
          [],
          1,
          8,
          '#2563eb',
          '#f8fafc',
          true
        )
      },
      {
        pageNumber: 2,
        title: 'BAB 1: Pengenalan Pembelajaran Flipbook',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran - Sains',
          'Bab 1: Konsep Dasar',
          [
            'HEADER:BAB 1: Pengenalan Aplikasi Flipbook',
            'Flipbook interaktif merupakan media pembelajaran berbasis web statis yang menyajikan dokumen PDF dengan efek pembalikan halaman tiga dimensi (3D page curl) yang mirip dengan membaca buku fisik secara nyata.',
            'Dengan perkembangan teknologi web seperti WebGL, HTML5 Canvas, dan CSS3 3D Transforms, materi pembelajaran berbentuk teks dan visual kini dapat diakses dengan pengalaman yang kaya dan imersif.',
            'BOX:Aplikasi ini mendukung pembacaan file PDF secara offline tanpa perlu terhubung ke internet. Semua pemrosesan dokumen dilakukan langsung di dalam peramban (browser) Anda.',
            'HEADER:Manfaat Pembelajaran Digital Interaktif',
            '1. Meningkatkan keterlibatan visual siswa saat mempelajari materi panjang.',
            '2. Mendukung navigasi intuitif melalui daftar isi, miniatur halaman (thumbnails), serta penanda buku (bookmarks).',
            '3. Fleksibilitas tinggi untuk diakses di komputer desktop, laptop, maupun tablet.'
          ],
          2,
          8,
          '#2563eb'
        )
      },
      {
        pageNumber: 3,
        title: 'Fitur Utama dFlip & WebGL',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran - Sains',
          'Bab 1: Fitur Unggulan',
          [
            'HEADER:Fitur Visual & Efek 3D Realistis',
            'Mesin render 3D menggunakan pencahayaan spekular, bayangan lipatan buku (spine depth), serta efek kelengkungan kertas (paper curl physics) saat kursor mouse digeser untuk membalik halaman.',
            'HEADER:Navigasi & Kemudahan Layar Penuh',
            'Pengguna dapat mengaktifkan mode Layar Penuh (Full Screen 100vh) dengan satu klik pada bilah alat bagian bawah. Mode layar penuh memberikan ruang baca yang maksimal tanpa gangguan bilah browser.',
            'BOX:Tip: Tekan tombol F11 atau gunakan ikon Fullscreen di pojok kanan bawah untuk tampilan penuh.'
          ],
          3,
          8,
          '#2563eb'
        )
      },
      {
        pageNumber: 4,
        title: 'BAB 2: Arsitektur File & Struktur Folder',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran - Sains',
          'Bab 2: Struktur Aplikasi',
          [
            'HEADER:BAB 2: Pengelolaan Berkas Offline',
            'Untuk menjalankan flipbook secara lokal (offline), struktur direktori proyek diatur secara rapi agar mudah dipahami:',
            '1. index.html - File HTML utama tempat skrip DearFlip dipanggil.',
            '2. materi.pdf - Berkas dokumen materi utama yang dibaca oleh sistem.',
            '3. dflip/ - Folder pustaka yang berisi berkas stylesheet (CSS), huruf (fonts), dan JavaScript pendukung.',
            'BOX:Pastikan folder dflip/ berada di tingkat direktori yang sama dengan berkas index.html agar pustaka dapat memuat skrip dengan benar.'
          ],
          4,
          8,
          '#0d9488'
        )
      },
      {
        pageNumber: 5,
        title: 'Integrasi HTML & JavaScript Options',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran - Sains',
          'Bab 2: Kode Skrip',
          [
            'HEADER:Elemen Kontainer Flipbook',
            'Di dalam berkas HTML, kontainer flipbook dipanggil menggunakan kelas khusus seperti _df_book dengan atribut source yang menunjuk ke berkas PDF lokal.',
            'HEADER:Konfigurasi Parameter Opsi',
            'Pengembang dapat menyesuaikan kecepatan animasi balik halaman (ms), warna latar belakang canvas, efek suara lembaran kertas, serta rasio aspek halaman.',
            'BOX:Kode JavaScript dFlipOptions memfasilitasi pengaturan kustom seperti webgl: true dan duration: 800ms.'
          ],
          5,
          8,
          '#0d9488'
        )
      },
      {
        pageNumber: 6,
        title: 'BAB 3: Panduan Local Web Server',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran - Sains',
          'Bab 3: Solusi CORS & Offline Server',
          [
            'HEADER:Mengapa Perlu Local Web Server?',
            'Peramban web modern seperti Google Chrome, Microsoft Edge, dan Mozilla Firefox menerapkan kebijakan keamanan ketat yang melarang pembacaan berkas PDF lokal melalui protokol file:///...',
            'Agar mesin flipbook dapat memproses materi.pdf tanpa hambatan CORS (Cross-Origin Resource Sharing), kita perlu menjalankan server lokal ringan.',
            'HEADER:Pilihan Server Lokal Sederhana',
            '1. Extension VS Code Live Server - Tekan "Go Live" di pojok kanan bawah.',
            '2. Python HTTP Server - Jalankan perintah python -m http.server 8000 di Command Prompt / Terminal.'
          ],
          6,
          8,
          '#7c3aed'
        )
      },
      {
        pageNumber: 7,
        title: 'Alat Tambahan: Corat-Coret & Catan',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran - Sains',
          'Bab 3: Alat Interaktif',
          [
            'HEADER:Fitur Annotasi & Penanda Halaman',
            'Pembaca dapat menambahkan catatan tempel (sticky notes), menyorot kalimat penting dengan alat stabilo (highlighter), serta menyimpan halaman favorit ke dalam daftar bookmark.',
            'Semua data catatan dan penanda disimpan secara otomatis di memori lokal peramban (localStorage).',
            'BOX:Gunakan bilah alat samping (sidebar) di sebelah kiri untuk membuka daftar isi dan pencarian.'
          ],
          7,
          8,
          '#7c3aed'
        )
      },
      {
        pageNumber: 8,
        title: 'Rangkuman & Penutup Modul',
        dataUrl: createSamplePageSVG(
          'Materi Pembelajaran - Sains',
          'Rangkuman & Penutup',
          [
            'HEADER:Rangkuman Modul',
            'Aplikasi 3D Flipbook Reader ini memadukan kemudahan pembacaan dokumen dengan estetika buku fisik 3 dimensi.',
            'Segala berkas PDF dapat diunggah dengan mudah melalui tombol "Unggah PDF" di bilah menu atas.',
            'HEADER:Terima Kasih',
            'Selamat memanfaatkan aplikasi ini untuk pembelajaran digital yang menarik dan efektif!'
          ],
          8,
          8,
          '#2563eb'
        )
      }
    ]
  },
  {
    meta: {
      id: 'magazine-tech',
      title: 'Majalah Digital Tech & Innovation 2026',
      author: 'Redaksi Digital Visual',
      totalPages: 6,
      fileSize: '3.8 MB',
      fileType: 'sample',
      fileName: 'tech_magazine_2026.pdf'
    },
    toc: [
      { title: 'Cover & Editorial', pageNumber: 1 },
      { title: 'Trend AI & Web Development', pageNumber: 2 },
      { title: 'Desain Visual & Antarmuka Modern', pageNumber: 4 },
      { title: 'Inovasi Hardware & Perangkat', pageNumber: 6 }
    ],
    pages: [
      {
        pageNumber: 1,
        title: 'Cover Majalah',
        dataUrl: createSamplePageSVG(
          'TECH & INNOVATION',
          'Edisi Spesial: Masa Depan Web 3D & AI',
          [],
          1,
          6,
          '#db2777',
          '#fdf2f8',
          true
        )
      },
      {
        pageNumber: 2,
        title: 'Tren Web Development 2026',
        dataUrl: createSamplePageSVG(
          'TECH & INNOVATION',
          'Tren Terkini',
          [
            'HEADER:Masa Depan Antarmuka Web 3D',
            'Pengalaman membaca di era modern menuntut interaktivitas tinggi. Penggunaan WebGL dan Canvas shader memungkinkan visualisasi 3D secara seamless di browser.',
            'BOX:Teknologi flipbook digital menggantikan PDF statis dengan bentuk publikasi interaktif yang memikat.'
          ],
          2,
          6,
          '#db2777'
        )
      },
      {
        pageNumber: 3,
        title: 'Arsitektur Frontend Modern',
        dataUrl: createSamplePageSVG(
          'TECH & INNOVATION',
          'Pengembangan Software',
          [
            'HEADER:Kecepatan Render & Responsivitas',
            'Aplikasi modern dibangun dengan komponen terisolasi, state management yang efisien, serta animasi 60 FPS.',
            'Kemampuan bekerja secara offline (offline-first) menjadi standar utama aplikasi progresif.'
          ],
          3,
          6,
          '#db2777'
        )
      },
      {
        pageNumber: 4,
        title: 'Seni Typography & Layout',
        dataUrl: createSamplePageSVG(
          'TECH & INNOVATION',
          'Desain Grafis',
          [
            'HEADER:Hierarki Tipografi & Ruang Negatif',
            'Desain majalah digital yang baik mengutamakan keterbacaan (readability) dan kenyamanan mata saat membaca di layar komputer.'
          ],
          4,
          6,
          '#0284c7'
        )
      },
      {
        pageNumber: 5,
        title: 'Interaktivitas Multimedia',
        dataUrl: createSamplePageSVG(
          'TECH & INNOVATION',
          'Pengalaman Pengguna',
          [
            'HEADER:Efek Suara Swish Kertas Realistis',
            'Efek suara yang diproduksi dengan Web Audio API memberikan umpan balik pendengaran saat lembaran halaman dibalik.'
          ],
          5,
          6,
          '#0284c7'
        )
      },
      {
        pageNumber: 6,
        title: 'Halaman Belakang & Kontak',
        dataUrl: createSamplePageSVG(
          'TECH & INNOVATION',
          'Penutup',
          [
            'HEADER:Publikasikan Flipbook Anda',
            'Unggah PDF Anda sendiri untuk mencobanya secara langsung.'
          ],
          6,
          6,
          '#db2777'
        )
      }
    ]
  }
];

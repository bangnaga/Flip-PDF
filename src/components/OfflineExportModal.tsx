import React, { useState } from 'react';
import { X, Copy, Check, Download, Server, AlertCircle, FileCode } from 'lucide-react';

interface OfflineExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  pdfFileName?: string;
}

export const OfflineExportModal: React.FC<OfflineExportModalProps> = ({
  isOpen,
  onClose,
  pdfFileName = 'materi.pdf'
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sampleHtmlCode = `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Materi Pembelajaran - Flipbook 3D</title>

    <!-- Memanggil CSS DearFlip dari folder lokal (Offline) -->
    <link href="dflip/css/dflip.min.css" rel="stylesheet" type="text/css">
    <link href="dflip/css/themify-icons.min.css" rel="stylesheet" type="text/css">

    <style>
        /* Reset margin dan padding agar tidak ada ruang kosong di pinggir */
        body, html {
            margin: 0;
            padding: 0;
            height: 100%;
            background-color: #2b2b2b; /* Warna latar belakang gelap yang nyaman */
            overflow: hidden;
        }
        
        /* Kontainer untuk membuat flipbook memenuhi layar */
        .flipbook-container {
            height: 100vh;
            width: 100vw;
        }
    </style>
</head>
<body>

    <div class="flipbook-container">
        <!-- 
          Elemen utama DearFlip. 
          Atribut 'source' menunjuk ke nama file PDF Anda di folder yang sama. 
        -->
        <div id="flipbook" class="_df_book" source="${pdfFileName}"></div>
    </div>

    <!-- jQuery (Wajib untuk DearFlip) dari folder lokal -->
    <script src="dflip/js/libs/jquery.min.js"></script>
    
    <!-- Script utama DearFlip dari folder lokal -->
    <script src="dflip/js/dflip.min.js"></script>

    <script>
        // Opsi tambahan jika Anda ingin mengatur DearFlip via JavaScript
        var dFlipLocation = "dflip/"; // Menentukan lokasi aset dflip
        
        var dFlipOptions = {
            webgl: true,           // Menggunakan efek 3D realistis
            duration: 800,         // Kecepatan animasi balik halaman (ms)
            backgroundColor: "#2b2b2b"
        };
    </script>
</body>
</html>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleHtmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([sampleHtmlCode], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 overflow-y-auto select-none">
      <div className="bg-[#121212] border border-white/20 w-full max-w-3xl text-white shadow-2xl overflow-hidden my-8 font-sans">
        {/* Modal Header */}
        <div className="p-5 border-b border-white/20 flex items-center justify-between bg-[#1a1a1a]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-orange-500 text-black font-black">
              <FileCode className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-base font-black text-white uppercase tracking-tighter">PANDUAN & KODE EKSPOR OFFLINE</h2>
              <p className="text-xs font-mono text-white/50">DearFlip (dFlip) 3D Full Screen Offline Integration</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Section 1: Folder Structure */}
          <div className="space-y-2">
            <h3 className="text-xs font-black text-orange-500 uppercase tracking-wider flex items-center space-x-2">
              <span>1. STRUKTUR FOLDER PROYEK OFFLINE</span>
            </h3>
            <p className="text-xs text-white/70">
              Siapkan struktur folder proyek Anda secara lokal di komputer agar aplikasi berjalan tanpa internet:
            </p>
            <pre className="p-4 bg-black border border-white/20 font-mono text-xs text-orange-400 overflow-x-auto">
              {`📁 proyek-flipbook/
 ├── 📄 index.html        (Kode HTML utama)
 ├── 📄 ${pdfFileName}        (File PDF materi Anda)
 └── 📁 dflip/            (Folder aset DearFlip hasil unduhan)
      ├── 📁 css/
      ├── 📁 fonts/
      ├── 📁 images/
      └── 📁 js/`}
            </pre>
          </div>

          {/* Section 2: HTML Code Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-orange-500 uppercase tracking-wider">2. KODE HTML (`index.html`)</h3>
              <div className="flex space-x-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-white/10 text-xs font-black uppercase tracking-wider text-white border border-white/20 flex items-center space-x-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-orange-500 stroke-[3]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'TERSALIN!' : 'SALIN KODE'}</span>
                </button>
                <button
                  onClick={handleDownload}
                  className="px-3 py-1.5 bg-white text-black hover:bg-orange-500 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-colors shadow"
                >
                  <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>UNDUH INDEX.HTML</span>
                </button>
              </div>
            </div>
            <div className="relative">
              <pre className="p-4 bg-black border border-white/20 font-mono text-xs text-white/80 overflow-x-auto max-h-64 leading-relaxed">
                {sampleHtmlCode}
              </pre>
            </div>
          </div>

          {/* Section 3: Local Web Server Notes */}
          <div className="p-4 bg-[#1a1a1a] border border-orange-500/50 space-y-3 text-xs">
            <div className="flex items-center space-x-2 text-orange-500 font-black uppercase tracking-wider">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>3. CATATAN MENJALANKAN OFFLINE (PENCEGAHAN CORS)</span>
            </div>
            <p className="text-white/80 leading-relaxed font-sans">
              Browser modern memblokir akses file PDF lokal jika diakses langsung lewat klik ganda (URL <code className="bg-black px-1.5 py-0.5 border border-white/20 text-orange-400 font-mono">file:///...</code>) karena aturan CORS. Anda wajib menjalankannya melalui <strong>Local Web Server</strong>:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="p-3 bg-black border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 font-black text-white uppercase tracking-wider">
                  <Server className="w-3.5 h-3.5 text-orange-500" />
                  <span>SOLUSI 1: LIVE SERVER</span>
                </div>
                <p className="text-white/50 text-[11px]">
                  Buka folder proyek di VS Code, instal ekstensi <strong>Live Server</strong>, lalu klik <strong>"Go Live"</strong>.
                </p>
              </div>
              <div className="p-3 bg-black border border-white/10 space-y-1">
                <div className="flex items-center space-x-2 font-black text-white uppercase tracking-wider">
                  <Server className="w-3.5 h-3.5 text-orange-500" />
                  <span>SOLUSI 2: PYTHON HTTP</span>
                </div>
                <p className="text-white/50 text-[11px]">
                  Buka terminal di folder proyek: <code className="bg-[#1a1a1a] px-1 py-0.5 text-orange-400 font-mono">python -m http.server 8000</code>, lalu akses <code className="text-white font-mono">localhost:8000</code>.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/20 bg-[#1a1a1a] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 border border-white/20 hover:bg-white hover:text-black text-white text-xs font-black uppercase tracking-wider transition-colors"
          >
            TUTUP
          </button>
        </div>
      </div>
    </div>
  );
};

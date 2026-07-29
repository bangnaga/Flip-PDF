import React, { useState } from 'react';
import { BookPage, Bookmark, DocumentMeta, Annotation } from '../../types';
import {
  X,
  List,
  Grid,
  Bookmark as BookmarkIcon,
  FileText,
  Upload,
  Pencil,
  BookOpen,
  Plus,
  Trash2,
  FolderOpen
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  meta: DocumentMeta;
  pages: BookPage[];
  toc: { title: string; pageNumber: number }[];
  currentPage: number;
  onSelectPage: (pageNumber: number) => void;
  bookmarks: Bookmark[];
  onAddBookmark: (pageNumber: number, title: string) => void;
  onDeleteBookmark: (id: string) => void;
  annotations: Annotation[];
  onOpenSampleLibrary: () => void;
  onUploadPdf: (file: File) => void;
  onOpenExportModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  meta,
  pages,
  toc,
  currentPage,
  onSelectPage,
  bookmarks,
  onAddBookmark,
  onDeleteBookmark,
  annotations,
  onOpenSampleLibrary,
  onUploadPdf,
  onOpenExportModal
}) => {
  const [activeTab, setActiveTab] = useState<'toc' | 'thumbnails' | 'bookmarks' | 'info'>('toc');
  const [newBookmarkTitle, setNewBookmarkTitle] = useState('');

  if (!isOpen) return null;

  const handleCreateBookmark = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newBookmarkTitle.trim() || `Penanda Halaman ${currentPage}`;
    onAddBookmark(currentPage, title);
    setNewBookmarkTitle('');
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadPdf(e.target.files[0]);
    }
  };

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-80 sm:w-96 bg-[#121212] border-r border-white/20 text-white shadow-2xl flex flex-col transition-all duration-300 font-sans select-none">
      {/* Sidebar Header */}
      <div className="p-4 sm:p-5 border-b border-white/20 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-orange-500 text-black font-black">
            <BookOpen className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-sm font-black text-white uppercase tracking-tighter truncate max-w-[200px]" title={meta.title}>
              {meta.title}
            </h2>
            <p className="text-[10px] font-black tracking-widest text-white/40 uppercase">{meta.totalPages} HALAMAN • {meta.fileSize || 'PDF'}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-white/20 bg-[#1a1a1a] p-1">
        <button
          onClick={() => setActiveTab('toc')}
          className={`flex-1 py-2.5 flex items-center justify-center space-x-1.5 text-[11px] font-black uppercase tracking-wider transition-all ${
            activeTab === 'toc' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
        >
          <List className="w-4 h-4" />
          <span>DAFTAR ISI</span>
        </button>
        <button
          onClick={() => setActiveTab('thumbnails')}
          className={`flex-1 py-2.5 flex items-center justify-center space-x-1.5 text-[11px] font-black uppercase tracking-wider transition-all ${
            activeTab === 'thumbnails' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
        >
          <Grid className="w-4 h-4" />
          <span>GRID</span>
        </button>
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex-1 py-2.5 flex items-center justify-center space-x-1.5 text-[11px] font-black uppercase tracking-wider transition-all ${
            activeTab === 'bookmarks' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
        >
          <BookmarkIcon className="w-4 h-4" />
          <span>PENANDA</span>
        </button>
        <button
          onClick={() => setActiveTab('info')}
          className={`flex-1 py-2.5 flex items-center justify-center space-x-1.5 text-[11px] font-black uppercase tracking-wider transition-all ${
            activeTab === 'info' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
        >
          <FolderOpen className="w-4 h-4" />
          <span>BERKAS</span>
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {/* TOC TAB */}
        {activeTab === 'toc' && (
          <div className="space-y-2">
            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-3">
              STRUKTUR BAB & DAFTAR ISI
            </h3>
            {toc.length === 0 ? (
              <p className="text-xs text-white/50 italic">Tidak ada daftar isi otomatis ditemukan.</p>
            ) : (
              toc.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectPage(item.pageNumber);
                    onClose();
                  }}
                  className={`w-full text-left p-3 border text-xs font-black uppercase tracking-wider flex items-center justify-between transition-all ${
                    currentPage === item.pageNumber
                      ? 'bg-orange-500 text-black border-orange-500'
                      : 'bg-[#1a1a1a] border-white/10 text-white hover:bg-white/10 hover:border-white/30'
                  }`}
                >
                  <span className="truncate pr-2">{item.title}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 ${currentPage === item.pageNumber ? 'bg-black text-white' : 'bg-black/50 text-white/60'}`}>
                    HAL {item.pageNumber}
                  </span>
                </button>
              ))
            )}
          </div>
        )}

        {/* THUMBNAILS TAB */}
        {activeTab === 'thumbnails' && (
          <div className="grid grid-cols-2 gap-3">
            {pages.map((p) => (
              <button
                key={p.pageNumber}
                onClick={() => {
                  onSelectPage(p.pageNumber);
                  onClose();
                }}
                className={`group flex flex-col items-center p-2 border text-left transition-all ${
                  currentPage === p.pageNumber
                    ? 'bg-orange-500/10 border-orange-500'
                    : 'bg-[#1a1a1a] border-white/10 hover:border-white/40'
                }`}
              >
                <div className="w-full aspect-[1/1.4] bg-black overflow-hidden relative border border-white/10">
                  {p.dataUrl && (
                    <img src={p.dataUrl} alt={`Page ${p.pageNumber}`} className="w-full h-full object-cover" />
                  )}
                </div>
                <span className={`mt-2 text-[10px] font-mono font-black uppercase tracking-wider ${currentPage === p.pageNumber ? 'text-orange-500' : 'text-white/60 group-hover:text-white'}`}>
                  HAL {p.pageNumber}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* BOOKMARKS TAB */}
        {activeTab === 'bookmarks' && (
          <div className="space-y-4">
            <form onSubmit={handleCreateBookmark} className="space-y-3 bg-[#1a1a1a] p-3.5 border border-white/20">
              <label className="text-xs font-black text-white uppercase tracking-wider block">
                TAMBAH PENANDA DI HAL {currentPage}
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={newBookmarkTitle}
                  onChange={(e) => setNewBookmarkTitle(e.target.value)}
                  placeholder="Judul penanda..."
                  className="flex-1 bg-black border border-white/20 text-xs font-bold text-white px-3 py-2 focus:outline-none focus:border-orange-500"
                />
                <button
                  type="submit"
                  className="px-3 py-2 bg-orange-500 text-black text-xs font-black uppercase tracking-wider flex items-center space-x-1 hover:bg-white transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  <span>SIMPAN</span>
                </button>
              </div>
            </form>

            <div className="space-y-2">
              <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em]">
                DAFTAR PENANDA FAVORIT ({bookmarks.length})
              </h3>
              {bookmarks.length === 0 ? (
                <p className="text-xs text-white/50 italic">Belum ada penanda halaman yang disimpan.</p>
              ) : (
                bookmarks.map((bm) => (
                  <div
                    key={bm.id}
                    className="flex items-center justify-between p-3 bg-[#1a1a1a] border border-white/10"
                  >
                    <button
                      onClick={() => {
                        onSelectPage(bm.pageNumber);
                        onClose();
                      }}
                      className="flex-1 text-left"
                    >
                      <p className="text-xs font-black text-white uppercase tracking-wider hover:text-orange-500 transition-colors">{bm.title}</p>
                      <p className="text-[10px] text-white/40 font-mono font-bold mt-0.5">HALAMAN {bm.pageNumber}</p>
                    </button>
                    <button
                      onClick={() => onDeleteBookmark(bm.id)}
                      className="p-1.5 text-white/40 hover:text-orange-500 transition-colors"
                      title="Hapus Penanda"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* INFO & FILE MANAGER TAB */}
        {activeTab === 'info' && (
          <div className="space-y-5">
            <div className="bg-[#1a1a1a] p-4 border border-white/20 space-y-2">
              <h4 className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">DOKUMEN AKTIF</h4>
              <p className="text-xs font-black text-white uppercase tracking-wider">{meta.title}</p>
              <div className="text-[11px] text-white/60 space-y-1 pt-2 border-t border-white/10 font-mono font-bold">
                <p>FORMAT: {meta.fileType.toUpperCase()}</p>
                <p>TOTAL HALAMAN: {meta.totalPages}</p>
                <p>UKURAN BERKAS: {meta.fileSize || 'Local Asset'}</p>
              </div>
            </div>

            {/* Quick Upload Local PDF */}
            <div className="space-y-2">
              <label className="block w-full cursor-pointer p-4 bg-[#1a1a1a] hover:bg-white/10 border-2 border-dashed border-white/20 text-center transition-all group">
                <input type="file" accept=".pdf" onChange={handleFileInput} className="hidden" />
                <Upload className="w-6 h-6 text-orange-500 mx-auto group-hover:scale-110 transition-transform mb-2 stroke-[2.5]" />
                <span className="text-xs font-black text-white uppercase tracking-wider block">UNGGAH BERKAS PDF LOKAL</span>
                <span className="text-[10px] text-white/40 font-mono block mt-1">Pilih materi.pdf dari perangkat Anda</span>
              </label>
            </div>

            {/* Sample Library */}
            <button
              onClick={() => {
                onOpenSampleLibrary();
                onClose();
              }}
              className="w-full p-3 bg-[#1a1a1a] hover:bg-white/10 border border-white/20 text-left flex items-center space-x-3 transition-colors"
            >
              <div className="p-2 bg-orange-500 text-black font-black">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-black text-white uppercase tracking-wider">PERPUSTAKAAN CONTOH PDF</p>
                <p className="text-[10px] text-white/40 font-mono">Pilih contoh modul &amp; majalah</p>
              </div>
            </button>

            {/* Offline HTML Package Guidelines & Export */}
            <button
              onClick={() => {
                onOpenExportModal();
                onClose();
              }}
              className="w-full p-3 bg-white text-black hover:bg-orange-500 border border-white text-left flex items-center space-x-3 transition-colors"
            >
              <div className="p-2 bg-black text-white font-black">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-wider">KODE HTML &amp; DFLIP OFFLINE</p>
                <p className="text-[10px] opacity-70 font-mono">Panduan DearFlip &amp; unduh index.html</p>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

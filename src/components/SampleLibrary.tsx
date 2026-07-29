import React from 'react';
import { SAMPLE_BOOKS, SampleBookData } from '../data/sampleBooks';
import { X, BookOpen, Check } from 'lucide-react';

interface SampleLibraryProps {
  isOpen: boolean;
  onClose: () => void;
  currentBookId: string;
  onSelectBook: (book: SampleBookData) => void;
}

export const SampleLibrary: React.FC<SampleLibraryProps> = ({
  isOpen,
  onClose,
  currentBookId,
  onSelectBook
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 select-none">
      <div className="bg-[#121212] border border-white/20 w-full max-w-2xl text-white shadow-2xl overflow-hidden font-sans">
        <div className="p-5 border-b border-white/20 flex items-center justify-between bg-[#1a1a1a]">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-orange-500 text-black font-black">
              <BookOpen className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-base font-black text-white uppercase tracking-tighter">PERPUSTAKAAN BUKU & MODUL</h2>
              <p className="text-xs font-mono text-white/50">Pilih dokumen interaktif untuk dibaca dalam 3D Flipbook</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          {SAMPLE_BOOKS.map((book) => {
            const isSelected = book.meta.id === currentBookId;
            return (
              <div
                key={book.meta.id}
                onClick={() => {
                  onSelectBook(book);
                  onClose();
                }}
                className={`group p-4 border cursor-pointer transition-all flex items-center justify-between ${
                  isSelected
                    ? 'bg-orange-500/10 border-orange-500'
                    : 'bg-[#1a1a1a] hover:bg-white/10 border-white/10'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-18 bg-black border border-white/20 flex-shrink-0 shadow">
                    {book.pages[0]?.dataUrl && (
                      <img
                        src={book.pages[0].dataUrl}
                        alt="Cover"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-black uppercase tracking-wider text-white group-hover:text-orange-500 transition-colors">
                      {book.meta.title}
                    </h3>
                    <p className="text-xs text-white/60 font-bold mt-0.5">{book.meta.author}</p>
                    <div className="flex items-center space-x-3 mt-2 text-[11px] font-mono font-bold text-white/40 uppercase">
                      <span>{book.meta.totalPages} HALAMAN</span>
                      <span>•</span>
                      <span>{book.meta.fileSize}</span>
                    </div>
                  </div>
                </div>

                <div>
                  {isSelected ? (
                    <span className="px-3 py-1.5 bg-orange-500 text-black text-xs font-black uppercase tracking-wider flex items-center space-x-1">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                      <span>AKTIF</span>
                    </span>
                  ) : (
                    <span className="px-3 py-1.5 bg-white text-black group-hover:bg-orange-500 text-xs font-black uppercase tracking-wider transition-colors">
                      BUKA BUKU
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-4 border-t border-white/20 bg-[#1a1a1a] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 border border-white/20 hover:bg-white hover:text-black text-white text-xs font-black uppercase tracking-wider transition-colors"
          >
            BATAL
          </button>
        </div>
      </div>
    </div>
  );
};

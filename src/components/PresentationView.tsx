import React from 'react';
import { BookPage } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PresentationViewProps {
  pages: BookPage[];
  currentPage: number;
  onPageChange: (newPage: number) => void;
  zoomLevel?: number;
}

export const PresentationView: React.FC<PresentationViewProps> = ({
  pages,
  currentPage,
  onPageChange,
  zoomLevel = 1
}) => {
  const page = pages.find((p) => p.pageNumber === currentPage);
  const totalPages = pages.length;

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 overflow-hidden select-none">
      <div
        className="transition-transform duration-300 ease-out flex items-center justify-center max-w-full max-h-full"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        <div className="w-[360px] sm:w-[500px] md:w-[600px] h-[500px] sm:h-[700px] md:h-[840px] bg-white rounded-xl overflow-hidden shadow-2xl border border-zinc-200 relative">
          {page ? (
            <img src={page.dataUrl} alt={`Page ${currentPage}`} className="w-full h-full object-fill" />
          ) : (
            <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400">
              Halaman {currentPage}
            </div>
          )}

          <div className="absolute bottom-3 right-4 text-xs font-mono font-bold text-zinc-600 bg-white/90 px-3 py-1 rounded-md shadow">
            {currentPage} / {totalPages}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-30">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className={`pointer-events-auto p-3.5 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-white shadow-xl backdrop-blur-md border border-white/10 ${
            currentPage <= 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 active:scale-95'
          }`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className={`pointer-events-auto p-3.5 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-white shadow-xl backdrop-blur-md border border-white/10 ${
            currentPage >= totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 active:scale-95'
          }`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

import React from 'react';
import { BookPage } from '../../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CSSFlipbookProps {
  pages: BookPage[];
  currentPage: number;
  onPageChange: (newPage: number) => void;
  zoomLevel?: number;
}

export const CSSFlipbook: React.FC<CSSFlipbookProps> = ({
  pages,
  currentPage,
  onPageChange,
  zoomLevel = 1
}) => {
  const isCover = currentPage === 1;
  const leftPageNum = isCover ? 0 : (currentPage % 2 === 0 ? currentPage : currentPage - 1);
  const rightPageNum = isCover ? 1 : leftPageNum + 1;

  const leftPage = pages.find((p) => p.pageNumber === leftPageNum);
  const rightPage = pages.find((p) => p.pageNumber === rightPageNum);

  const totalPages = pages.length;

  const handleNext = () => {
    if (isCover) {
      onPageChange(2);
    } else if (rightPageNum < totalPages) {
      onPageChange(leftPageNum + 2);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      const target = currentPage <= 3 ? 1 : leftPageNum - 2;
      onPageChange(target);
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center p-4 overflow-hidden select-none">
      <div
        className="transition-transform duration-300 ease-out flex items-center justify-center max-w-full max-h-full"
        style={{ transform: `scale(${zoomLevel})` }}
      >
        <div className="flex bg-zinc-950/60 p-3 sm:p-5 rounded-2xl border border-white/10 shadow-2xl backdrop-blur-md">
          {/* Left Page */}
          {!isCover && (
            <div className="w-[300px] sm:w-[400px] md:w-[460px] h-[420px] sm:h-[560px] md:h-[640px] bg-white rounded-l-lg overflow-hidden shadow-lg border-r border-zinc-200 relative">
              {leftPage ? (
                <img src={leftPage.dataUrl} alt={`Page ${leftPageNum}`} className="w-full h-full object-fill" />
              ) : (
                <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400">
                  Kosong
                </div>
              )}
              <div className="absolute bottom-2 left-3 text-xs font-mono font-bold text-zinc-500 bg-white/80 px-2 py-0.5 rounded">
                {leftPageNum}
              </div>
            </div>
          )}

          {/* Right Page */}
          <div
            className={`w-[300px] sm:w-[400px] md:w-[460px] h-[420px] sm:h-[560px] md:h-[640px] bg-white overflow-hidden shadow-lg border-l border-zinc-200 relative ${
              isCover ? 'rounded-lg' : 'rounded-r-lg'
            }`}
          >
            {rightPage ? (
              <img src={rightPage.dataUrl} alt={`Page ${rightPageNum}`} className="w-full h-full object-fill" />
            ) : (
              <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400">
                Kosong
              </div>
            )}
            <div className="absolute bottom-2 right-3 text-xs font-mono font-bold text-zinc-500 bg-white/80 px-2 py-0.5 rounded">
              {rightPageNum}
            </div>
          </div>
        </div>
      </div>

      {/* Nav Arrow Overlays */}
      <div className="absolute inset-x-6 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-30">
        <button
          onClick={handlePrev}
          disabled={currentPage <= 1}
          className={`pointer-events-auto p-3 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm border border-white/10 ${
            currentPage <= 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105 active:scale-95'
          }`}
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNext}
          disabled={rightPageNum >= totalPages}
          className={`pointer-events-auto p-3 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-sm border border-white/10 ${
            rightPageNum >= totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:scale-105 active:scale-95'
          }`}
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

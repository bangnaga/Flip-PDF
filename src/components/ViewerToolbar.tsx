import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Play,
  Pause,
  Pencil,
  Highlighter
} from 'lucide-react';

interface ViewerToolbarProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
  zoomLevel: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onZoomReset: () => void;
  autoPlay: boolean;
  onToggleAutoPlay: () => void;
  activeAnnotationTool: 'none' | 'pen' | 'highlighter' | 'text';
  onToggleAnnotationTool: () => void;
}

export const ViewerToolbar: React.FC<ViewerToolbarProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  zoomLevel,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  autoPlay,
  onToggleAutoPlay,
  activeAnnotationTool,
  onToggleAnnotationTool
}) => {
  const [inputVal, setInputVal] = useState('');

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(inputVal, 10);
    if (!isNaN(num) && num >= 1 && num <= totalPages) {
      onPageChange(num);
    }
    setInputVal('');
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#121212] border border-white/20 p-2 sm:px-6 sm:py-3 shadow-2xl flex items-center space-x-2 sm:space-x-5 text-white max-w-[95vw] select-none">
      {/* Page Jump First / Prev */}
      <div className="flex items-center space-x-1">
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage <= 1}
          className="p-1.5 text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          title="Ke Halaman Awal (Cover)"
        >
          <ChevronsLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="p-1.5 text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          title="Halaman Sebelumnya"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Page Slider & Direct Input Indicator */}
      <div className="flex items-center space-x-3 px-2 border-x border-white/10">
        <form onSubmit={handleInputSubmit} className="flex items-center">
          <input
            type="text"
            placeholder={String(currentPage)}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-10 sm:w-12 py-1 text-center font-mono font-black text-xs bg-[#1a1a1a] text-orange-500 border border-white/20 focus:outline-none focus:border-orange-500"
          />
        </form>
        <span className="text-xs text-white/40 font-mono font-bold">/ {totalPages}</span>

        {/* Mini Range Slider */}
        <input
          type="range"
          min={1}
          max={totalPages}
          value={currentPage}
          onChange={(e) => onPageChange(parseInt(e.target.value, 10))}
          className="hidden sm:block w-20 md:w-32 h-1.5 bg-[#1a1a1a] accent-orange-500 cursor-pointer ml-2 border border-white/10"
        />
      </div>

      {/* Page Jump Next / Last */}
      <div className="flex items-center space-x-1">
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="p-1.5 text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          title="Halaman Selanjutnya"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage >= totalPages}
          className="p-1.5 text-white/50 hover:text-white disabled:opacity-20 transition-colors"
          title="Ke Halaman Terakhir"
        >
          <ChevronsRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Zoom Controls */}
      <div className="hidden sm:flex items-center space-x-1 border-l border-white/10 pl-4">
        <button
          onClick={onZoomOut}
          className="p-1.5 text-white/50 hover:text-white transition-colors"
          title="Perkecil Tampilan (Zoom Out)"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={onZoomReset}
          className="px-2 py-1 text-[11px] font-mono font-black text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          title="Reset Ukuran Zoom (100%)"
        >
          {Math.round(zoomLevel * 100)}%
        </button>
        <button
          onClick={onZoomIn}
          className="p-1.5 text-white/50 hover:text-white transition-colors"
          title="Perbesar Tampilan (Zoom In)"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
      </div>

      {/* Autoplay & Draw Tool */}
      <div className="flex items-center space-x-2 border-l border-white/10 pl-4">
        <button
          onClick={onToggleAutoPlay}
          className={`p-2 transition-all ${
            autoPlay
              ? 'bg-orange-500 text-black font-black'
              : 'text-white/50 hover:text-white border border-white/20'
          }`}
          title={autoPlay ? 'Hentikan Putar Otomatis' : 'Putar Otomatis (Slideshow)'}
        >
          {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        <button
          onClick={onToggleAnnotationTool}
          className={`p-2 transition-all ${
            activeAnnotationTool !== 'none'
              ? 'bg-orange-500 text-black font-black'
              : 'text-white/50 hover:text-white border border-white/20'
          }`}
          title="Alat Coretan & Stabilo"
        >
          <Pencil className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

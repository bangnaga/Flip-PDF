import React from 'react';
import { BookPage } from '../types';

interface ThumbnailGridViewProps {
  pages: BookPage[];
  currentPage: number;
  onSelectPage: (pageNumber: number) => void;
}

export const ThumbnailGridView: React.FC<ThumbnailGridViewProps> = ({
  pages,
  currentPage,
  onSelectPage
}) => {
  return (
    <div className="w-full h-full overflow-y-auto p-6 sm:p-10 max-w-7xl mx-auto">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Ringkasan Miniatur Halaman (Thumbnails)</h2>
          <p className="text-xs text-zinc-400 mt-1">
            Pilih halaman mana saja untuk langsung melompat ke halaman tersebut.
          </p>
        </div>
        <div className="text-xs font-mono text-zinc-400 bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-700">
          Total {pages.length} Halaman
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5 pb-20">
        {pages.map((p) => {
          const isSelected = p.pageNumber === currentPage;
          return (
            <button
              key={p.pageNumber}
              onClick={() => onSelectPage(p.pageNumber)}
              className={`group flex flex-col items-center text-left rounded-xl p-2 transition-all duration-200 border ${
                isSelected
                  ? 'bg-blue-600/20 border-blue-500 ring-2 ring-blue-500/50 shadow-lg scale-105'
                  : 'bg-zinc-900/60 hover:bg-zinc-800/80 border-zinc-800 hover:border-zinc-600 hover:scale-[1.02]'
              }`}
            >
              <div className="w-full aspect-[1/1.41] rounded-lg overflow-hidden bg-zinc-950 border border-zinc-700/60 shadow relative">
                {p.dataUrl ? (
                  <img
                    src={p.dataUrl}
                    alt={`Thumbnail ${p.pageNumber}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-500 font-mono text-xs">
                    Halaman {p.pageNumber}
                  </div>
                )}
                {isSelected && (
                  <div className="absolute inset-0 bg-blue-500/20 border-2 border-blue-500 rounded-lg pointer-events-none" />
                )}
              </div>
              <div className="mt-2.5 w-full flex items-center justify-between px-1">
                <span className={`text-xs font-semibold ${isSelected ? 'text-blue-400' : 'text-zinc-300'}`}>
                  Halaman {p.pageNumber}
                </span>
                {isSelected && (
                  <span className="text-[10px] font-bold uppercase bg-blue-500 text-white px-1.5 py-0.5 rounded">
                    Aktif
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BookPage } from '../../types';
import { audioService } from '../../services/audioService';
import { Volume2, VolumeX, Maximize2, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

interface WebGLFlipbookProps {
  pages: BookPage[];
  currentPage: number; // 1-indexed (1 is cover or right page)
  onPageChange: (newPage: number) => void;
  shadowIntensity?: number;
  hardCover?: boolean;
  soundEnabled?: boolean;
  zoomLevel?: number;
}

export const WebGLFlipbook: React.FC<WebGLFlipbookProps> = ({
  pages,
  currentPage,
  onPageChange,
  shadowIntensity = 0.5,
  hardCover = true,
  soundEnabled = true,
  zoomLevel = 1
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipProgress, setFlipProgress] = useState(0);

  // Determine current left and right page numbers
  // In a double-page book spread:
  // Page 1 is Cover (Right side)
  // Page 2 & 3: Left = 2, Right = 3
  // Page 4 & 5: Left = 4, Right = 5, etc.
  const isCover = currentPage === 1;
  const leftPageNum = isCover ? 0 : (currentPage % 2 === 0 ? currentPage : currentPage - 1);
  const rightPageNum = isCover ? 1 : leftPageNum + 1;

  const leftPage = pages.find((p) => p.pageNumber === leftPageNum);
  const rightPage = pages.find((p) => p.pageNumber === rightPageNum);

  const totalPages = pages.length;

  const handleNext = () => {
    if (isFlipping) return;
    if (isCover) {
      triggerFlip(2);
    } else if (rightPageNum < totalPages) {
      triggerFlip(leftPageNum + 2);
    }
  };

  const handlePrev = () => {
    if (isFlipping) return;
    if (currentPage > 1) {
      const target = currentPage <= 3 ? 1 : leftPageNum - 2;
      triggerFlip(target);
    }
  };

  const triggerFlip = (targetPage: number) => {
    setIsFlipping(true);
    if (soundEnabled) {
      audioService.playPageFlipSound();
    }

    let p = 0;
    const interval = setInterval(() => {
      p += 0.08;
      if (p >= 1) {
        p = 1;
        clearInterval(interval);
        onPageChange(targetPage);
        setIsFlipping(false);
        setFlipProgress(0);
      } else {
        setFlipProgress(p);
      }
    }, 16);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, isFlipping, totalPages]);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center select-none overflow-hidden p-4 sm:p-8">
      {/* 3D Book Container Canvas Frame */}
      <div
        className="relative transition-transform duration-300 ease-out flex items-center justify-center max-w-full max-h-full"
        style={{
          transform: `scale(${zoomLevel})`,
          perspective: '2000px'
        }}
      >
        {/* Book Spine Shadow / 3D Outer Box */}
        <div className="relative flex items-center justify-center rounded-r-md shadow-2xl transition-all duration-300">
          
          {/* SPREAD CONTAINER */}
          <div className="relative flex items-center justify-center bg-zinc-900/40 p-2 sm:p-4 rounded-xl backdrop-blur-sm border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]">
            
            {/* LEFT PAGE CANVAS / IMAGE */}
            <div
              className={`relative bg-white overflow-hidden shadow-lg transition-all duration-300 ${
                isCover ? 'w-0 opacity-0 border-none' : 'w-[320px] sm:w-[420px] md:w-[480px] h-[450px] sm:h-[580px] md:h-[660px] rounded-l-md border-r border-zinc-300'
              }`}
              style={{
                transformOrigin: 'right center'
              }}
            >
              {leftPage ? (
                <img
                  src={leftPage.dataUrl}
                  alt={`Halaman ${leftPageNum}`}
                  className="w-full h-full object-fill pointer-events-none"
                />
              ) : (
                <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400 font-sans text-sm">
                  {leftPageNum > 0 ? `Halaman ${leftPageNum}` : ''}
                </div>
              )}

              {/* Left Page Spine Inner Shadow */}
              <div
                className="absolute top-0 right-0 bottom-0 w-8 pointer-events-none"
                style={{
                  background: `linear-gradient(to left, rgba(0,0,0,${shadowIntensity * 0.4}), transparent)`
                }}
              />
              
              {/* Page Number Label */}
              {!isCover && leftPageNum > 0 && (
                <div className="absolute bottom-3 left-4 text-xs font-mono font-medium text-zinc-500 bg-white/80 px-2 py-0.5 rounded shadow-sm">
                  {leftPageNum}
                </div>
              )}
            </div>

            {/* BOOK CENTER SPINE 3D FOLD */}
            {!isCover && (
              <div
                className="w-3 sm:w-4 h-[450px] sm:h-[580px] md:h-[660px] z-20 flex-shrink-0"
                style={{
                  background: 'linear-gradient(90deg, rgba(30,30,30,0.6) 0%, rgba(200,200,200,0.8) 50%, rgba(30,30,30,0.6) 100%)',
                  boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)'
                }}
              />
            )}

            {/* RIGHT PAGE CANVAS / IMAGE */}
            <div
              className={`relative bg-white overflow-hidden shadow-lg transition-all duration-300 w-[320px] sm:w-[420px] md:w-[480px] h-[450px] sm:h-[580px] md:h-[660px] ${
                isCover ? 'rounded-md' : 'rounded-r-md border-l border-zinc-300'
              }`}
            >
              {rightPage ? (
                <img
                  src={rightPage.dataUrl}
                  alt={`Halaman ${rightPageNum}`}
                  className="w-full h-full object-fill pointer-events-none"
                />
              ) : (
                <div className="w-full h-full bg-zinc-100 flex items-center justify-center text-zinc-400 font-sans text-sm">
                  Halaman ${rightPageNum}
                </div>
              )}

              {/* Right Page Spine Inner Shadow */}
              {!isCover && (
                <div
                  className="absolute top-0 left-0 bottom-0 w-8 pointer-events-none"
                  style={{
                    background: `linear-gradient(to right, rgba(0,0,0,${shadowIntensity * 0.4}), transparent)`
                  }}
                />
              )}

              {/* Right Page Corner Curl Hotspot (Clickable area to turn page) */}
              {rightPageNum < totalPages && (
                <button
                  onClick={handleNext}
                  className="absolute bottom-0 right-0 w-24 h-24 group cursor-pointer overflow-hidden rounded-br-md z-30"
                  title="Klik untuk balik halaman selanjutnya"
                >
                  <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-zinc-800/30 via-zinc-400/20 to-transparent group-hover:w-20 group-hover:h-20 transition-all duration-200 transform rotate-45 translate-x-8 translate-y-8 group-hover:translate-x-6 group-hover:translate-y-6 shadow-md border-t border-l border-white/50" />
                  <span className="absolute bottom-2 right-2 text-xs font-semibold text-zinc-700 opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </button>
              )}

              {/* Page Number Label */}
              {rightPageNum <= totalPages && (
                <div className="absolute bottom-3 right-4 text-xs font-mono font-medium text-zinc-500 bg-white/80 px-2 py-0.5 rounded shadow-sm">
                  {rightPageNum}
                </div>
              )}
            </div>

            {/* DYNAMIC 3D ANIMATED PAGE CURL OVERLAY */}
            {isFlipping && (
              <div
                className="absolute z-40 top-4 bottom-4 w-[320px] sm:w-[420px] md:w-[480px] pointer-events-none"
                style={{
                  left: '50%',
                  transformOrigin: 'left center',
                  transform: `rotateY(${-180 * flipProgress}deg)`,
                  transformStyle: 'preserve-3d',
                  transition: 'transform 16ms linear'
                }}
              >
                {/* Front of Turning Page */}
                <div
                  className="absolute inset-0 bg-white shadow-2xl rounded-r-md overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden'
                  }}
                >
                  {rightPage && (
                    <img
                      src={rightPage.dataUrl}
                      alt="Turning Page"
                      className="w-full h-full object-fill opacity-95"
                    />
                  )}
                  {/* Specular Highlight Arc */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `linear-gradient(${90 + 45 * flipProgress}deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(0,0,0,0.3) 100%)`
                    }}
                  />
                </div>

                {/* Back of Turning Page */}
                <div
                  className="absolute inset-0 bg-zinc-50 shadow-2xl rounded-l-md overflow-hidden"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)'
                  }}
                >
                  {leftPage && (
                    <img
                      src={leftPage.dataUrl}
                      alt="Back Page"
                      className="w-full h-full object-fill opacity-95 scale-x-[-1]"
                    />
                  )}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(to right, rgba(0,0,0,0.2) 0%, transparent 100%)'
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Navigation Floating Corner Arrows */}
      <div className="absolute inset-x-4 top-1/2 -translate-y-1/2 flex justify-between pointer-events-none z-30">
        <button
          onClick={handlePrev}
          disabled={currentPage <= 1 || isFlipping}
          className={`pointer-events-auto p-3 sm:p-4 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-white shadow-xl backdrop-blur-md transition-all duration-200 border border-white/10 ${
            currentPage <= 1 ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 active:scale-95'
          }`}
          title="Halaman Sebelumnya (Panah Kiri)"
        >
          <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>

        <button
          onClick={handleNext}
          disabled={rightPageNum >= totalPages || isFlipping}
          className={`pointer-events-auto p-3 sm:p-4 rounded-full bg-zinc-900/80 hover:bg-zinc-800 text-white shadow-xl backdrop-blur-md transition-all duration-200 border border-white/10 ${
            rightPageNum >= totalPages ? 'opacity-30 cursor-not-allowed' : 'hover:scale-110 active:scale-95'
          }`}
          title="Halaman Selanjutnya (Panah Kanan)"
        >
          <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
        </button>
      </div>
    </div>
  );
};

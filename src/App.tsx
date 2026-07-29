import React, { useState, useEffect, useRef } from 'react';
import { SAMPLE_BOOKS, SampleBookData } from './data/sampleBooks';
import {
  DisplayMode,
  BackgroundTheme,
  BookPage,
  Bookmark,
  Annotation,
  DocumentMeta
} from './types';
import { parsePdfFile } from './services/pdfService';
import { audioService } from './services/audioService';

import { WebGLFlipbook } from './components/3DFlipbook/WebGLFlipbook';
import { CSSFlipbook } from './components/2DFlipbook/CSSFlipbook';
import { PresentationView } from './components/PresentationView';
import { ThumbnailGridView } from './components/ThumbnailGridView';
import { ViewerHeader } from './components/ViewerHeader';
import { ViewerToolbar } from './components/ViewerToolbar';
import { Sidebar } from './components/Sidebar/Sidebar';
import { AnnotationCanvas } from './components/AnnotationCanvas';
import { SampleLibrary } from './components/SampleLibrary';
import { OfflineExportModal } from './components/OfflineExportModal';
import { Loader2, Upload } from 'lucide-react';

export default function App() {
  // Current active book data
  const [currentBook, setCurrentBook] = useState<SampleBookData>(SAMPLE_BOOKS[0]);
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Settings & Display state
  const [displayMode, setDisplayMode] = useState<DisplayMode>('3d');
  const [theme, setTheme] = useState<BackgroundTheme>('dark');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(1.0);
  const [autoPlay, setAutoPlay] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Sidebar & Modals
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSampleLibraryOpen, setIsSampleLibraryOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);

  // Drawing & Annotations
  const [activeAnnotationTool, setActiveAnnotationTool] = useState<'none' | 'pen' | 'highlighter' | 'text'>('none');
  const [annotations, setAnnotations] = useState<Annotation[]>(() => {
    try {
      const saved = localStorage.getItem('flipbook_annotations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Bookmarks
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(() => {
    try {
      const saved = localStorage.getItem('flipbook_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // PDF Loading state
  const [isPdfLoading, setIsPdfLoading] = useState<boolean>(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number }>({ current: 0, total: 0 });

  const containerRef = useRef<HTMLDivElement>(null);

  // Save bookmarks and annotations to local storage
  useEffect(() => {
    try {
      localStorage.setItem('flipbook_bookmarks', JSON.stringify(bookmarks));
    } catch {}
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem('flipbook_annotations', JSON.stringify(annotations));
    } catch {}
  }, [annotations]);

  // Autoplay timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (autoPlay) {
      timer = setInterval(() => {
        setCurrentPage((prev) => {
          if (prev >= currentBook.pages.length) {
            setAutoPlay(false);
            return 1;
          }
          audioService.playPageFlipSound();
          return prev + 1;
        });
      }, 3500);
    }
    return () => clearInterval(timer);
  }, [autoPlay, currentBook.pages.length]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Upload Local PDF handler
  const handleUploadPdf = async (file: File) => {
    try {
      setIsPdfLoading(true);
      setPdfProgress({ current: 0, total: 0 });

      const parsed = await parsePdfFile(file, (curr, tot) => {
        setPdfProgress({ current: curr, total: tot });
      });

      setCurrentBook({
        meta: parsed.meta,
        pages: parsed.pages,
        toc: parsed.toc
      });
      setCurrentPage(1);
      setIsPdfLoading(false);
    } catch (err) {
      console.error('Failed to parse PDF:', err);
      setIsPdfLoading(false);
      alert('Gagal membaca PDF. Pastikan file PDF valid dan tidak diproteksi kata sandi.');
    }
  };

  const handleAddBookmark = (pageNumber: number, title: string) => {
    const newBm: Bookmark = {
      id: `bm-${Date.now()}`,
      pageNumber,
      title,
      createdAt: Date.now()
    };
    setBookmarks((prev) => [...prev, newBm]);
    audioService.playBookmarkSound();
  };

  const handleDeleteBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== id));
  };

  const handleAddAnnotation = (ann: Annotation) => {
    setAnnotations((prev) => [...prev, ann]);
  };

  const handleClearAnnotations = (pageNumber: number) => {
    setAnnotations((prev) => prev.filter((a) => a.pageNumber !== pageNumber));
  };

  // Theme Background Color Styles
  const themeBgClass = {
    dark: 'bg-[#2b2b2b]', // Dark charcoal as specified in prompt!
    wood: 'bg-[#18181b]',
    slate: 'bg-[#0f172a]',
    light: 'bg-[#f1f5f9]',
    navy: 'bg-[#090d16]'
  }[theme];

  return (
    <div
      ref={containerRef}
      className={`w-vw h-vh w-screen h-screen flex flex-col overflow-hidden select-none transition-colors duration-500 ${themeBgClass}`}
    >
      {/* Top Header */}
      <ViewerHeader
        meta={currentBook.meta}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        displayMode={displayMode}
        onChangeDisplayMode={setDisplayMode}
        theme={theme}
        onChangeTheme={setTheme}
        soundEnabled={soundEnabled}
        onToggleSound={() => {
          setSoundEnabled(!soundEnabled);
          audioService.setEnabled(!soundEnabled);
        }}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        onUploadPdfClick={() => {
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = '.pdf';
          input.onchange = (e: any) => {
            if (e.target.files && e.target.files[0]) {
              handleUploadPdf(e.target.files[0]);
            }
          };
          input.click();
        }}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onOpenSampleLibrary={() => setIsSampleLibraryOpen(true)}
      />

      {/* Main Flipbook Viewer Canvas Area */}
      <main className="flex-1 relative w-full h-full overflow-hidden flex items-center justify-center">
        {/* PDF Rendering Loading Overlay */}
        {isPdfLoading && (
          <div className="absolute inset-0 z-50 bg-black/90 flex flex-col items-center justify-center text-white space-y-4 font-sans select-none">
            <Loader2 className="w-12 h-12 text-orange-500 animate-spin stroke-[3]" />
            <div className="text-center">
              <h3 className="text-base font-black uppercase tracking-wider">MEMPERSIAPKAN FLIPBOOK 3D...</h3>
              <p className="text-xs font-mono text-white/50 mt-1">
                MERENDER HALAMAN {pdfProgress.current} DARI {pdfProgress.total}...
              </p>
            </div>
            <div className="w-64 h-2 bg-[#1a1a1a] border border-white/20">
              <div
                className="h-full bg-orange-500 transition-all duration-200"
                style={{
                  width: `${pdfProgress.total > 0 ? (pdfProgress.current / pdfProgress.total) * 100 : 0}%`
                }}
              />
            </div>
          </div>
        )}

        {/* 3D WebGL Flipbook Renderer */}
        {displayMode === '3d' && (
          <WebGLFlipbook
            pages={currentBook.pages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            soundEnabled={soundEnabled}
            zoomLevel={zoomLevel}
          />
        )}

        {/* 2D CSS Magazine Spread */}
        {displayMode === '2d' && (
          <CSSFlipbook
            pages={currentBook.pages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            zoomLevel={zoomLevel}
          />
        )}

        {/* Single Page Presentation */}
        {displayMode === 'presentation' && (
          <PresentationView
            pages={currentBook.pages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            zoomLevel={zoomLevel}
          />
        )}

        {/* Thumbnails Grid View */}
        {displayMode === 'thumbnails' && (
          <ThumbnailGridView
            pages={currentBook.pages}
            currentPage={currentPage}
            onSelectPage={(num) => {
              setCurrentPage(num);
              setDisplayMode('3d');
            }}
          />
        )}

        {/* Annotation & Drawing Layer Overlay */}
        <AnnotationCanvas
          pageNumber={currentPage}
          annotations={annotations}
          onAddAnnotation={handleAddAnnotation}
          onClearAnnotations={handleClearAnnotations}
          activeTool={activeAnnotationTool}
          setActiveTool={setActiveAnnotationTool}
        />
      </main>

      {/* Floating Bottom Toolbar */}
      {displayMode !== 'thumbnails' && (
        <ViewerToolbar
          currentPage={currentPage}
          totalPages={currentBook.pages.length}
          onPageChange={setCurrentPage}
          zoomLevel={zoomLevel}
          onZoomIn={() => setZoomLevel((z) => Math.min(2.5, z + 0.15))}
          onZoomOut={() => setZoomLevel((z) => Math.max(0.6, z - 0.15))}
          onZoomReset={() => setZoomLevel(1.0)}
          autoPlay={autoPlay}
          onToggleAutoPlay={() => setAutoPlay(!autoPlay)}
          activeAnnotationTool={activeAnnotationTool}
          onToggleAnnotationTool={() =>
            setActiveAnnotationTool(activeAnnotationTool === 'none' ? 'pen' : 'none')
          }
        />
      )}

      {/* Left Drawer Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        meta={currentBook.meta}
        pages={currentBook.pages}
        toc={currentBook.toc}
        currentPage={currentPage}
        onSelectPage={setCurrentPage}
        bookmarks={bookmarks}
        onAddBookmark={handleAddBookmark}
        onDeleteBookmark={handleDeleteBookmark}
        annotations={annotations}
        onOpenSampleLibrary={() => setIsSampleLibraryOpen(true)}
        onUploadPdf={handleUploadPdf}
        onOpenExportModal={() => setIsExportModalOpen(true)}
      />

      {/* Sample Book Library Modal */}
      <SampleLibrary
        isOpen={isSampleLibraryOpen}
        onClose={() => setIsSampleLibraryOpen(false)}
        currentBookId={currentBook.meta.id}
        onSelectBook={(book) => {
          setCurrentBook(book);
          setCurrentPage(1);
        }}
      />

      {/* Offline HTML Package & DearFlip Export Modal */}
      <OfflineExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        pdfFileName={currentBook.meta.fileName}
      />
    </div>
  );
}

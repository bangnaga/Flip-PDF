import React from 'react';
import {
  Menu,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Upload,
  BookOpen,
  Layers,
  Palette,
  FileCode,
  Box,
  Monitor,
  Grid
} from 'lucide-react';
import { DisplayMode, BackgroundTheme, DocumentMeta } from '../types';

interface ViewerHeaderProps {
  meta: DocumentMeta;
  onToggleSidebar: () => void;
  displayMode: DisplayMode;
  onChangeDisplayMode: (mode: DisplayMode) => void;
  theme: BackgroundTheme;
  onChangeTheme: (theme: BackgroundTheme) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onUploadPdfClick: () => void;
  onOpenExportModal: () => void;
  onOpenSampleLibrary: () => void;
}

export const ViewerHeader: React.FC<ViewerHeaderProps> = ({
  meta,
  onToggleSidebar,
  displayMode,
  onChangeDisplayMode,
  theme,
  onChangeTheme,
  soundEnabled,
  onToggleSound,
  isFullscreen,
  onToggleFullscreen,
  onUploadPdfClick,
  onOpenExportModal,
  onOpenSampleLibrary
}) => {
  return (
    <header className="h-16 px-4 sm:px-8 bg-[#121212] border-b border-white/10 text-white flex items-center justify-between z-40 relative shadow-2xl select-none">
      {/* Left: Sidebar Toggle & Book Title */}
      <div className="flex items-center space-x-4 sm:space-x-6">
        <button
          onClick={onToggleSidebar}
          className="p-2 sm:px-3 sm:py-1.5 bg-transparent hover:bg-white/10 text-white border border-white/20 transition-all flex items-center space-x-2 font-black text-xs uppercase tracking-wider"
          title="Buka Menu Samping"
        >
          <Menu className="w-4 h-4 text-orange-500" />
          <span className="hidden md:inline">MENU</span>
        </button>

        <div className="h-6 w-px bg-white/10 hidden sm:block" />

        <div className="flex items-center space-x-3 cursor-pointer group" onClick={onOpenSampleLibrary}>
          <div className="w-8 h-8 bg-orange-500 flex items-center justify-center text-black font-black shadow-md">
            <BookOpen className="w-4 h-4" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-sm font-black tracking-tighter uppercase text-white group-hover:text-orange-500 transition-colors truncate max-w-[180px] md:max-w-[280px]" title={meta.title}>
              {meta.title}
            </h1>
            <p className="text-[10px] font-black tracking-[0.2em] text-white/40 uppercase">DEARFLIP 3D PRO</p>
          </div>
        </div>
      </div>

      {/* Center: Display Mode Switcher Pills */}
      <div className="hidden lg:flex items-center bg-[#1a1a1a] p-1 border border-white/10">
        <button
          onClick={() => onChangeDisplayMode('3d')}
          className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all ${
            displayMode === '3d' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
          title="Mode Buku 3D Realistis"
        >
          <Box className="w-3.5 h-3.5" />
          <span>Buku 3D</span>
        </button>
        <button
          onClick={() => onChangeDisplayMode('2d')}
          className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all ${
            displayMode === '2d' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
          title="Mode Spread 2D Majalah"
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Spread 2D</span>
        </button>
        <button
          onClick={() => onChangeDisplayMode('presentation')}
          className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all ${
            displayMode === 'presentation' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
          title="Mode Presentasi Tunggal"
        >
          <Monitor className="w-3.5 h-3.5" />
          <span>Tunggal</span>
        </button>
        <button
          onClick={() => onChangeDisplayMode('thumbnails')}
          className={`px-3 py-1.5 text-xs font-black uppercase tracking-wider flex items-center space-x-1.5 transition-all ${
            displayMode === 'thumbnails' ? 'bg-orange-500 text-black shadow-lg' : 'text-white/60 hover:text-white'
          }`}
          title="Ringkasan Miniatur Halaman"
        >
          <Grid className="w-3.5 h-3.5" />
          <span>Grid</span>
        </button>
      </div>

      {/* Right: Actions (Theme, Sound, Export, Fullscreen, Upload) */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* Background Theme Selector Dropdown */}
        <div className="relative group">
          <button
            className="p-2 border border-white/20 hover:bg-white/10 text-white transition-colors"
            title="Ubah Tema Latar Belakang"
          >
            <Palette className="w-4 h-4 text-orange-500" />
          </button>
          <div className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-white/20 shadow-2xl p-2 hidden group-hover:block z-50">
            <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] px-2.5 py-1 block">Warna Latar</span>
            {(['dark', 'wood', 'slate', 'light', 'navy'] as BackgroundTheme[]).map((t) => (
              <button
                key={t}
                onClick={() => onChangeTheme(t)}
                className={`w-full text-left px-3 py-1.5 text-xs font-black uppercase tracking-wider flex items-center justify-between transition-colors ${
                  theme === t ? 'bg-orange-500 text-black' : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{t === 'dark' ? 'Charcoal (#121212)' : t}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Audio Sound Toggle */}
        <button
          onClick={onToggleSound}
          className={`p-2 border transition-colors ${
            soundEnabled
              ? 'border-orange-500/50 bg-orange-500/10 text-orange-400'
              : 'border-white/20 text-white/40 hover:text-white'
          }`}
          title={soundEnabled ? 'Efek Suara Lembaran Kertas Aktif' : 'Efek Suara Diheningkan'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Offline Code Guidelines / Export */}
        <button
          onClick={onOpenExportModal}
          className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 border border-white/20 hover:bg-white/10 text-white text-xs font-black uppercase tracking-wider transition-colors"
          title="Lihat Kode HTML & Panduan DearFlip Offline"
        >
          <FileCode className="w-3.5 h-3.5 text-orange-500" />
          <span>KODE OFFLINE</span>
        </button>

        {/* Fullscreen Button */}
        <button
          onClick={onToggleFullscreen}
          className="p-2 border border-white/20 hover:bg-white hover:text-black text-white transition-all"
          title={isFullscreen ? 'Keluar Layar Penuh' : 'Mode Layar Penuh (Full Screen 100vh)'}
        >
          {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>

        {/* Upload Local PDF */}
        <button
          onClick={onUploadPdfClick}
          className="px-4 py-2 bg-white text-black hover:bg-orange-500 hover:text-black transition-all flex items-center space-x-2 text-xs font-black uppercase tracking-tighter shadow-lg"
          title="Unggah Berkas PDF"
        >
          <Upload className="w-4 h-4 stroke-[3]" />
          <span className="hidden sm:inline">UNGGAH PDF</span>
        </button>
      </div>
    </header>
  );
};

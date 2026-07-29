export type DisplayMode = '3d' | '2d' | 'presentation' | 'thumbnails';

export type BackgroundTheme = 'dark' | 'wood' | 'slate' | 'light' | 'navy';

export interface BookPage {
  pageNumber: number;
  dataUrl?: string;
  title?: string;
  aspectRatio?: number;
  width?: number;
  height?: number;
}

export interface Bookmark {
  id: string;
  pageNumber: number;
  title: string;
  note?: string;
  createdAt: number;
}

export interface Annotation {
  id: string;
  pageNumber: number;
  type: 'pen' | 'highlighter' | 'text';
  color: string;
  strokeWidth: number;
  points?: { x: number; y: number }[];
  text?: string;
  textPosition?: { x: number; y: number };
}

export interface FlipbookConfig {
  soundEnabled: boolean;
  soundVolume: number;
  autoPlay: boolean;
  autoPlayInterval: number; // in seconds
  hardCover: boolean;
  shadowIntensity: number;
  pageTurnSpeed: number; // in ms
  zoomLevel: number;
  showSinglePage: boolean;
  theme: BackgroundTheme;
  displayMode: DisplayMode;
}

export interface DocumentMeta {
  id: string;
  title: string;
  author?: string;
  totalPages: number;
  fileSize?: string;
  fileType: 'pdf' | 'sample' | 'images';
  fileName: string;
  coverUrl?: string;
}

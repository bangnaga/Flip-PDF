import * as pdfjsLib from 'pdfjs-dist';
import { BookPage, DocumentMeta } from '../types';

// Set up pdfjs worker using CDN fallback or inline worker
if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;
}

export async function parsePdfFile(
  file: File,
  onProgress?: (renderedPages: number, totalPages: number) => void
): Promise<{ meta: DocumentMeta; pages: BookPage[]; toc: { title: string; pageNumber: number }[] }> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDoc = await loadingTask.promise;

  const totalPages = pdfDoc.numPages;
  const pages: BookPage[] = [];
  const toc: { title: string; pageNumber: number }[] = [];

  // Try extracting PDF outline if available
  try {
    const outline = await pdfDoc.getOutline();
    if (outline && outline.length > 0) {
      for (const item of outline) {
        if (item.title) {
          // Dest target page estimation
          toc.push({
            title: item.title,
            pageNumber: 1 // fallback to page 1 if dest lookup is complex
          });
        }
      }
    }
  } catch {
    // outline extraction optional
  }

  // Render each page to an image Data URL
  for (let i = 1; i <= totalPages; i++) {
    const page = await pdfDoc.getPage(i);
    const viewport = page.getViewport({ scale: 1.5 }); // High-DPI scale 1.5x

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = viewport.width;
    canvas.height = viewport.height;

    if (context) {
      await page.render({
        canvasContext: context,
        viewport: viewport,
        canvas: canvas
      }).promise;

      const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
      pages.push({
        pageNumber: i,
        dataUrl,
        title: `Halaman ${i}`,
        aspectRatio: viewport.width / viewport.height,
        width: viewport.width,
        height: viewport.height
      });
    }

    if (onProgress) {
      onProgress(i, totalPages);
    }
  }

  // Default TOC if outline was empty
  if (toc.length === 0) {
    toc.push({ title: 'Sampul Depan', pageNumber: 1 });
    if (totalPages > 1) {
      for (let p = 2; p <= Math.min(10, totalPages); p += 2) {
        toc.push({ title: `Bagian Halaman ${p}`, pageNumber: p });
      }
    }
  }

  const meta: DocumentMeta = {
    id: `pdf-${Date.now()}`,
    title: file.name.replace(/\.[^/.]+$/, ''),
    totalPages,
    fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
    fileType: 'pdf',
    fileName: file.name
  };

  return { meta, pages, toc };
}

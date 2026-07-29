import React, { useRef, useState, useEffect } from 'react';
import { Annotation } from '../types';
import { Pencil, Highlighter, Trash2, StickyNote, Undo } from 'lucide-react';

interface AnnotationCanvasProps {
  pageNumber: number;
  annotations: Annotation[];
  onAddAnnotation: (ann: Annotation) => void;
  onClearAnnotations: (pageNumber: number) => void;
  activeTool: 'none' | 'pen' | 'highlighter' | 'text';
  setActiveTool: (tool: 'none' | 'pen' | 'highlighter' | 'text') => void;
}

export const AnnotationCanvas: React.FC<AnnotationCanvasProps> = ({
  pageNumber,
  annotations,
  onAddAnnotation,
  onClearAnnotations,
  activeTool,
  setActiveTool
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#2563eb');
  const [currentPoints, setCurrentPoints] = useState<{ x: number; y: number }[]>([]);
  const [stickyText, setStickyText] = useState('');
  const [stickyPos, setStickyPos] = useState<{ x: number; y: number } | null>(null);

  const pageAnnotations = annotations.filter((a) => a.pageNumber === pageNumber);

  // Redraw canvas whenever page or annotations change
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pageAnnotations.forEach((ann) => {
      if (ann.points && ann.points.length > 0) {
        ctx.beginPath();
        ctx.strokeStyle = ann.color;
        ctx.lineWidth = ann.strokeWidth;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (ann.type === 'highlighter') {
          ctx.globalAlpha = 0.4;
        } else {
          ctx.globalAlpha = 1.0;
        }

        ctx.moveTo(ann.points[0].x, ann.points[0].y);
        for (let i = 1; i < ann.points.length; i++) {
          ctx.lineTo(ann.points[i].x, ann.points[i].y);
        }
        ctx.stroke();
        ctx.globalAlpha = 1.0;
      }
    });
  }, [pageAnnotations, pageNumber]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (activeTool === 'none') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (activeTool === 'text') {
      setStickyPos({ x, y });
      return;
    }

    setIsDrawing(true);
    setCurrentPoints([{ x, y }]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || activeTool === 'none') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCurrentPoints((prev) => [...prev, { x, y }]);

    const ctx = canvas.getContext('2d');
    if (ctx && currentPoints.length > 0) {
      ctx.beginPath();
      ctx.strokeStyle = activeTool === 'highlighter' ? '#fde047' : color;
      ctx.lineWidth = activeTool === 'highlighter' ? 18 : 3;
      ctx.lineCap = 'round';
      ctx.globalAlpha = activeTool === 'highlighter' ? 0.4 : 1.0;

      const lastPoint = currentPoints[currentPoints.length - 1];
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.globalAlpha = 1.0;
    }
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    if (currentPoints.length > 1) {
      onAddAnnotation({
        id: `ann-${Date.now()}`,
        pageNumber,
        type: activeTool === 'highlighter' ? 'highlighter' : 'pen',
        color: activeTool === 'highlighter' ? '#fde047' : color,
        strokeWidth: activeTool === 'highlighter' ? 18 : 3,
        points: currentPoints
      });
    }
    setCurrentPoints([]);
  };

  const saveStickyNote = () => {
    if (stickyText && stickyPos) {
      onAddAnnotation({
        id: `ann-${Date.now()}`,
        pageNumber,
        type: 'text',
        color: '#fef08a',
        strokeWidth: 1,
        text: stickyText,
        textPosition: stickyPos
      });
    }
    setStickyText('');
    setStickyPos(null);
    setActiveTool('none');
  };

  if (activeTool === 'none' && pageAnnotations.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      {/* Floating Draw Toolbar when tool is selected */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-zinc-900/90 backdrop-blur-md px-4 py-2 rounded-xl border border-zinc-700 shadow-2xl flex items-center space-x-3 pointer-events-auto">
        <button
          onClick={() => setActiveTool('pen')}
          className={`p-2 rounded-lg transition-colors ${
            activeTool === 'pen' ? 'bg-blue-600 text-white' : 'text-zinc-300 hover:bg-zinc-800'
          }`}
          title="Alat Pena"
        >
          <Pencil className="w-4 h-4" />
        </button>
        <button
          onClick={() => setActiveTool('highlighter')}
          className={`p-2 rounded-lg transition-colors ${
            activeTool === 'highlighter' ? 'bg-yellow-500 text-zinc-950 font-bold' : 'text-zinc-300 hover:bg-zinc-800'
          }`}
          title="Alat Stabilo / Highlighter"
        >
          <Highlighter className="w-4 h-4" />
        </button>
        <button
          onClick={() => setActiveTool('text')}
          className={`p-2 rounded-lg transition-colors ${
            activeTool === 'text' ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-300 hover:bg-zinc-800'
          }`}
          title="Tambah Catatan Tempel (Sticky Note)"
        >
          <StickyNote className="w-4 h-4" />
        </button>

        {activeTool === 'pen' && (
          <div className="flex items-center space-x-1.5 pl-2 border-l border-zinc-700">
            {['#2563eb', '#ef4444', '#10b981', '#1e293b'].map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-5 h-5 rounded-full border-2 ${color === c ? 'border-white scale-110' : 'border-transparent'}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        )}

        <button
          onClick={() => onClearAnnotations(pageNumber)}
          className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors ml-2 border-l border-zinc-700 pl-3"
          title="Hapus Catatan Halaman Ini"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={800}
        height={1130}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className={`w-full h-full ${activeTool !== 'none' ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'}`}
      />

      {/* Sticky Notes rendered on page */}
      {pageAnnotations
        .filter((a) => a.type === 'text' && a.textPosition)
        .map((a) => (
          <div
            key={a.id}
            className="absolute p-3 bg-amber-100 text-amber-950 border border-amber-300 rounded-lg shadow-lg text-xs font-sans max-w-[200px] pointer-events-auto z-30"
            style={{ left: a.textPosition?.x, top: a.textPosition?.y }}
          >
            📌 {a.text}
          </div>
        ))}

      {/* Input dialog for adding new sticky note */}
      {stickyPos && (
        <div
          className="absolute z-40 bg-zinc-900 border border-zinc-700 p-3 rounded-xl shadow-2xl pointer-events-auto flex flex-col space-y-2 w-64"
          style={{ left: stickyPos.x, top: stickyPos.y }}
        >
          <span className="text-xs font-semibold text-amber-400">Tambah Catatan Tempel</span>
          <textarea
            value={stickyText}
            onChange={(e) => setStickyText(e.target.value)}
            placeholder="Tulis catatan Anda..."
            className="w-full h-20 p-2 text-xs bg-zinc-800 text-white rounded-lg border border-zinc-700 focus:outline-none focus:border-amber-400"
            autoFocus
          />
          <div className="flex justify-end space-x-2">
            <button
              onClick={() => setStickyPos(null)}
              className="px-2.5 py-1 text-xs text-zinc-400 hover:text-white"
            >
              Batal
            </button>
            <button
              onClick={saveStickyNote}
              className="px-3 py-1 text-xs bg-amber-500 text-zinc-950 font-bold rounded-md hover:bg-amber-400"
            >
              Simpan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

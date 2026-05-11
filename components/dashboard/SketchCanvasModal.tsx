'use client';

import { useRef, useState, useCallback, useEffect } from 'react';

interface SketchCanvasModalProps {
  onClose: () => void;
  onSave: (dataUrl: string) => void;
}

export default function SketchCanvasModal({ onClose, onSave }: SketchCanvasModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pencil' | 'eraser'>('pencil');
  const [brushSize, setBrushSize] = useState(3);
  const [color, setColor] = useState('#3B82F6');
  const [history, setHistory] = useState<ImageData[]>([]);
  const [historyStep, setHistoryStep] = useState(-1);

  const colors = ['#3B82F6', '#1F2937', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6'];
  const sizes = [2, 4, 8, 12];

  const getCtx = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    return canvas.getContext('2d');
  }, []);

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    saveHistory();
  }, []);

  const saveHistory = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => {
      const next = prev.slice(0, historyStep + 1);
      next.push(imageData);
      return next;
    });
    setHistoryStep((prev) => prev + 1);
  }, [historyStep, getCtx]);

  useEffect(() => {
    initCanvas();
  }, [initCanvas]);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsDrawing(true);
    const { x, y } = getPos(e);
    const ctx = getCtx();
    if (!ctx) return;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = tool === 'eraser' ? '#FFFFFF' : color;
    ctx.lineWidth = brushSize;
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    e.preventDefault();
    const { x, y } = getPos(e);
    const ctx = getCtx();
    if (!ctx) return;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const ctx = getCtx();
    if (ctx) ctx.closePath();
    saveHistory();
  };

  const undo = () => {
    if (historyStep <= 0) return;
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    const prevStep = historyStep - 1;
    ctx.putImageData(history[prevStep], 0, 0);
    setHistoryStep(prevStep);
  };

  const redo = () => {
    if (historyStep >= history.length - 1) return;
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    const nextStep = historyStep + 1;
    ctx.putImageData(history[nextStep], 0, 0);
    setHistoryStep(nextStep);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = getCtx();
    if (!canvas || !ctx) return;
    const container = containerRef.current;
    const w = container ? container.clientWidth : canvas.width;
    const h = container ? container.clientHeight : canvas.height;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    saveHistory();
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    onSave(dataUrl);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative w-[90vw] max-w-[900px] h-[80vh] max-h-[600px] rounded-[20px] overflow-hidden flex flex-col"
        style={{
          backgroundColor: '#FDF8F3',
          boxShadow: '0px 24px 64px rgba(0,0,0,0.14), 0px 4px 16px rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.06)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-[#EBE5DF]">
          <span className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Sketch Canvas
          </span>
          <div className="flex items-center gap-2">
            {/* Tools */}
            <button
              onClick={() => setTool('pencil')}
              className={`w-8 h-8 flex items-center justify-center rounded-full transition-all cursor-pointer ${tool === 'pencil' ? 'bg-[#EBF3FF] text-[#3B82F6]' : 'text-[#94A3B8] hover:bg-[#F3F4F6]'}`}
            >
              <i className="ri-pencil-line text-[16px]"></i>
            </button>
            <button
              onClick={() => setTool('eraser')}
              className={`w-8 h-8 flex items-center justify-center rounded-full transition-all cursor-pointer ${tool === 'eraser' ? 'bg-[#EBF3FF] text-[#3B82F6]' : 'text-[#94A3B8] hover:bg-[#F3F4F6]'}`}
            >
              <i className="ri-eraser-line text-[16px]"></i>
            </button>

            <div className="w-px h-5 bg-[#E5E7EB] mx-1" />

            {/* Brush sizes */}
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setBrushSize(s)}
                className={`w-7 h-7 flex items-center justify-center rounded-full transition-all cursor-pointer ${brushSize === s ? 'bg-[#1F2937]' : 'bg-[#E5E7EB] hover:bg-[#D1D5DB]'}`}
              >
                <div
                  className="rounded-full bg-white"
                  style={{ width: s, height: s }}
                />
              </button>
            ))}

            <div className="w-px h-5 bg-[#E5E7EB] mx-1" />

            {/* Colors */}
            {colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-6 h-6 rounded-full transition-all cursor-pointer ${color === c ? 'ring-2 ring-offset-1 ring-[#1F2937]' : ''}`}
                style={{ backgroundColor: c }}
              />
            ))}

            <div className="w-px h-5 bg-[#E5E7EB] mx-1" />

            {/* Undo / Redo / Clear */}
            <button
              onClick={undo}
              disabled={historyStep <= 0}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#94A3B8] hover:bg-[#F3F4F6] transition-all cursor-pointer disabled:opacity-30"
            >
              <i className="ri-arrow-go-back-line text-[16px]"></i>
            </button>
            <button
              onClick={redo}
              disabled={historyStep >= history.length - 1}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#94A3B8] hover:bg-[#F3F4F6] transition-all cursor-pointer disabled:opacity-30"
            >
              <i className="ri-arrow-go-forward-line text-[16px]"></i>
            </button>
            <button
              onClick={clearCanvas}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#94A3B8] hover:bg-[#F3F4F6] transition-all cursor-pointer"
            >
              <i className="ri-delete-bin-line text-[16px]"></i>
            </button>

            <div className="w-px h-5 bg-[#E5E7EB] mx-1" />

            {/* Save */}
            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-medium text-[#1F2937] transition-all cursor-pointer whitespace-nowrap hover:opacity-80"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB' }}
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-save-line text-[14px]"></i>
              </span>
              Save Sketch
            </button>

            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full text-[#94A3B8] hover:bg-[#F3F4F6] transition-all cursor-pointer ml-1"
            >
              <i className="ri-close-line text-[18px]"></i>
            </button>
          </div>
        </div>

        {/* Canvas area */}
        <div ref={containerRef} className="flex-1 relative bg-white m-4 rounded-[12px] overflow-hidden" style={{ border: '1px solid #F3F4F6' }}>
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
          />
        </div>
      </div>
    </div>
  );
}
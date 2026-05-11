// ... existing code ...
import { useState, useEffect } from 'react';
import FullscreenModal from './FullscreenModal';
import RenderProgress from './RenderProgress';
import { RequestData, AngleView } from '@/lib/requestsData';
// ... existing code ...

const metalOptions = [
  { id: 'yellow', label: 'Yellow', initial: 'G', filter: 'sepia(35%) saturate(125%) hue-rotate(5deg) brightness(102%)', bg: '#D4AF37', border: '#B8960C' },
  { id: 'white', label: 'White', initial: 'S', filter: 'grayscale(25%) brightness(108%) contrast(105%)', bg: '#C0C0C0', border: '#A0A0A0' },
  { id: 'rosegold', label: 'Rose Gold', initial: 'R', filter: 'sepia(25%) saturate(115%) hue-rotate(-12deg) brightness(104%)', bg: '#E8A598', border: '#C97B6E' },
];

interface RenderCardProps {
  request: RequestData;
  onRenderingComplete?: () => void;
}

export default function RenderCard({ request, onRenderingComplete }: RenderCardProps) {
  const [activeMetal, setActiveMetal] = useState('yellow');
  const [zoomed, setZoomed] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [activeAngle, setActiveAngle] = useState<string | null>(null);
  const [activatedAngles, setActivatedAngles] = useState<Set<string>>(new Set());
  const [extraAnglesMap, setExtraAnglesMap] = useState<Record<string, AngleView[]>>();
  const [showMainFullscreen, setShowMainFullscreen] = useState(false);

  useEffect(() => {
    setZoomed(false);
    setFullscreen(false);
    setActiveAngle(null);
    setActiveMetal('yellow');
    setShowMainFullscreen(false);
    setActivatedAngles(new Set());
  }, [request.id]);

  const handleRefresh = () => {
    setSpinning(true);
    setTimeout(() => setSpinning(false), 700);
  };

  const extraAngles = extraAnglesMap?.[request.id] || [];
  const allAngles = [...request.angles, ...extraAngles];

  const activeMetalObj = metalOptions.find((m) => m.id === activeMetal);

  if (!request || !request.angles) return null;

  const displayImage = activeAngle
    ? (request.angles.find((a) => a.id === activeAngle) || extraAnglesMap?.[request.id]?.find((a) => a.id === activeAngle))?.image ?? request.mainImage
    : request.mainImage;

  const isGenerating = request.status === 'Generating';

  return (
    <>
      {showMainFullscreen && (
        <FullscreenModal image={request.mainImage} onClose={() => setShowMainFullscreen(false)} />
      )}
      {fullscreen && (
        <FullscreenModal image={displayImage} onClose={() => setFullscreen(false)} />
      )}

      <div
        className="rounded-[24px] mb-5 flex-shrink-0"
        style={{
          background: '#FAFAF8',
          boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
          border: '1px solid rgba(0,0,0,0.04)',
        }}
      >
        {!isGenerating && (
          <div className="px-6 pt-5 pb-3 flex items-center justify-between">
            <h3
              className="text-[15px] font-semibold text-[#1A1A1A]"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              Best View
            </h3>

            <div className="flex items-center gap-4">
              <span className="text-[12px] font-medium text-[#9CA3AF]">Metal</span>
              <div className="flex items-center gap-2">
                {metalOptions.map((metal) => (
                  <button
                    key={metal.id}
                    onClick={() => setActiveMetal(metal.id)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-200 cursor-pointer hover:scale-110 ${
                      activeMetal === metal.id ? 'ring-2 ring-offset-[3px]' : ''
                    }`}
                    style={{
                      backgroundColor: metal.bg,
                      color: '#FFFFFF',
                      boxShadow: activeMetal === metal.id
                        ? `0 0 0 2px white, 0 0 0 4px ${metal.border}`
                        : '0 1px 3px rgba(0,0,0,0.15)',
                      border: activeMetal === metal.id ? `2px solid ${metal.border}` : 'none',
                      '--tw-ring-color': metal.border,
                      '--tw-ring-offset-color': '#FFFFFF',
                    } as React.CSSProperties}
                    title={metal.label}
                  >
                    {metal.initial}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {isGenerating && (
          <div className="p-2">
            <RenderProgress onComplete={onRenderingComplete} />
          </div>
        )}

        {!isGenerating && (
          <div className="px-6 pb-5">
            <div className="grid grid-cols-[1fr_160px] gap-4">
              {/* LEFT: Main large preview */}
              <div className="relative">
                <div
                  className="w-full overflow-hidden rounded-[18px] transition-all duration-300"
                  style={{ height: '400px' }}
                >
                  <img
                    src={request.mainImage}
                    alt={`${request.type} Render`}
                    className="w-full h-full object-cover object-top transition-all duration-500"
                    style={{ filter: activeMetalObj?.filter }}
                    draggable={false}
                  />
                </div>

                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 backdrop-blur-md shadow-[0_2px_12px_rgba(0,0,0,0.08)] border border-black/[0.04]">
                  <button
                    onClick={() => setShowMainFullscreen(true)}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    <i className="ri-fullscreen-line text-[14px] text-[#6B7280]" />
                  </button>
                  <span className="w-px h-4 bg-[#E5E7EB]" />
                  <button
                    onClick={handleRefresh}
                    className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer"
                  >
                    <i className={`ri-refresh-line text-[14px] text-[#6B7280] transition-transform ${spinning ? 'animate-spin' : ''}`} />
                  </button>
                </div>
              </div>

              {/* RIGHT: 3 stacked angle cards */}
              <div className="flex flex-col gap-3 h-[400px]">
                {request.angles.map((angle) => (
                  <div
                    key={angle.id}
                    className="relative rounded-[14px] overflow-hidden cursor-pointer group flex-1"
                    style={{
                      border: '1px solid rgba(0,0,0,0.04)',
                      boxShadow: '0px 2px 8px rgba(0,0,0,0.04)',
                    }}
                    onClick={() => {
                      setActivatedAngles((prev) => {
                        const next = new Set(prev);
                        next.add(angle.id);
                        return next;
                      });
                      setActiveAngle(angle.id);
                      setFullscreen(true);
                    }}
                  >
                    <img
                      src={angle.image}
                      alt={angle.label}
                      className={`w-full h-full object-cover object-top group-hover:scale-105 transition-all duration-500 ${activatedAngles.has(angle.id) ? 'opacity-100' : 'opacity-30'}`}
                      style={{ filter: activeMetalObj?.filter }}
                      draggable={false}
                    />
                    <div className="absolute bottom-0 left-0 right-0 px-3 py-2 bg-gradient-to-t from-black/30 to-transparent">
                      <span className="text-[11px] font-medium text-white">
                        {angle.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
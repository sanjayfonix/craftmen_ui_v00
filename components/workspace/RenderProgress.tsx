'use client';

import { useState, useEffect } from 'react';

const phases = [
  {
    key: 'intent',
    label: 'Design Intent',
    icon: 'ri-lightbulb-flash-line',
    title: 'UNDERSTANDING DESIGN INTENT…',
    subtitle: 'Analyzing structure and composition…',
  },
  {
    key: 'cad',
    label: 'CAD Processing',
    icon: 'ri-box-3-line',
    title: 'PROCESSING CAD GEOMETRY…',
    subtitle: 'Refining dimensions and craftsmanship…',
  },
  {
    key: 'render',
    label: 'Final Render',
    icon: 'ri-image-ai-line',
    title: 'GENERATING FINAL RENDER…',
    subtitle: 'Applying materials and realistic lighting…',
  },
];

interface RenderProgressProps {
  onComplete?: () => void;
}

export default function RenderProgress({ onComplete }: RenderProgressProps) {
  const [activePhase, setActivePhase] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => setActivePhase(1), 2800));
    timers.push(setTimeout(() => setActivePhase(2), 5600));
    timers.push(
      setTimeout(() => {
        setCompleted(true);
        timers.push(
          setTimeout(() => {
            setFadingOut(true);
            timers.push(
              setTimeout(() => {
                onComplete?.();
              }, 800)
            );
          }, 1400)
        );
      }, 8400)
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const progressPercent = completed
    ? 100
    : (activePhase / (phases.length - 1)) * 100;

  const activePhaseData = phases[activePhase];

  return (
    <div
      className={`relative overflow-hidden rounded-[22px] transition-opacity duration-700 ${
        fadingOut ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ minHeight: '480px', background: '#FAFAF8' }}
    >
      <style>{`
        @keyframes orb1 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.32; }
          50% { transform: translate(50px, -35px) scale(1.18); opacity: 0.52; }
        }
        @keyframes orb2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.22; }
          50% { transform: translate(-40px, 45px) scale(1.22); opacity: 0.42; }
        }
        @keyframes orb3 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.18; }
          50% { transform: translate(25px, 25px) scale(0.92); opacity: 0.36; }
        }
        @keyframes particle {
          0% { transform: translateY(0) scale(0.55); opacity: 0; }
          12% { opacity: 0.45; }
          88% { opacity: 0.28; }
          100% { transform: translateY(-260px) scale(1.05); opacity: 0; }
        }
        @keyframes shimmer-bar {
          0% { background-position: -150% 0; }
          100% { background-position: 150% 0; }
        }
        @keyframes soft-pulse {
          0%, 100% { opacity: 0.75; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        @keyframes gentle-breathe {
          0%, 100% { transform: translateY(0); opacity: 0.9; }
          50% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>

      {/* Ambient background layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          style={{
            position: 'absolute',
            width: '340px',
            height: '340px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(200,162,85,0.16) 0%, transparent 70%)',
            filter: 'blur(70px)',
            top: '8%',
            left: '12%',
            animation: 'orb1 14s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(212,175,55,0.14) 0%, transparent 70%)',
            filter: 'blur(60px)',
            top: '45%',
            right: '8%',
            animation: 'orb2 17s ease-in-out infinite',
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: '260px',
            height: '260px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(232,210,170,0.15) 0%, transparent 70%)',
            filter: 'blur(65px)',
            bottom: '8%',
            left: '38%',
            animation: 'orb3 20s ease-in-out infinite',
          }}
        />

        {/* Floating particles */}
        {[
          { l: 12, b: 6, d: 7, del: 0 },
          { l: 22, b: 10, d: 8.5, del: 1.1 },
          { l: 32, b: 5, d: 6.5, del: 2.3 },
          { l: 45, b: 12, d: 9, del: 0.7 },
          { l: 55, b: 7, d: 7.5, del: 3.2 },
          { l: 65, b: 14, d: 8, del: 1.8 },
          { l: 78, b: 4, d: 6, del: 4.0 },
          { l: 88, b: 9, d: 7.2, del: 2.6 },
        ].map((p, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: '3px',
              height: '3px',
              borderRadius: '50%',
              background: 'rgba(200,162,85,0.38)',
              left: `${p.l}%`,
              bottom: `${p.b}%`,
              animation: `particle ${p.d}s ease-in-out infinite`,
              animationDelay: `${p.del}s`,
            }}
          />
        ))}

        {/* Subtle warm vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(212,175,55,0.025) 100%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-10 py-14 min-h-[480px]">
        {/* Brand area */}
        <div
          className="flex flex-col items-center mb-10"
          style={{ animation: 'gentle-breathe 4s ease-in-out infinite' }}
        >
          <span
            className="font-['Pacifico'] text-[24px] text-[#1A1A1A] mb-2"
            style={{ letterSpacing: '0.02em' }}
          >
            logo
          </span>
          <p
            className="text-[12px] text-[#9CA3AF] tracking-[0.14em] uppercase"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            AI Artisan is crafting your design
          </p>
        </div>

        {/* Phase tracker */}
        <div className="flex items-center w-full max-w-[540px] mb-14">
          {phases.map((phase, idx) => {
            const isDone = idx < activePhase || completed;
            const isActive = idx === activePhase && !completed;
            const isPending = idx > activePhase && !completed;

            return (
              <div key={phase.key} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  {/* Icon circle */}
                  <div
                    className={`w-12 h-12 flex items-center justify-center rounded-full transition-all duration-700 ${
                      isDone
                        ? 'bg-[rgba(184,149,79,0.10)]'
                        : isActive
                        ? 'bg-[rgba(212,175,55,0.10)]'
                        : 'bg-[#F3F4F6]'
                    }`}
                    style={
                      isActive
                        ? {
                            animation: 'soft-pulse 2.8s ease-in-out infinite',
                            boxShadow: '0 0 28px rgba(212,175,55,0.14)',
                          }
                        : isDone
                        ? { boxShadow: '0 0 16px rgba(184,149,79,0.08)' }
                        : {}
                    }
                  >
                    {isDone ? (
                      <i className="ri-check-line text-[17px] text-[#B8954F]" />
                    ) : (
                      <i
                        className={`${phase.icon} text-[17px] transition-colors duration-500 ${
                          isActive ? 'text-[#C8A265]' : 'text-[#C4C4C4]'
                        }`}
                      />
                    )}
                  </div>

                  {/* Label */}
                  <span
                    className={`text-[12.5px] font-medium mt-3 transition-colors duration-500 ${
                      isDone
                        ? 'text-[#B8954F]'
                        : isActive
                        ? 'text-[#1A1A1A]'
                        : 'text-[#C4C4C4]'
                    }`}
                    style={{ fontFamily: 'Satoshi, sans-serif' }}
                  >
                    {phase.label}
                  </span>
                </div>

                {/* Connector line */}
                {idx < phases.length - 1 && (
                  <div
                    className="w-20 h-[2px] rounded-full mx-1 relative overflow-hidden"
                    style={{
                      backgroundColor: isDone
                        ? 'rgba(184,149,79,0.22)'
                        : '#E5E7EB',
                    }}
                  >
                    {isActive && (
                      <div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{
                          width: '65%',
                          background:
                            'linear-gradient(90deg, rgba(200,162,85,0.45), rgba(212,175,55,0.25), transparent)',
                          animation: 'shimmer-bar 2.2s linear infinite',
                          backgroundSize: '200% 100%',
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Main processing title */}
        <h2
          className="text-[30px] font-semibold text-[#1A1A1A] tracking-[0.1em] text-center mb-3 transition-all duration-700"
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          {activePhaseData.title}
        </h2>

        {/* Dynamic subtitle */}
        <p
          className="text-[14px] text-[#9CA3AF] text-center mb-12 transition-all duration-700"
          style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.02em' }}
        >
          {activePhaseData.subtitle}
        </p>

        {/* Progress bar */}
        <div className="w-full max-w-[380px]">
          <div className="w-full h-[3px] rounded-full bg-[#E5E7EB] overflow-hidden relative">
            <div
              className="h-full rounded-full transition-all duration-1000 ease-out"
              style={{
                width: `${progressPercent}%`,
                background:
                  'linear-gradient(90deg, #C8A265 0%, #D4AF37 40%, #E8C87A 70%, #C8A265 100%)',
                backgroundSize: '200% 100%',
                animation: completed ? 'none' : 'shimmer-bar 2.5s linear infinite',
                boxShadow: '0 0 14px rgba(212,175,55,0.28)',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
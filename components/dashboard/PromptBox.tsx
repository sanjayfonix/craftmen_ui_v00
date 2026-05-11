'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import JewelleryTypeSelector from './JewelleryTypeSelector';
import SketchCanvasModal from './SketchCanvasModal';
import { addRequest } from '@/lib/requestsData';

const prefixMap: Record<string, string> = {
  Ring: 'JCR',
  Pendant: 'JCP',
  Earring: 'JCE',
  Bracelet: 'JCB',
  Necklace: 'JCN',
  Watch: 'JCW',
  Grillz: 'JCG',
  Chain: 'JCC',
  Brooch: 'JCO',
  Anklet: 'JCA',
  Cuff: 'JCF',
};

function generateDesignNumber(category: string) {
  const prefix = prefixMap[category] ?? 'JCX';
  const seq = Math.floor(Math.random() * 900 + 100);
  return `${prefix}-${seq}`;
}

export default function PromptBox() {
  const [prompt, setPrompt] = useState('');
  const [sketchOpen, setSketchOpen] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [category, setCategory] = useState('Ring');
  const [designSeq, setDesignSeq] = useState('000');
  const [designSuffix, setDesignSuffix] = useState('');
  const [suffixEditing, setSuffixEditing] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);
  const basePromptRef = useRef('');
  const spokenRef = useRef('');
  const designNumInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    setDesignSeq(String(Math.floor(Math.random() * 900 + 100)).padStart(3, '0'));
  }, [category]);

  useEffect(() => {
    if (suffixEditing && designNumInputRef.current) {
      designNumInputRef.current.focus();
    }
  }, [suffixEditing]);

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setAttachedFile(url);
  };

  const removeAttachment = () => {
    if (attachedFile) URL.revokeObjectURL(attachedFile);
    setAttachedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSketchSave = (dataUrl: string) => {
    setAttachedFile(dataUrl);
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.continuous = true;
    recognition.interimResults = true;

    basePromptRef.current = prompt;
    spokenRef.current = '';

    recognition.onresult = (event: any) => {
      let interim = '';
      let final = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          final += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      if (final) {
        spokenRef.current += final;
      }
      setPrompt(basePromptRef.current + ' ' + spokenRef.current + interim);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
  };

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
    };
  }, []);

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    const seq = Date.now();
    const newId = `${prefixMap[category]}-${designSeq}${designSuffix ? `-${designSuffix}` : ''}`;
    const newRequest = {
      id: newId,
      type: category,
      status: 'Generating' as const,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      listImage: attachedFile ?? `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28%60luxury%20$%7Bcategory.toLowerCase%28%29%7D%20jewelry%20design%20generated%20concept%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20high%20resolution%20product%20shot%60%29%7D&width=80&height=80&seq=${seq}_list&orientation=squarish`,
      mainImage: attachedFile ?? `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28%60luxury%20$%7Bcategory.toLowerCase%28%29%7D%20jewelry%20design%20generated%20concept%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20high%20resolution%20product%20shot%60%29%7D&width=600&height=600&seq=${seq}_main&orientation=squarish`,
      prompt: prompt.trim(),
      angles: [
        { id: 'front', label: 'Front View', image: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28%60luxury%20$%7Bcategory.toLowerCase%28%29%7D%20jewelry%20design%20front%20view%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%60%29%7D&width=400&height=400&seq=${seq}_front&orientation=squarish` },
        { id: 'side', label: 'Side View', image: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28%60luxury%20$%7Bcategory.toLowerCase%28%29%7D%20jewelry%20design%20side%20view%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20studio%20light%20minimal%20clean%20premium%60%29%7D&width=400&height=400&seq=${seq}_side&orientation=squarish` },
        { id: 'worn', label: 'Worn View', image: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28%60luxury%20$%7Bcategory.toLowerCase%28%29%7D%20jewelry%20design%20worn%20on%20model%20elegant%20minimal%20studio%20light%20soft%20beige%20background%20premium%20jewelry%20photography%60%29%7D&width=400&height=400&seq=${seq}_worn&orientation=squarish` },
      ],
      drafts: [
        { version: 'V1', label: 'Generated', image: `https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28%60luxury%20$%7Bcategory.toLowerCase%28%29%7D%20jewelry%20design%20generated%20on%20soft%20warm%20beige%20background%20elegant%20jewelry%20photography%20minimal%20clean%20studio%20light%20premium%20small%20thumbnail%60%29%7D&width=160&height=160&seq=${seq}_draft&orientation=squarish`, timestamp: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }), isCurrent: true },
      ],
      customer: { name: 'You', role: 'Designer', email: 'designer@craftsman.ai', phone: '—', location: '—', avatar: 'https://readdy.ai/api/search-image?query=neutral%20person%20avatar%20placeholder%20icon%20minimal%20soft%20background&width=80&height=80&seq=avatar_default&orientation=squarish' },
      manufacturer: { name: '—', specialty: '—', location: '—', delivery: 'TBD', verified: false },
      specs: [
        { label: 'Category', value: category },
        { label: 'Metal', value: 'TBD' },
        { label: 'Stone', value: 'TBD' },
        { label: 'Style', value: 'AI Generated' },
        { label: 'Budget', value: 'TBD' },
      ],
      referenceImage: attachedFile ?? undefined,
    };
    addRequest(newRequest);
    router.push(`/requests?id=${newId}`);
  };

  return (
    <div>
      {/* Jewellery Type Selection */}
      <JewelleryTypeSelector value={category} onChange={setCategory} />

      {/* Prompt Card */}
      <div
        className="w-full rounded-[20px] px-5 pt-4 pb-4 mb-7"
        style={{
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 10px 30px rgba(0,0,0,0.04), 0px 2px 8px rgba(0,0,0,0.03)',
        }}
      >
        {/* Top meta row */}
        <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#F3F4F6]">
          <span className="text-[11.5px] font-medium text-[#9CA3AF]" style={{ fontFamily: 'Inter, sans-serif' }}>
            Design #
          </span>
          {suffixEditing ? (
            <div className="flex items-center gap-0.5">
              <span
                className="text-[13px] font-semibold text-[#1A1A1A]"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                {prefixMap[category]}-{designSeq}-
              </span>
              <input
                ref={designNumInputRef}
                type="text"
                value={designSuffix}
                onChange={(e) => setDesignSuffix(e.target.value)}
                onBlur={() => setSuffixEditing(false)}
                onKeyDown={(e) => { if (e.key === 'Enter') setSuffixEditing(false); }}
                placeholder="e.g. Ria's ring"
                className="text-[13px] font-medium text-[#374151] bg-[#F8F9FB] rounded-lg px-2 py-0.5 outline-none border border-[#E5E7EB] w-36"
                style={{ fontFamily: 'Inter, sans-serif' }}
              />
            </div>
          ) : (
            <span
              className="text-[13px] font-semibold text-[#1A1A1A]"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              {prefixMap[category]}-{designSeq}
              {designSuffix && `-${designSuffix}`}
            </span>
          )}
          <button
            onClick={() => setSuffixEditing(!suffixEditing)}
            className="w-5 h-5 flex items-center justify-center rounded hover:bg-black/5 transition-colors cursor-pointer"
          >
            <i className="ri-pencil-line text-[13px] text-[#9CA3AF]"></i>
          </button>
        </div>

        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleGenerate();
            }
          }}
          placeholder="E.g., I want a vintage-style ring with a round diamond center stone, rose gold band with small diamonds on the sides, and a delicate filigree pattern..."
          className="w-full h-[180px] resize-none bg-transparent text-[14.5px] text-[#374151] placeholder:text-[#9CA3AF] outline-none border-none leading-relaxed"
          style={{ fontFamily: 'Inter, sans-serif' }}
        />

        {attachedFile && (
          <div className="flex items-center gap-2 mt-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F3F4F6] text-[12px] text-[#374151]">
              <span className="w-3.5 h-3.5 flex items-center justify-center">
                <i className="ri-image-line text-[13px] text-[#3B82F6]"></i>
              </span>
              <span className="max-w-[180px] truncate">Attached image</span>
              <button
                onClick={removeAttachment}
                className="w-4 h-4 flex items-center justify-center rounded-full hover:bg-[#E5E7EB] transition-colors cursor-pointer ml-1"
              >
                <i className="ri-close-line text-[11px] text-[#6B7280]"></i>
              </button>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F3F4F6]">
          <div className="flex items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            <button
              onClick={handleAttachClick}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap"
              style={{ backgroundColor: '#EBF3FF', color: '#3B82F6' }}
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-attachment-2 text-[14px]"></i>
              </span>
              Attach
            </button>

            <button
              className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-150 cursor-pointer"
              style={{ backgroundColor: '#F3F4F6' }}
            >
              <i className="ri-camera-line text-[16px] text-[#94A3B8]"></i>
            </button>

            <button
              onClick={() => setSketchOpen(true)}
              className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-150 cursor-pointer"
              style={{ backgroundColor: '#F3F4F6' }}
            >
              <i className="ri-pen-nib-line text-[16px] text-[#94A3B8]"></i>
            </button>

            <button
              onClick={toggleListening}
              className={`w-9 h-9 flex items-center justify-center rounded-full transition-all duration-150 cursor-pointer relative ${
                isListening
                  ? 'bg-red-50 text-red-500 ring-2 ring-red-200'
                  : 'text-[#94A3B8] hover:bg-[#F3F4F6]'
              }`}
              style={!isListening ? { backgroundColor: '#F3F4F6' } : undefined}
            >
              <i className={`${isListening ? 'ri-mic-fill' : 'ri-mic-line'} text-[16px]`}></i>
              {isListening && (
                <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              )}
            </button>
          </div>

          {/* Generate Render Button */}
          <button
            onClick={handleGenerate}
            disabled={!prompt.trim()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full text-[13.5px] font-semibold text-white hover:opacity-90 active:scale-95 transition-all duration-150 cursor-pointer whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
            style={{
              background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              boxShadow: '0px 6px 14px rgba(59,130,246,0.25)',
            }}
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-magic-line text-[15px]"></i>
            </span>
            Generate Render
          </button>
        </div>

        {sketchOpen && (
          <SketchCanvasModal
            onClose={() => setSketchOpen(false)}
            onSave={handleSketchSave}
          />
        )}
      </div>
    </div>
  );
}
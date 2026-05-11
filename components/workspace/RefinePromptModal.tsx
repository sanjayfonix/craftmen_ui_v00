'use client';

import { useState, useRef, useEffect } from 'react';

const styleTags = ['Minimal', 'Vintage', 'Modern', 'Luxury', 'Art Deco', 'Organic'];
const focusAreas = ['Shape', 'Stone', 'Detailing', 'Metal Finish', 'Size'];

interface RefinePromptModalProps {
  originalPrompt: string;
  onClose: () => void;
  onSubmit: (prompt: string) => void;
}

export default function RefinePromptModal({ originalPrompt, onClose, onSubmit }: RefinePromptModalProps) {
  const [prompt, setPrompt] = useState(originalPrompt);
  const [selectedStyles, setSelectedStyles] = useState<string[]>([]);
  const [selectedFocus, setSelectedFocus] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    inputRef.current?.setSelectionRange(prompt.length, prompt.length);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const toggleStyle = (tag: string) => {
    setSelectedStyles((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
    setHasError(false);
  };

  const handleSubmit = () => {
    if (!prompt.trim()) return;
    setIsSubmitting(true);
    setHasError(false);

    setTimeout(() => {
      if (Math.random() > 0.95) {
        setHasError(true);
        setIsSubmitting(false);
        return;
      }
      onSubmit(prompt.trim());
      onClose();
    }, 600);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedFile(url);
  };

  return (
    <div
      className="rounded-[20px] mb-5 overflow-hidden"
      style={{
        backgroundColor: '#FFFFFF',
        boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
        border: '1px solid rgba(0,0,0,0.04)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#F0EEEB]">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 flex items-center justify-center rounded-[10px]"
            style={{ backgroundColor: 'rgba(99,102,241,0.10)' }}
          >
            <i className="ri-sparkling-line text-[15px] text-[#6366F1]"></i>
          </div>
          <h3
            className="text-[15px] font-semibold text-[#1A1A1A]"
            style={{ fontFamily: 'Satoshi, sans-serif' }}
          >
            Refine Design
          </h3>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] transition-colors cursor-pointer"
        >
          <i className="ri-close-line text-[18px] text-[#9CA3AF]"></i>
        </button>
      </div>

      {/* Body */}
      <div className="px-6 py-5">
        {/* Prompt Section */}
        <div className="mb-5">
          <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
            Modify Your Prompt
          </label>
          <div className="relative">
            <textarea
              ref={inputRef}
              value={prompt}
              onChange={(e) => {
                setPrompt(e.target.value);
                setHasError(false);
              }}
              rows={4}
              className="w-full px-4 py-3 pr-12 rounded-[14px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none resize-none leading-relaxed"
              style={{
                backgroundColor: '#F7F6F3',
                border: '1px solid rgba(0,0,0,0.06)',
                fontFamily: 'Inter, sans-serif',
              }}
            />
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-2.5 right-2.5 w-7 h-7 flex items-center justify-center rounded-[8px] bg-white border border-black/[0.06] shadow-sm hover:bg-[#F3F4F6] transition-colors cursor-pointer"
              title="Upload reference image"
            >
              <i className="ri-add-line text-[13px] text-[#9CA3AF]"></i>
            </button>
          </div>
          <p className="text-[11px] text-[#C4C4C4] mt-1.5">
            Adjust your design description to refine the output.
          </p>
          {uploadedFile && (
            <div className="mt-3 rounded-[12px] overflow-hidden border border-black/[0.06] w-[120px] h-[120px]">
              <img src={uploadedFile} alt="Reference" className="w-full h-full object-cover object-top" />
            </div>
          )}
        </div>

        {/* Quick Refinement Options */}
        <div className="mb-5">
          <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
            Style Tags
          </label>
          <div className="flex flex-wrap gap-2">
            {styleTags.map((tag) => {
              const active = selectedStyles.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleStyle(tag)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#6366F1] text-white'
                      : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#374151]'
                  }`}
                >
                  {active && (
                    <span className="w-3 h-3 inline-flex items-center justify-center mr-1">
                      <i className="ri-check-line text-[10px]"></i>
                    </span>
                  )}
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-5">
          <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#9CA3AF] mb-2">
            Design Focus
          </label>
          <div className="flex flex-wrap gap-2">
            {focusAreas.map((area) => {
              const active = selectedFocus === area;
              return (
                <button
                  key={area}
                  onClick={() => {
                    setSelectedFocus(active ? null : area);
                    setHasError(false);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#3B82F6] text-white'
                      : 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#374151]'
                  }`}
                >
                  {active && (
                    <span className="w-3 h-3 inline-flex items-center justify-center mr-1">
                      <i className="ri-check-line text-[10px]"></i>
                    </span>
                  )}
                  {area}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Error */}
        {hasError && (
          <div className="mb-4 p-3 rounded-[12px] bg-[#FEF2F2] border border-[#FECACA]">
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                <i className="ri-error-warning-line text-[14px] text-[#EF4444]"></i>
              </span>
              <div>
                <p className="text-[12.5px] font-medium text-[#B91C1C]">
                  Unable to generate design.
                </p>
                <p className="text-[11.5px] text-[#DC2626] mt-0.5">
                  Try adjusting your prompt and try again.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-[#F0EEEB]">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] hover:bg-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!prompt.trim() || isSubmitting}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all duration-150 cursor-pointer whitespace-nowrap disabled:opacity-40"
            style={{ backgroundColor: '#6366F1' }}
          >
            {isSubmitting ? (
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-loader-4-line text-[14px] animate-spin"></i>
              </span>
            ) : (
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-sparkling-line text-[13px]"></i>
              </span>
            )}
            {isSubmitting ? 'Generating...' : 'Regenerate Design'}
          </button>
        </div>
      </div>
    </div>
  );
}

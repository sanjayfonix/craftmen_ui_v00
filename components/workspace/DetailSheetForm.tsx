'use client';

import { useState, useCallback, useMemo, useRef } from 'react';
import { RequestData, statusStyles } from '@/lib/requestsData';
import { MANUFACTURERS, Manufacturer } from '@/lib/manufacturersData';

export interface DetailSheetData {
  jewelleryType: string;
  subtype: string;
  metalType: string;
  metalColor: string;
  metalPurity: string;
  stoneType: string;
  stoneCount: string;
  stoneSize: string;
  settingType: string;
  approxWeight: string;
  dimensionLength: string;
  dimensionWidth: string;
  dimensionHeight: string;
  chainLength: string;
  customNotes: string;
  targetPrice: string;
  budgetRange: string;
  ringSize: string;
  customRingSize: string;
  customChainLength: string;
  sizeNotes: string;
  bailSize: string;
}

interface DetailSheetFormProps {
  request: RequestData;
  onClose: () => void;
  onSubmit: (data: DetailSheetData, manufacturerIds: string[]) => void;
  onSaveDraft: (data: DetailSheetData) => void;
}

const JEWELLERY_TYPES = ['Ring', 'Pendant', 'Bracelet', 'Earring', 'Necklace', 'Brooch', 'Anklet', 'Cuff', 'Choker', 'Stud', 'Bangle'];
const METAL_TYPES = ['Gold', 'Silver', 'Platinum', 'Palladium', 'Titanium'];
const METAL_COLORS = [
  { id: 'yellow', label: 'Yellow Gold', dot: '#D4AF37' },
  { id: 'white', label: 'White Gold', dot: '#C8C8C8' },
  { id: 'rosegold', label: 'Rose Gold', dot: '#E8A598' },
  { id: 'twotone', label: 'Two Tone', dot: '#D4AF37' },
  { id: 'threetone', label: 'Three Tone', dot: '#E8A598' },
];
const METAL_KARATS = ['10K', '14K', '18K', '22K', '925', 'Other'];
const STONE_TYPES = ['Lab Diamond', 'Natural Diamond', 'Moissanite', 'CZ', 'Diamond', 'Ruby', 'Sapphire', 'Emerald', 'Amethyst', 'Opal', 'Pearl', 'Topaz', 'Garnet', 'None'];
const SETTING_TYPES = ['Prong', 'Pavé', 'Bezel', 'Channel', 'Tension', 'Flush', 'Halo', 'Cluster', 'Bar', 'Gypsy'];
const RING_SIZES = ['3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13'];
const CHAIN_LENGTHS = ['14"', '16"', '18"', '20"', '22"', '24"', '26"', '28"', '30"'];
const BUDGET_RANGES = ['Under $500', '$500 – $1,000', '$1,000 – $2,500', '$2,500 – $5,000', '$5,000 – $10,000', '$10,000 – $25,000', '$25,000+'];

function isChainType(type: string) {
  return ['Necklace', 'Bracelet', 'Anklet', 'Choker'].includes(type);
}

function getSizeCategory(type: string) {
  if (['Ring'].includes(type)) return 'ring';
  if (['Necklace', 'Bracelet', 'Anklet', 'Choker'].includes(type)) return 'chain';
  if (['Pendant'].includes(type)) return 'pendant';
  return 'other';
}

function SectionHeader({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="w-5 h-5 flex items-center justify-center">
        <i className={`${icon} text-[15px] text-[#3B82F6]`} />
      </span>
      <h4 className="text-[13px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
        {label}
      </h4>
    </div>
  );
}

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="block text-[11px] font-semibold text-[#6B7280] mb-1.5">
      {children}
      {required && <span className="text-[#EF4444] ml-0.5">*</span>}
    </label>
  );
}

function TextInput({
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3.5 py-2 rounded-[10px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
      style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
    />
  );
}

function TextArea({
  value,
  onChange,
  placeholder,
  rows = 3,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  rows?: number;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      maxLength={500}
      className="w-full px-3.5 py-2 rounded-[10px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none resize-none"
      style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
    />
  );
}

function SelectDropdown({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
  placeholder: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3.5 py-2 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none cursor-pointer"
        style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.06)', fontFamily: 'Inter, sans-serif' }}
      >
        <span className={value ? 'text-[#1A1A1A]' : 'text-[#C4C4C4]'}>{value || placeholder}</span>
        <span className="w-4 h-4 flex items-center justify-center">
          <i className={`ri-arrow-down-s-line text-[14px] text-[#9CA3AF] transition-transform ${open ? 'rotate-180' : ''}`} />
        </span>
      </button>
      {open && (
        <div
          className="absolute left-0 right-0 top-10 z-50 rounded-[12px] overflow-hidden py-1 max-h-[220px] overflow-y-auto"
          style={{
            backgroundColor: '#FFFFFF',
            boxShadow: '0px 8px 32px rgba(0,0,0,0.12), 0px 2px 8px rgba(0,0,0,0.06)',
            border: '1px solid rgba(0,0,0,0.06)',
          }}
        >
          {options.map((opt) => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setOpen(false); }}
              className={`w-full text-left px-4 py-2 text-[13px] transition-colors cursor-pointer ${value === opt ? 'text-[#3B82F6] bg-blue-50 font-medium' : 'text-[#1A1A1A] hover:bg-[#F7F6F3]'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const statusBadgeMap: Record<string, { bg: string; text: string; dot: string }> = {
  'Available': { bg: 'rgba(34,197,94,0.12)', text: '#16A34A', dot: '#22C55E' },
  'Busy': { bg: 'rgba(139,92,246,0.12)', text: '#7C3AED', dot: '#8B5CF6' },
  'Delayed': { bg: 'rgba(239,68,68,0.10)', text: '#DC2626', dot: '#EF4444' },
};

export default function DetailSheetForm({ request, onClose, onSubmit, onSaveDraft }: DetailSheetFormProps) {
  const prefill = useMemo(() => {
    const metalSpec = request.specs.find((s) => s.label === 'Metal')?.value ?? '';
    const stoneSpec = request.specs.find((s) => s.label === 'Stone' || s.label === 'Center Stone' || s.label === 'Stones' || s.label === 'Charms')?.value ?? '';
    const settingSpec = request.specs.find((s) => s.label === 'Setting')?.value ?? '';
    const styleSpec = request.specs.find((s) => s.label === 'Style' || s.label === 'Cut')?.value ?? '';
    const lengthSpec = request.specs.find((s) => s.label === 'Length')?.value ?? '';

    const matchedMetal = METAL_TYPES.find((m) => metalSpec.toLowerCase().includes(m.toLowerCase())) ?? '';
    const matchedColor = METAL_COLORS.find((c) => metalSpec.toLowerCase().includes(c.label.toLowerCase()))?.id ?? '';
    const matchedStone = STONE_TYPES.find((s) => stoneSpec.toLowerCase().includes(s.toLowerCase())) ?? '';
    const matchedSetting = SETTING_TYPES.find((s) => settingSpec.toLowerCase().includes(s.toLowerCase())) ?? '';

    return {
      metalSpec,
      stoneSpec,
      matchedMetal,
      matchedColor,
      matchedStone,
      matchedSetting,
      styleSpec,
      lengthSpec,
    };
  }, [request]);

  const [form, setForm] = useState<DetailSheetData>({
    jewelleryType: request.type,
    subtype: prefill.styleSpec,
    metalType: prefill.matchedMetal,
    metalColor: prefill.matchedColor,
    metalPurity: '',
    stoneType: prefill.matchedStone,
    stoneCount: '',
    stoneSize: '',
    settingType: prefill.matchedSetting,
    approxWeight: '',
    dimensionLength: '',
    dimensionWidth: '',
    dimensionHeight: '',
    chainLength: isChainType(request.type) ? prefill.lengthSpec.replace(/[^\d.]/g, '') : '',
    customNotes: request.prompt,
    targetPrice: '',
    budgetRange: '',
    ringSize: '',
    customRingSize: '',
    customChainLength: '',
    sizeNotes: '',
    bailSize: '',
  });

  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const [showManufacturerSelect, setShowManufacturerSelect] = useState(false);
  const [selectedManufacturerIds, setSelectedManufacturerIds] = useState<string[]>([]);
  const [mfgSearch, setMfgSearch] = useState('');
  const [sendNote, setSendNote] = useState('');
  const [manufacturersList, setManufacturersList] = useState(MANUFACTURERS);
  const [showAddMfgForm, setShowAddMfgForm] = useState(false);
  const [newMfgForm, setNewMfgForm] = useState({ name: '', emails: [{ label: '', value: '' }], phone: '', location: '' });
  const [addMfgError, setAddMfgError] = useState(false);
  const [attachments, setAttachments] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedEmailMap, setSelectedEmailMap] = useState<Record<string, string[]>>({});

  const currentDraft = request.drafts.find((d) => d.isCurrent);
  const sizeCategory = useMemo(() => getSizeCategory(form.jewelleryType), [form.jewelleryType]);
  const currentStatus = statusStyles[request.status] ?? { bg: 'rgba(107,114,128,0.10)', text: '#6B7280' };

  const filteredManufacturers = useMemo(() => {
    if (!mfgSearch.trim()) return manufacturersList;
    const q = mfgSearch.toLowerCase();
    return manufacturersList.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.specialty.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q)
    );
  }, [mfgSearch, manufacturersList]);

  const errors = useMemo(() => {
    const e: Record<string, boolean> = {};
    if (!form.jewelleryType.trim()) e.jewelleryType = true;
    if (!form.metalType.trim()) e.metalType = true;
    if (!form.metalColor.trim()) e.metalColor = true;
    if (!form.metalPurity.trim()) e.metalPurity = true;
    if (!form.approxWeight.trim()) e.approxWeight = true;
    if (!form.dimensionLength.trim() && !form.dimensionWidth.trim()) e.dimensions = true;
    return e;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const update = useCallback((field: keyof DetailSheetData, value: string) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'metalType') {
        next.metalPurity = '';
      }
      return next;
    });
  }, []);

  const toggleManufacturer = (mfg: (typeof MANUFACTURERS)[number]) => {
    setSelectedManufacturerIds((prev) => {
      const isNowSelected = !prev.includes(mfg.id);
      if (isNowSelected) {
        setSelectedEmailMap((map) => ({
          ...map,
          [mfg.id]: mfg.emails?.map((e) => e.value) || [],
        }));
        return [...prev, mfg.id];
      } else {
        setSelectedEmailMap((map) => {
          const next = { ...map };
          delete next[mfg.id];
          return next;
        });
        return prev.filter((i) => i !== mfg.id);
      }
    });
  };

  const toggleManufacturerEmail = (mfgId: string, emailValue: string) => {
    setSelectedEmailMap((prev) => {
      const current = prev[mfgId] || [];
      const next = current.includes(emailValue)
        ? current.filter((e) => e !== emailValue)
        : [...current, emailValue];
      return { ...prev, [mfgId]: next };
    });
  };

  const handleSend = () => {
    setAttemptedSubmit(true);
    setShowManufacturerSelect(true);
  };

  const handleModalSend = () => {
    if (selectedManufacturerIds.length === 0) return;
    setShowManufacturerSelect(false);
    onSubmit(form, selectedManufacturerIds);
  };

  const handleAddAndSelect = () => {
    if (!newMfgForm.name.trim()) { setAddMfgError(true); return; }
    const initials = newMfgForm.name.trim().split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    const validEmails = newMfgForm.emails.filter((em) => em.value.trim());
    const newEntry: Manufacturer = {
      id: `custom-${Date.now()}`,
      name: newMfgForm.name.trim(),
      initials,
      avatarColor: '#C7D2FE',
      specialty: 'Custom Manufacturer',
      location: newMfgForm.location.trim() || '—',
      email: validEmails[0]?.value || '',
      emails: validEmails,
      phone: newMfgForm.phone.trim(),
      verified: false,
      status: 'Available' as const,
      avgResponseTime: '—',
      lastActivity: 'Just added',
      totalRequests: 0,
      completedRequests: 0,
      pendingRequests: 0,
      totalProfit: '$0',
      requests: [],
    };
    setManufacturersList((prev) => [...prev, newEntry]);
    setSelectedManufacturerIds((prev) => [...prev, newEntry.id]);
    setSelectedEmailMap((map) => ({ ...map, [newEntry.id]: validEmails.map((e) => e.value) }));
    setNewMfgForm({ name: '', emails: [{ label: '', value: '' }], phone: '', location: '' });
    setShowAddMfgForm(false);
    setAddMfgError(false);
    setMfgSearch('');
  };

  const handleSaveDraft = () => {
    onSaveDraft(form);
    onClose();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const newUrls = Array.from(files).map((file) => URL.createObjectURL(file));
    setAttachments((prev) => [...prev, ...newUrls]);
    e.target.value = '';
  };

  const removeAttachment = (idx: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== idx));
  };

  const filledCount = [
    form.jewelleryType,
    form.metalType,
    form.metalColor,
    form.metalPurity,
    form.approxWeight,
    form.dimensionLength || form.dimensionWidth,
    form.stoneType,
    form.settingType,
    form.customNotes,
    form.targetPrice,
    form.budgetRange,
  ].filter(Boolean).length;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-[95] bg-black/25 backdrop-blur-[2px]" onClick={onClose} />

      {/* Slide-over Panel */}
      <div
        className="fixed right-0 top-0 bottom-0 z-[96] w-full max-w-[520px] flex flex-col overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #FDF9F5 0%, #F8F5F2 50%, #F5F1EC 100%)',
          boxShadow: '-16px 0 48px rgba(0,0,0,0.10), -4px 0 16px rgba(0,0,0,0.06)',
          animation: 'slideIn 280ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
      >
        {/* Header */}
        <div
          className="flex-shrink-0 px-7 pt-6 pb-5"
          style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-[18px] font-bold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif', letterSpacing: '-0.3px' }}>
                Detail Sheet
              </h2>
              <p className="text-[12px] text-[#9CA3AF] mt-0.5">
                Review manufacturing specifications before sending.
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-[18px] text-[#9CA3AF]" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-7 py-6 flex flex-col gap-5">

          {/* Section 1 — Design Summary */}
          <div
            className="rounded-[16px] p-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-5 h-5 flex items-center justify-center">
                <i className="ri-image-line text-[15px] text-[#3B82F6]" />
              </span>
              <h4 className="text-[13px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Design Summary
              </h4>
              <span
                className="ml-auto text-[10.5px] font-medium px-2 py-0.5 rounded-full"
                style={{ backgroundColor: currentStatus.bg, color: currentStatus.text }}
              >
                {request.status}
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-[72px] h-[72px] rounded-[12px] overflow-hidden flex-shrink-0 border border-black/[0.05]">
                <img src={currentDraft?.image ?? request.mainImage} alt="Design" className="w-full h-full object-cover object-top" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="text-[11px] font-semibold text-[#6B7280] px-2 py-0.5 rounded-md bg-[#F3F4F6]">{request.id}</span>
                  {currentDraft && (
                    <span className="text-[11px] font-semibold text-[#3B82F6] px-2 py-0.5 rounded-md bg-blue-50">{currentDraft.version}</span>
                  )}
                </div>
                <p className="text-[14px] font-semibold text-[#1A1A1A]">{request.type}</p>
                <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                  {request.specs.map((spec) => (
                    <span
                      key={spec.label}
                      className="text-[10.5px] font-medium px-2 py-0.5 rounded-md bg-[#F7F6F3] text-[#6B7280] border border-black/[0.04]"
                    >
                      {spec.value}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Budget / Price Expectation */}
            <div className="mt-4 pt-4" style={{ borderTop: '1px solid rgba(0,0,0,0.04)' }}>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel>Budget Range</FieldLabel>
                  <SelectDropdown
                    value={form.budgetRange}
                    onChange={(v) => update('budgetRange', v)}
                    options={BUDGET_RANGES}
                    placeholder="Select range..."
                  />
                </div>
                <div>
                  <FieldLabel>Custom Amount</FieldLabel>
                  <div className="relative">
                    <TextInput
                      value={form.targetPrice}
                      onChange={(v) => update('targetPrice', v)}
                      placeholder="e.g. 4500"
                      type="number"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#C4C4C4]">USD</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 — Render Preview Grid */}
          <div
            className="rounded-[16px] p-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <SectionHeader icon="ri-image-2-line" label="Render Preview" />
            <div className="grid grid-cols-[1fr_110px] gap-3">
              {/* LEFT — Large primary render */}
              <div
                className="rounded-[14px] overflow-hidden border border-black/[0.05]"
                style={{ height: '240px' }}
              >
                <img
                  src={request.mainImage}
                  alt="Primary Render"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* RIGHT — 3 stacked angle cards */}
              <div className="flex flex-col gap-2" style={{ height: '240px' }}>
                {request.angles.map((angle) => (
                  <div
                    key={angle.id}
                    className="relative rounded-[10px] overflow-hidden flex-1 border border-black/[0.05]"
                  >
                    <img
                      src={angle.image}
                      alt={angle.label}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5 bg-gradient-to-t from-black/30 to-transparent">
                      <span className="text-[10px] font-medium text-white">
                        {angle.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 3 — Metal Specifications */}
          <div
            className="rounded-[16px] p-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <SectionHeader icon="ri-vip-crown-line" label="Metal Details" />
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <FieldLabel required>Metal Type</FieldLabel>
                <SelectDropdown
                  value={form.metalType}
                  onChange={(v) => update('metalType', v)}
                  options={METAL_TYPES}
                  placeholder="Select metal..."
                />
                {attemptedSubmit && errors.metalType && (
                  <p className="text-[11px] text-[#EF4444] mt-1">Required</p>
                )}
              </div>
              <div>
                <FieldLabel required>Metal Karat</FieldLabel>
                <SelectDropdown
                  value={form.metalPurity}
                  onChange={(v) => update('metalPurity', v)}
                  options={METAL_KARATS}
                  placeholder="Select karat..."
                />
                {attemptedSubmit && errors.metalPurity && (
                  <p className="text-[11px] text-[#EF4444] mt-1">Required</p>
                )}
              </div>
            </div>
            <div>
              <FieldLabel required>Metal Color</FieldLabel>
              <div className="flex items-center gap-2 flex-wrap">
                {METAL_COLORS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => update('metalColor', c.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-[10px] text-[12.5px] font-medium transition-all cursor-pointer border ${
                      form.metalColor === c.id
                        ? 'bg-[#EFF6FF] border-[#3B82F6]/30 text-[#3B82F6]'
                        : 'bg-[#F7F6F3] border-transparent text-[#6B7280] hover:border-black/[0.06]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/10 flex-shrink-0"
                      style={
                        c.id === 'twotone'
                          ? { background: 'linear-gradient(135deg, #D4AF37 50%, #C8C8C8 50%)' }
                          : c.id === 'threetone'
                          ? { background: 'linear-gradient(135deg, #D4AF37 33%, #C8C8C8 33%, #E8A598 66%)' }
                          : { backgroundColor: c.dot }
                      }
                    />
                    {c.label}
                  </button>
                ))}
              </div>
              {attemptedSubmit && errors.metalColor && (
                <p className="text-[11px] text-[#EF4444] mt-1">Select a metal color</p>
              )}
            </div>
          </div>

          {/* Section 4 — Stone Details */}
          <div
            className="rounded-[16px] p-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <SectionHeader icon="ri-vip-diamond-line" label="Stone Details" />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <FieldLabel>Stone Type</FieldLabel>
                <SelectDropdown
                  value={form.stoneType}
                  onChange={(v) => update('stoneType', v)}
                  options={STONE_TYPES}
                  placeholder="Select stone..."
                />
              </div>
              <div>
                <FieldLabel>Setting Type</FieldLabel>
                <SelectDropdown
                  value={form.settingType}
                  onChange={(v) => update('settingType', v)}
                  options={SETTING_TYPES}
                  placeholder="Select setting..."
                />
              </div>
              <div>
                <FieldLabel>Stone Count</FieldLabel>
                <TextInput value={form.stoneCount} onChange={(v) => update('stoneCount', v)} placeholder="e.g. 12" type="number" />
              </div>
              <div>
                <FieldLabel>Stone Size</FieldLabel>
                <TextInput value={form.stoneSize} onChange={(v) => update('stoneSize', v)} placeholder="e.g. 3mm or 0.5ct" />
              </div>
            </div>
          </div>

          {/* Section 5 — Size & Dimensions */}
          <div
            className="rounded-[16px] p-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <SectionHeader icon="ri-ruler-line" label="Size & Dimensions" />

            {sizeCategory === 'ring' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel>Ring Size</FieldLabel>
                  <SelectDropdown
                    value={form.ringSize}
                    onChange={(v) => update('ringSize', v)}
                    options={RING_SIZES}
                    placeholder="Select size..."
                  />
                </div>
                <div>
                  <FieldLabel>Custom Ring Size</FieldLabel>
                  <TextInput value={form.customRingSize} onChange={(v) => update('customRingSize', v)} placeholder="e.g. 6.5" />
                </div>
              </div>
            )}

            {sizeCategory === 'chain' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <FieldLabel>Chain/Bracelet Length</FieldLabel>
                  <SelectDropdown
                    value={form.chainLength}
                    onChange={(v) => update('chainLength', v)}
                    options={CHAIN_LENGTHS}
                    placeholder="Select length..."
                  />
                </div>
                <div>
                  <FieldLabel>Custom Length</FieldLabel>
                  <div className="relative">
                    <TextInput value={form.customChainLength} onChange={(v) => update('customChainLength', v)} placeholder="e.g. 17" />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#C4C4C4]">inches</span>
                  </div>
                </div>
              </div>
            )}

            {sizeCategory === 'pendant' && (
              <div className="flex flex-col gap-3">
                <div>
                  <FieldLabel required>Pendant Size (L × B × H)</FieldLabel>
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <TextInput value={form.dimensionLength} onChange={(v) => update('dimensionLength', v)} placeholder="Length" type="number" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#C4C4C4]">mm</span>
                    </div>
                    <span className="text-[#C4C4C4] text-[13px]">×</span>
                    <div className="relative flex-1">
                      <TextInput value={form.dimensionWidth} onChange={(v) => update('dimensionWidth', v)} placeholder="Breadth" type="number" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#C4C4C4]">mm</span>
                    </div>
                    <span className="text-[#C4C4C4] text-[13px]">×</span>
                    <div className="relative flex-1">
                      <TextInput value={form.dimensionHeight} onChange={(v) => update('dimensionHeight', v)} placeholder="Height" type="number" />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-[#C4C4C4]">mm</span>
                    </div>
                  </div>
                  {attemptedSubmit && errors.dimensions && (
                    <p className="text-[11px] text-[#EF4444] mt-1">At least length and breadth required</p>
                  )}
                </div>
                <div>
                  <FieldLabel>Bail Size (L × B × H)</FieldLabel>
                  <TextInput value={form.bailSize} onChange={(v) => update('bailSize', v)} placeholder="e.g. 8 × 4 × 2 mm" />
                </div>
                <div>
                  <FieldLabel>Custom Notes</FieldLabel>
                  <TextArea value={form.sizeNotes} onChange={(v) => update('sizeNotes', v)} placeholder="Additional sizing or proportion notes..." rows={2} />
                </div>
              </div>
            )}

            {sizeCategory === 'other' && (
              <div>
                <FieldLabel>Custom Size Notes</FieldLabel>
                <TextArea value={form.sizeNotes} onChange={(v) => update('sizeNotes', v)} placeholder="Describe sizing requirements for watches, grillz, earrings, or other specialty pieces..." rows={3} />
              </div>
            )}
          </div>

          {/* Section 6 — Manufacturing Notes */}
          <div
            className="rounded-[16px] p-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <SectionHeader icon="ri-file-text-line" label="Manufacturing Notes" />
            <TextArea
              value={form.customNotes}
              onChange={(v) => update('customNotes', v)}
              placeholder="Add casting, finishing, polish, or production notes…"
              rows={4}
            />
            <p className="text-[11px] text-[#C4C4C4] mt-1 text-right">{form.customNotes.length}/500</p>

            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              multiple
              accept="image/png,image/jpeg,image/jpg"
              onChange={handleFileSelect}
            />
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              {attachments.map((url, idx) => (
                <div
                  key={idx}
                  className="relative w-14 h-14 rounded-[10px] overflow-hidden border border-black/[0.05] flex-shrink-0 group"
                >
                  <img src={url} alt={`Attachment ${idx + 1}`} className="w-full h-full object-cover object-top" />
                  <button
                    onClick={() => removeAttachment(idx)}
                    className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  >
                    <i className="ri-close-line text-[14px] text-white" />
                  </button>
                </div>
              ))}
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-2 rounded-[10px] text-[12px] font-medium text-[#6B7280] bg-[#F3F4F6] hover:bg-[#E5E7EB] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-upload-cloud-2-line text-[13px]" />
                </span>
                Upload
              </button>
            </div>
          </div>


          {/* Section 8 — Sheet Summary */}
          <div
            className="rounded-[16px] p-5"
            style={{
              background: '#FFFFFF',
              boxShadow: '0px 2px 12px rgba(0,0,0,0.04), 0px 0px 1px rgba(0,0,0,0.06)',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-[13px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Sheet Summary
              </h4>
              <div className="flex items-center gap-1.5">
                <div className="w-20 h-2 rounded-full bg-[#F3F4F6] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(100, (filledCount / 11) * 100)}%`,
                      backgroundColor: isValid ? '#22C55E' : '#3B82F6',
                    }}
                  />
                </div>
                <span className="text-[11px] font-medium text-[#6B7280]">{filledCount}/11</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-3">
              <div className="rounded-[10px] px-3 py-2" style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.04)' }}>
                <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Product</p>
                <p className="text-[12px] font-medium text-[#1A1A1A] mt-0.5 truncate">{form.jewelleryType || '—'}</p>
              </div>
              <div className="rounded-[10px] px-3 py-2" style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.04)' }}>
                <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Metal</p>
                <p className="text-[12px] font-medium text-[#1A1A1A] mt-0.5 truncate">
                  {form.metalType && form.metalPurity ? `${form.metalPurity} ${form.metalType}` : '—'}
                </p>
              </div>
              <div className="rounded-[10px] px-3 py-2" style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(0,0,0,0.04)' }}>
                <p className="text-[10px] font-semibold text-[#9CA3AF] uppercase tracking-wider">Stones</p>
                <p className="text-[12px] font-medium text-[#1A1A1A] mt-0.5 truncate">
                  {form.stoneType ? `${form.stoneCount || '—'} × ${form.stoneType}` : '—'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isValid ? 'bg-[#22C55E]' : 'bg-[#F59E0B]'}`} />
              <p className={`text-[12px] font-medium ${isValid ? 'text-[#16A34A]' : 'text-[#B45309]'}`}>
                {isValid ? 'All required fields completed — ready to send' : 'Complete required fields to proceed'}
              </p>
            </div>
          </div>
        </div>

        {/* CTA Footer */}
        <div
          className="flex-shrink-0 px-7 py-5 flex items-center gap-3"
          style={{ borderTop: '1px solid rgba(0,0,0,0.05)', backgroundColor: '#FFFFFF' }}
        >
          <button
            onClick={handleSaveDraft}
            className="flex items-center gap-2 px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#9CA3AF] transition-all cursor-pointer whitespace-nowrap hover:bg-[#F3F4F6]"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-draft-line text-[14px]" />
            </span>
            Save Draft
          </button>
          <div className="flex-1" />
          <button
            onClick={handleSend}
            className="flex items-center gap-2 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
            style={{
              backgroundColor: '#3B82F6',
              boxShadow: '0px 4px 14px rgba(59,130,246,0.28)',
            }}
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-send-plane-line text-[14px]" />
            </span>
            Send to Manufacturer
          </button>
        </div>

        <style jsx>{`
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0.9; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}</style>
      </div>

      {/* Manufacturer Selection Modal */}
      {showManufacturerSelect && (
        <div className="fixed inset-0 z-[97] flex items-center justify-center">
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={() => setShowManufacturerSelect(false)} />
          <div
            className="relative w-full max-w-[480px] mx-4 rounded-[20px] overflow-hidden flex flex-col max-h-[85vh]"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0px 24px 64px rgba(0,0,0,0.14), 0px 4px 16px rgba(0,0,0,0.08)',
              border: '1px solid rgba(0,0,0,0.05)',
              animation: 'fadeUp 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 pt-6 pb-4 flex-shrink-0">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-8 h-8 flex items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: 'rgba(139,92,246,0.10)' }}
                  >
                    <i className="ri-send-plane-line text-[15px] text-[#8B5CF6]" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#1A1A1A]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                    Send to Manufacturer
                  </h3>
                </div>
                <button
                  onClick={() => setShowManufacturerSelect(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] transition-colors cursor-pointer"
                >
                  <i className="ri-close-line text-[18px] text-[#9CA3AF]" />
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="px-6 pb-3 flex-shrink-0">
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <i className="ri-search-line text-[14px] text-[#BDBDBD]" />
                </span>
                <input
                  type="text"
                  value={mfgSearch}
                  onChange={(e) => setMfgSearch(e.target.value)}
                  placeholder="Search by name, specialty, or location..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                  style={{
                    backgroundColor: '#F7F6F3',
                    border: '1px solid rgba(0,0,0,0.06)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                />
              </div>
            </div>

            {/* Manufacturer List */}
            <div className="flex-1 overflow-y-auto px-6 pb-2">
              <div className="flex flex-col gap-2.5">
                {filteredManufacturers.length === 0 && (
                  <div className="py-8 text-center">
                    <p className="text-[13px] text-[#9CA3AF]">No manufacturers found</p>
                  </div>
                )}
                {filteredManufacturers.map((mfg) => {
                  const isSelected = selectedManufacturerIds.includes(mfg.id);
                  const badge = statusBadgeMap[mfg.status] ?? statusBadgeMap['Available'];
                  const hasMultipleEmails = (mfg.emails?.length ?? 0) > 1;
                  const selectedEmails = selectedEmailMap?.[mfg.id] || [];
                  return (
                    <div key={mfg.id} className="flex flex-col">
                      <button
                        onClick={() => toggleManufacturer(mfg)}
                        className={`w-full text-left rounded-[14px] p-4 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 border border-blue-200'
                            : 'bg-[#FAFAF8] border border-transparent hover:border-black/[0.06]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className="w-11 h-11 rounded-full flex items-center justify-center text-[13px] font-bold text-white flex-shrink-0"
                            style={{ backgroundColor: mfg.avatarColor || '#8B5CF6' }}
                          >
                            {mfg.initials}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                              <p className="text-[13.5px] font-semibold text-[#1A1A1A]">{mfg.name}</p>
                              <div
                                className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10.5px] font-semibold"
                                style={{ backgroundColor: badge.bg, color: badge.text }}
                              >
                                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: badge.dot }} />
                                {mfg.status}
                              </div>
                            </div>
                            <p className="text-[11.5px] text-[#9CA3AF] mb-1.5">{mfg.specialty} · {mfg.location}</p>
                            <div className="flex items-center gap-3 text-[11px] text-[#9CA3AF]">
                              <span className="flex items-center gap-1">
                                <i className="ri-time-line text-[11px]" />
                                {mfg.avgResponseTime}
                              </span>
                              <span className="flex items-center gap-1">
                                <i className="ri-briefcase-line text-[11px]" />
                                {mfg.totalRequests} requests
                              </span>
                              <span className="flex items-center gap-1">
                                <i className="ri-check-double-line text-[11px]" />
                                {mfg.completedRequests} completed
                              </span>
                            </div>
                          </div>
                          <div
                            className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                              isSelected ? 'border-[#8B5CF6] bg-[#8B5CF6]' : 'border-[#D1D5DB]'
                            }`}
                          >
                            {isSelected && <i className="ri-check-line text-[12px] text-white" />}
                          </div>
                        </div>
                      </button>

                      {isSelected && hasMultipleEmails && (
                        <div className="ml-[54px] mt-1.5 mb-1 flex flex-col gap-1.5">
                          {mfg.emails && mfg.emails.map((em) => {
                            const emailSelected = selectedEmails.includes(em.value);
                            return (
                              <label
                                key={em.value}
                                className="flex items-center gap-2.5 px-3 py-2 rounded-[10px] cursor-pointer select-none transition-colors"
                                style={{
                                  backgroundColor: emailSelected
                                    ? 'rgba(139,92,246,0.06)'
                                    : 'transparent',
                                  border: emailSelected
                                    ? '1px solid rgba(139,92,246,0.12)'
                                    : '1px solid transparent',
                                }}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleManufacturerEmail(mfg.id, em.value);
                                }}
                              >
                                <div
                                  className={`w-[16px] h-[16px] rounded-[5px] flex items-center justify-center flex-shrink-0 transition-colors ${
                                    emailSelected
                                      ? 'bg-[#8B5CF6]'
                                      : 'bg-white border border-[#D1D5DB]'
                                  }`}
                                >
                                  {emailSelected && (
                                    <i className="ri-check-line text-[11px] text-white" />
                                  )}
                                </div>
                                <div className="flex items-center gap-1.5 min-w-0">
                                  {em.label && (
                                    <span
                                      className="text-[10px] font-medium px-1.5 py-0.5 rounded-md flex-shrink-0"
                                      style={{
                                        backgroundColor: 'rgba(107,114,128,0.08)',
                                        color: '#6B7280',
                                      }}
                                    >
                                      {em.label}
                                    </span>
                                  )}
                                  <span className="text-[12px] text-[#374151] truncate">
                                    {em.value}
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Add New Manufacturer Button + Expandable Form */}
            <div className="px-6 pb-3 flex-shrink-0">
              <button
                onClick={() => { setShowAddMfgForm((v) => !v); setAddMfgError(false); }}
                className="flex items-center gap-1.5 w-full justify-center py-2.5 rounded-[10px] text-[12.5px] font-medium text-[#8B5CF6] hover:bg-purple-50 transition-colors cursor-pointer border border-dashed border-purple-200"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className={`${showAddMfgForm ? 'ri-subtract-line' : 'ri-add-line'} text-[14px]`} />
                </span>
                {showAddMfgForm ? 'Cancel' : 'Add New Manufacturer'}
              </button>

              {showAddMfgForm && (
                <div
                  className="mt-3 rounded-[14px] p-4 flex flex-col gap-3"
                  style={{ backgroundColor: '#F7F6F3', border: '1px solid rgba(139,92,246,0.12)' }}
                >
                  <div className="flex flex-col gap-3">
                    <div>
                      <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">
                        Manufacturer Name <span className="text-[#EF4444]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. ArtisanGold Co."
                        value={newMfgForm.name}
                        onChange={(e) => { setNewMfgForm({ ...newMfgForm, name: e.target.value }); setAddMfgError(false); }}
                        className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#FFFFFF', border: `1px solid ${addMfgError && !newMfgForm.name.trim() ? '#EF4444' : 'rgba(0,0,0,0.06)'}` }}
                      />
                      {addMfgError && !newMfgForm.name.trim() && (
                        <p className="text-[11px] text-[#EF4444] mt-0.5">Name is required</p>
                      )}
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Email Addresses</label>
                        <button
                          type="button"
                          onClick={() =>
                            setNewMfgForm({
                              ...newMfgForm,
                              emails: [...newMfgForm.emails, { label: '', value: '' }],
                            })
                          }
                          className="text-[11px] font-medium text-[#8B5CF6] hover:text-purple-600 transition-colors cursor-pointer"
                        >
                          + Add another
                        </button>
                      </div>
                      {newMfgForm.emails.map((em, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            value={em.label}
                            onChange={(e) => {
                              const next = [...newMfgForm.emails];
                              next[idx] = { ...next[idx], label: e.target.value };
                              setNewMfgForm({ ...newMfgForm, emails: next });
                            }}
                            placeholder="Label (e.g. Work)"
                            className="w-[140px] flex-shrink-0 px-3 py-2.5 rounded-[10px] text-[12px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}
                          />
                          <input
                            type="email"
                            value={em.value}
                            onChange={(e) => {
                              const next = [...newMfgForm.emails];
                              next[idx] = { ...next[idx], value: e.target.value };
                              setNewMfgForm({ ...newMfgForm, emails: next });
                            }}
                            placeholder="Email address *"
                            className="flex-1 px-4 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                            style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}
                          />
                          {newMfgForm.emails.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                const next = newMfgForm.emails.filter((_, i) => i !== idx);
                                setNewMfgForm({ ...newMfgForm, emails: next });
                              }}
                              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors cursor-pointer flex-shrink-0"
                            >
                              <i className="ri-close-line text-[14px] text-[#9CA3AF] hover:text-red-500" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">Contact Number</label>
                      <input
                        type="tel"
                        placeholder="e.g. +39 02 1234 5678"
                        value={newMfgForm.phone}
                        onChange={(e) => setNewMfgForm({ ...newMfgForm, phone: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1 block">
                        Location <span className="normal-case font-normal text-[#C4BDB6]">(optional)</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Milan, Italy"
                        value={newMfgForm.location}
                        onChange={(e) => setNewMfgForm({ ...newMfgForm, location: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] outline-none"
                        style={{ backgroundColor: '#FFFFFF', border: '1px solid rgba(0,0,0,0.06)' }}
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleAddAndSelect}
                    className="w-full py-3 rounded-[12px] text-[13px] font-semibold text-white cursor-pointer hover:opacity-90 transition-opacity"
                    style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)', boxShadow: '0 4px 16px rgba(139,92,246,0.28)' }}
                  >
                    Add & Select Manufacturer
                  </button>
                </div>
              )}
            </div>

            {/* Note */}
            <div className="px-6 pb-3 flex-shrink-0">
              <label className="block text-[12px] font-semibold text-[#6B7280] mb-1.5">
                Note <span className="text-[#C4C4C4] font-normal">(optional)</span>
              </label>
              <textarea
                value={sendNote}
                onChange={(e) => setSendNote(e.target.value)}
                placeholder="Add production instructions..."
                rows={2}
                className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none resize-none"
                style={{
                  backgroundColor: '#F7F6F3',
                  border: '1px solid rgba(0,0,0,0.06)',
                  fontFamily: 'Inter, sans-serif',
                }}
              />
            </div>

            {/* Footer */}
            <div className="px-6 py-4 flex-shrink-0 flex items-center justify-between" style={{ borderTop: '1px solid rgba(0,0,0,0.05)' }}>
              <span className="text-[12.5px] text-[#9CA3AF]">
                {selectedManufacturerIds.length} manufacturer{selectedManufacturerIds.length !== 1 ? 's' : ''} selected
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowManufacturerSelect(false)}
                  className="px-4 py-2.5 rounded-[10px] text-[13px] font-medium text-[#6B7280] hover:bg-[#F3F4F6] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  onClick={handleModalSend}
                  disabled={selectedManufacturerIds.length === 0 || selectedManufacturerIds.some((id) => {
                    const m = manufacturersList.find((x) => x.id === id);
                    return ((selectedEmailMap?.[id])?.length ?? 0) === 0;
                  })}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap disabled:opacity-40"
                  style={{ backgroundColor: '#8B5CF6' }}
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-send-plane-line text-[13px]" />
                  </span>
                  Send Design
                </button>
              </div>
            </div>

            <style jsx>{`
              @keyframes fadeUp {
                from { transform: translateY(12px); opacity: 0.8; }
                to { transform: translateY(0); opacity: 1; }
              }
            `}</style>
          </div>
        </div>
      )}
    </>
  );
}
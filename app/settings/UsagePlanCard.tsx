'use client';

import { useState } from 'react';

const RENDER_USED = 134;
const RENDER_TOTAL = 300;
const RENDER_PCT = Math.round((RENDER_USED / RENDER_TOTAL) * 100);
const RENDER_REMAINING = RENDER_TOTAL - RENDER_USED;

const FEATURES = [
  'AI-powered jewellery renders',
  'Customer approval sharing',
  'Manufacturer quotation workflow',
  'Analytics dashboard access',
  'Secure design storage',
];

const PLAN_LIMITS = [
  'Render usage resets monthly based on your plan.',
  'Unused renders do not roll over.',
  'Top-up renders are consumed after your base plan quota.',
];

const TOPUP_PACKS = [
  { renders: 25, label: '25 Renders' },
  { renders: 50, label: '50 Renders' },
  { renders: 100, label: '100 Renders' },
];

const BILLING_ACTIVITY = [
  {
    id: 1,
    title: 'Plan Upgraded to Pro',
    desc: 'Your plan was upgraded to Pro with 300 renders/month.',
    time: 'April 12, 2026 — 10:45 AM',
    status: 'Completed',
    statusBg: 'rgba(16,185,129,0.10)',
    statusColor: '#10B981',
    icon: 'ri-arrow-up-circle-line',
    iconBg: 'rgba(245,158,11,0.10)',
    iconColor: '#F59E0B',
  },
  {
    id: 2,
    title: 'Render Top-Up Added',
    desc: '50 additional renders were added to your account.',
    time: 'March 28, 2026 — 2:30 PM',
    status: 'Completed',
    statusBg: 'rgba(16,185,129,0.10)',
    statusColor: '#10B981',
    icon: 'ri-add-circle-line',
    iconBg: 'rgba(16,185,129,0.10)',
    iconColor: '#10B981',
  },
  {
    id: 3,
    title: 'Billing Update Requested',
    desc: 'You requested a billing information update.',
    time: 'March 15, 2026 — 9:15 AM',
    status: 'Pending',
    statusBg: 'rgba(245,158,11,0.10)',
    statusColor: '#F59E0B',
    icon: 'ri-bank-card-line',
    iconBg: 'rgba(59,130,246,0.10)',
    iconColor: '#3B82F6',
  },
  {
    id: 4,
    title: 'Plan Changed by Admin',
    desc: 'Your plan was adjusted by the Craftsman team.',
    time: 'February 3, 2026 — 4:00 PM',
    status: 'Completed',
    statusBg: 'rgba(16,185,129,0.10)',
    statusColor: '#10B981',
    icon: 'ri-settings-3-line',
    iconBg: 'rgba(99,102,241,0.10)',
    iconColor: '#6366F1',
  },
];

const DOCUMENTS: Array<{ id: number; name: string; date: string; size: string }> = [];

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: '$49',
    yearlyPrice: '$39',
    renders: 'Up to 50 renders per month',
    members: '1 team member',
    features: ['AI jewellery render generation', 'Customer approval sharing', 'Basic design tools', 'Email support'],
    current: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: '$149',
    yearlyPrice: '$119',
    renders: 'Up to 300 renders per month',
    members: 'Up to 3 team members',
    features: ['Everything in Starter', 'Manufacturer quotation workflow', 'Advanced design tools', 'Analytics dashboard', 'Priority support'],
    current: true,
  },
  {
    id: 'business',
    name: 'Business',
    monthlyPrice: '$299',
    yearlyPrice: '$239',
    renders: 'Up to 1000 renders per month',
    members: 'Up to 10 team members',
    features: ['Everything in Pro', 'Faster processing priority', 'Multi-user workflows', 'Advanced analytics insights'],
    current: false,
  },
  {
    id: 'custom',
    name: 'Custom',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    renders: 'Unlimited renders (custom negotiated)',
    members: 'Unlimited team members',
    features: ['White-label experience', 'API access', 'Dedicated account manager', 'Custom integrations'],
    current: false,
  },
];

export default function UsagePlanCard() {
  const [selectedPack, setSelectedPack] = useState<number | null>(null);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [upgradeRequested, setUpgradeRequested] = useState(false);
  const [requestedPlan, setRequestedPlan] = useState('');

  const [showDocsModal, setShowDocsModal] = useState(false);
  const [docsSubmitted, setDocsSubmitted] = useState(false);
  const [docsForm, setDocsForm] = useState({
    email: 'alex@craftsman.ai',
    message: '',
  });

  const openContact = () => {
    setShowContactModal(true);
  };

  const openUpgrade = () => {
    setUpgradeRequested(false);
    setRequestedPlan('');
    setBillingCycle('monthly');
    setShowUpgradeModal(true);
  };

  const handlePlanClick = (planName: string) => {
    setRequestedPlan(planName);
    setUpgradeRequested(true);
  };

  const openDocsModal = () => {
    setDocsSubmitted(false);
    setDocsForm({ email: 'alex@craftsman.ai', message: '' });
    setShowDocsModal(true);
  };

  const handleDocsSubmit = () => {
    setDocsSubmitted(true);
  };

  const cardStyle = {
    background: 'rgba(255,255,255,0.80)',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.03)',
    border: '1px solid rgba(255,255,255,0.90)',
  };

  return (
    <div className="flex flex-col gap-5">

      <div className="mb-1">
        <h2 className="text-[22px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Usage &amp; Plan
        </h2>
        <p className="text-[13px] text-[#9CA3AF] mt-0.5">Monitor your render usage and plan details.</p>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.10)' }}>
            <span className="ri-bar-chart-2-line text-[16px] text-[#3B82F6] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Your Usage This Month</p>
            <p className="text-[11.5px] text-[#9CA3AF]">Each render represents a generated jewellery design.</p>
          </div>
        </div>

        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-[28px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              {RENDER_USED} <span className="text-[16px] font-medium text-[#9CA3AF]">/ {RENDER_TOTAL} Renders Used</span>
            </p>
          </div>
          <span className="text-[13px] font-semibold" style={{ color: '#3B82F6' }}>{RENDER_PCT}%</span>
        </div>

        <div className="relative h-2.5 rounded-full overflow-hidden mb-3" style={{ background: 'rgba(229,231,235,0.7)' }}>
          <div className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
            style={{ width: `${RENDER_PCT}%`, background: 'linear-gradient(90deg, #3B82F6, #60A5FA)', boxShadow: '0 0 8px rgba(59,130,246,0.35)' }} />
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-[12px] text-[#9CA3AF]">
            <span className="font-semibold text-[#374151]">{RENDER_REMAINING} renders remaining</span>
          </p>
          <p className="text-[12px] text-[#9CA3AF]">Resets on August 12, 2026</p>
        </div>

        <div className="rounded-xl p-4 flex flex-col gap-2.5" style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}>
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 flex items-center justify-center ri-information-line text-[14px] text-[#3B82F6] mt-0.5 shrink-0"></span>
            <p className="text-[12px] text-[#374151]">Your current usage is within plan limits.</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 flex items-center justify-center ri-alert-line text-[14px] text-[#F59E0B] mt-0.5 shrink-0"></span>
            <p className="text-[12px] text-[#374151]">At 80% usage, you will receive a usage alert.</p>
          </div>
          <div className="flex items-start gap-2">
            <span className="w-4 h-4 flex items-center justify-center ri-indeterminate-circle-line text-[14px] text-[#EF4444] mt-0.5 shrink-0"></span>
            <p className="text-[12px] text-[#374151]">At 100% usage, new render generation will be paused until you upgrade or purchase additional renders.</p>
          </div>
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.10)' }}>
              <span className="ri-vip-crown-2-line text-[16px] text-[#6366F1] w-4 h-4 flex items-center justify-center"></span>
            </div>
            <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Current Plan</p>
          </div>
          <span className="px-3 py-1 rounded-full text-[11.5px] font-semibold" style={{ background: 'rgba(16,185,129,0.10)', color: '#10B981' }}>
            Active
          </span>
        </div>

        <div className="rounded-2xl p-5 mb-4" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.07) 0%, rgba(59,130,246,0.06) 100%)', border: '1px solid rgba(99,102,241,0.12)' }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[22px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Pro Plan</p>
              <p className="text-[12.5px] text-[#6B7280] mt-1 max-w-[340px]">Designed for retailers handling frequent custom jewellery design requests.</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-4">
            <div className="flex items-center gap-2 text-[12px] text-[#374151]">
              <span className="w-3.5 h-3.5 flex items-center justify-center ri-check-line text-[12px] text-[#10B981]"></span>
              300 renders/month
            </div>
            <div className="flex items-center gap-2 text-[12px] text-[#374151]">
              <span className="w-3.5 h-3.5 flex items-center justify-center ri-check-line text-[12px] text-[#10B981]"></span>
              Up to 3 team members
            </div>
            {FEATURES.map((f) => (
              <div key={f} className="flex items-center gap-2 text-[12px] text-[#374151]">
                <span className="w-3.5 h-3.5 flex items-center justify-center ri-check-line text-[12px] text-[#10B981]"></span>
                {f}
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-[#E5E7EB]/60">
            <p className="text-[11.5px] text-[#6B7280] flex items-center gap-1.5">
              <span className="w-3.5 h-3.5 flex items-center justify-center ri-eye-line text-[13px] text-[#9CA3AF]"></span>
              Includes CraftsmanAI branding on shared links
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.10)' }}>
            <span className="ri-add-circle-line text-[16px] text-[#10B981] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Need More Renders?</p>
        </div>
        <p className="text-[12.5px] text-[#6B7280] mb-4 ml-[42px]">Add additional render capacity when you reach your monthly limit.</p>

        <div className="grid grid-cols-3 gap-3 mb-4">
          {TOPUP_PACKS.map((pack) => {
            const isSelected = selectedPack === pack.renders;
            return (
              <button
                key={pack.renders}
                onClick={() => setSelectedPack(isSelected ? null : pack.renders)}
                className="rounded-xl p-4 flex flex-col items-center gap-1 transition-all duration-200 cursor-pointer"
                style={
                  isSelected
                    ? { background: 'rgba(59,130,246,0.08)', border: '2px solid #3B82F6' }
                    : { background: 'rgba(249,250,251,0.85)', border: '1.5px solid rgba(229,231,235,0.55)' }
                }
              >
                <span className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{pack.renders}</span>
                <span className="text-[11px] text-[#6B7280]">renders</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={openContact}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}
          >
            <span className="w-4 h-4 flex items-center justify-center ri-customer-service-2-line text-[15px]"></span>
            Contact Sales
          </button>
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.10)' }}>
            <span className="ri-arrow-up-circle-line text-[16px] text-[#F59E0B] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Upgrade Your Plan</p>
        </div>

        <button
          onClick={openUpgrade}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
          style={{ background: 'linear-gradient(135deg, #F59E0B, #FBBF24)', boxShadow: '0 4px 14px rgba(245,158,11,0.28)' }}
        >
          <span className="w-4 h-4 flex items-center justify-center ri-mail-send-line text-[15px]"></span>
          Upgrade Plan
        </button>
        <p className="text-[11.5px] text-[#9CA3AF] mt-2">Plan upgrades are handled through our support team.</p>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(107,114,128,0.10)' }}>
            <span className="ri-history-line text-[16px] text-[#6B7280] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Billing Activity</p>
            <p className="text-[11.5px] text-[#9CA3AF]">A record of your subscription and plan-related updates.</p>
          </div>
        </div>

        {BILLING_ACTIVITY.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(229,231,235,0.6)' }}>
              <span className="w-6 h-6 flex items-center justify-center ri-file-list-3-line text-[20px] text-[#9CA3AF]"></span>
            </div>
            <div className="text-center">
              <p className="text-[13px] font-semibold text-[#374151]">No billing activity yet</p>
              <p className="text-[11.5px] text-[#9CA3AF] mt-0.5">Your subscription updates and requests will appear here.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col">
            {BILLING_ACTIVITY.map((item, idx) => (
              <div key={item.id} className={`flex items-start gap-3 py-3.5 ${idx !== BILLING_ACTIVITY.length - 1 ? 'border-b border-[#E5E7EB]/60' : ''}`}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5" style={{ background: item.iconBg }}>
                  <span className={`w-4 h-4 flex items-center justify-center ${item.icon} text-[14px]`} style={{ color: item.iconColor }}></span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{item.title}</p>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0" style={{ background: item.statusBg, color: item.statusColor }}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#6B7280] mt-0.5">{item.desc}</p>
                  <p className="text-[11px] text-[#9CA3AF] mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-[#E5E7EB]/60">
          <p className="text-[11.5px] text-[#9CA3AF] flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 flex items-center justify-center ri-question-line text-[13px] text-[#9CA3AF]"></span>
            For billing-related queries, please contact support.
          </p>
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.10)' }}>
            <span className="ri-file-text-line text-[16px] text-[#3B82F6] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Billing Documents</p>
            <p className="text-[11.5px] text-[#9CA3AF]">Access your billing records or request invoices from our team.</p>
          </div>
        </div>

        {DOCUMENTS.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 gap-3 mb-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'rgba(229,231,235,0.6)' }}>
              <span className="w-6 h-6 flex items-center justify-center ri-file-text-line text-[20px] text-[#9CA3AF]"></span>
            </div>
            <div className="text-center">
              <p className="text-[13px] font-semibold text-[#374151]">No documents available</p>
              <p className="text-[11.5px] text-[#9CA3AF] mt-0.5">Your billing documents will appear here when shared by our team.</p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col mb-4">
            {DOCUMENTS.map((doc, idx) => (
              <div key={doc.id} className={`flex items-center justify-between py-3.5 ${idx !== DOCUMENTS.length - 1 ? 'border-b border-[#E5E7EB]/60' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(239,68,68,0.08)' }}>
                    <span className="w-4 h-4 flex items-center justify-center ri-file-pdf-2-line text-[14px] text-[#EF4444]"></span>
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{doc.name}</p>
                    <p className="text-[11px] text-[#9CA3AF] mt-0.5">{doc.date} · {doc.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="px-3 py-1.5 rounded-lg text-[11.5px] font-semibold text-[#3B82F6] whitespace-nowrap cursor-pointer transition-all duration-200"
                    style={{ background: 'rgba(59,130,246,0.08)' }}
                  >
                    View
                  </button>
                  <button
                    className="px-3 py-1.5 rounded-lg text-[11.5px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
                    style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 2px 8px rgba(99,102,241,0.20)' }}
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3 mb-5">
          <button
            onClick={openDocsModal}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}
          >
            <span className="w-4 h-4 flex items-center justify-center ri-mail-send-line text-[15px]"></span>
            Request Invoice
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-[11.5px] text-[#9CA3AF] flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 flex items-center justify-center ri-information-line text-[13px] text-[#9CA3AF]"></span>
            Billing and invoices are managed by the Craftsman team.
          </p>
          <p className="text-[11.5px] text-[#9CA3AF] flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 flex items-center justify-center ri-shield-check-line text-[13px] text-[#9CA3AF]"></span>
            Documents are shared manually for security and accuracy.
          </p>
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(107,114,128,0.10)' }}>
            <span className="ri-book-open-line text-[16px] text-[#6B7280] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Plan Limits &amp; Behavior</p>
        </div>

        <div className="flex flex-col gap-3">
          {PLAN_LIMITS.map((limit, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="w-4 h-4 flex items-center justify-center ri-checkbox-blank-circle-line text-[8px] text-[#9CA3AF] mt-1 shrink-0"></span>
              <p className="text-[12.5px] text-[#374151]">{limit}</p>
            </div>
          ))}
        </div>
      </div>

      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)' }}>
          <div className="w-full max-w-[420px] rounded-[24px] p-8"
            style={{ background: 'rgba(255,255,255,0.97)', boxShadow: '0 24px 80px rgba(0,0,0,0.18)', border: '1px solid rgba(255,255,255,0.9)' }}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[18px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Purchase Render Pack</h3>
                <p className="text-[12.5px] text-[#9CA3AF] mt-0.5">Reach out to our team to activate a render top-up.</p>
              </div>
              <button onClick={() => setShowContactModal(false)} className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer hover:bg-black/5 transition-colors">
                <span className="ri-close-line text-[20px] text-[#6B7280]"></span>
              </button>
            </div>

            <div className="rounded-xl p-4 mb-5 flex flex-col gap-3" style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 flex items-center justify-center ri-mail-line text-[15px] text-[#6366F1]"></span>
                <div>
                  <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Email</p>
                  <p className="text-[13.5px] font-semibold text-[#1A1A2E]">sales@craftsman.ai</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 flex items-center justify-center ri-customer-service-2-line text-[15px] text-[#6366F1]"></span>
                <div>
                  <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Support</p>
                  <p className="text-[13.5px] font-semibold text-[#1A1A2E]">support@craftsman.ai</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="w-4 h-4 flex items-center justify-center ri-time-line text-[15px] text-[#6366F1]"></span>
                <div>
                  <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">Response Time</p>
                  <p className="text-[13.5px] font-semibold text-[#1A1A2E]">Within 1 business day</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowContactModal(false)}
              className="w-full py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}
            >
              Got It
            </button>
          </div>
        </div>
      )}

      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)' }}>
          <div className="w-full max-w-[920px] rounded-[24px] p-8 max-h-[90vh] overflow-y-auto"
            style={{ background: 'rgba(255,255,255,0.97)', boxShadow: '0 24px 80px rgba(0,0,0,0.18)', border: '1px solid rgba(255,255,255,0.9)' }}>

            {!upgradeRequested ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Upgrade Your Plan</h3>
                    <p className="text-[13px] text-[#9CA3AF] mt-0.5">Choose a plan that fits your design volume and team needs.</p>
                  </div>
                  <button onClick={() => setShowUpgradeModal(false)} className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer hover:bg-black/5 transition-colors">
                    <span className="ri-close-line text-[20px] text-[#6B7280]"></span>
                  </button>
                </div>

                <div className="flex items-center justify-center mb-7">
                  <div className="flex items-center gap-1 p-1 rounded-full" style={{ background: 'rgba(229,231,235,0.6)', border: '1px solid rgba(229,231,235,0.8)' }}>
                    <button onClick={() => setBillingCycle('monthly')}
                      className="px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap"
                      style={billingCycle === 'monthly' ? { background: 'white', color: '#1A1A2E', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' } : { color: '#6B7280' }}>
                      Monthly
                    </button>
                    <button onClick={() => setBillingCycle('yearly')}
                      className="px-5 py-2 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center gap-2"
                      style={billingCycle === 'yearly' ? { background: 'white', color: '#1A1A2E', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' } : { color: '#6B7280' }}>
                      Yearly
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold" style={{ background: 'rgba(16,185,129,0.12)', color: '#10B981' }}>Save 20%</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4 mb-6">
                  {PLANS.map((plan) => {
                    const isCurrent = plan.current;
                    const price = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
                    return (
                      <div key={plan.id} className="rounded-2xl p-5 flex flex-col"
                        style={isCurrent
                          ? { background: 'linear-gradient(135deg, rgba(99,102,241,0.07), rgba(59,130,246,0.06))', border: '2px solid rgba(99,102,241,0.30)' }
                          : { background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}>
                        <div className="flex items-center justify-between mb-2">
                          <p className="text-[14px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{plan.name}</p>
                          {isCurrent && (
                            <span className="px-2 py-0.5 rounded-full text-[10.5px] font-semibold" style={{ background: 'rgba(99,102,241,0.12)', color: '#6366F1' }}>Current Plan</span>
                          )}
                        </div>
                        <div className="mb-1">
                          <span className="text-[24px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{price}</span>
                          {price !== 'Custom' && <span className="text-[12px] text-[#9CA3AF] ml-1">/mo</span>}
                        </div>
                        <p className="text-[11.5px] text-[#6B7280] mb-1">{plan.renders}</p>
                        <p className="text-[11.5px] text-[#6B7280] mb-3">{plan.members}</p>
                        <ul className="flex flex-col gap-1.5 mb-4 flex-1">
                          {plan.features.map((f) => (
                            <li key={f} className="flex items-start gap-1.5 text-[11.5px] text-[#374151]">
                              <span className="w-3.5 h-3.5 flex items-center justify-center ri-check-line text-[12px] text-[#10B981] mt-0.5 flex-shrink-0"></span>
                              {f}
                            </li>
                          ))}
                        </ul>
                        <button
                          disabled={isCurrent}
                          onClick={() => handlePlanClick(plan.name)}
                          className="w-full py-2 rounded-xl text-[12.5px] font-semibold whitespace-nowrap cursor-pointer transition-all duration-200"
                          style={
                            isCurrent
                              ? { background: 'rgba(229,231,235,0.7)', color: '#9CA3AF', cursor: 'not-allowed' }
                              : plan.id === 'custom'
                              ? { background: 'linear-gradient(135deg, #1E1B4B, #312E81)', color: 'white' }
                              : { background: 'linear-gradient(135deg, #6366F1, #3B82F6)', color: 'white', boxShadow: '0 4px 14px rgba(99,102,241,0.25)' }
                          }
                        >
                          {isCurrent ? 'Active Plan' : plan.id === 'custom' ? 'Contact Sales' : 'Upgrade'}
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="text-center">
                  <p className="text-[11.5px] text-[#9CA3AF]">All plan changes are handled by the Craftsman team. You will be contacted to complete the upgrade.</p>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Upgrade Your Plan</h3>
                  <button onClick={() => setShowUpgradeModal(false)} className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer hover:bg-black/5 transition-colors">
                    <span className="ri-close-line text-[20px] text-[#6B7280]"></span>
                  </button>
                </div>

                <div className="flex flex-col items-center gap-4 py-8">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.10)' }}>
                    <span className="w-7 h-7 flex items-center justify-center ri-checkbox-circle-line text-[26px] text-[#10B981]"></span>
                  </div>
                  <div className="text-center">
                    <p className="text-[16px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Request Sent</p>
                    <p className="text-[13px] text-[#6B7280] mt-1 max-w-[340px]">Your upgrade request for the <span className="font-semibold text-[#374151]">{requestedPlan}</span> plan has been sent. Our team will contact you shortly.</p>
                  </div>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => setShowUpgradeModal(false)}
                    className="px-8 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
                    style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}
                  >
                    Got It
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showDocsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)' }}>
          <div className="w-full max-w-[420px] rounded-[24px] p-8 max-h-[90vh] overflow-y-auto"
            style={{ background: 'rgba(255,255,255,0.97)', boxShadow: '0 24px 80px rgba(0,0,0,0.18)', border: '1px solid rgba(255,255,255,0.9)' }}>

            {!docsSubmitted ? (
              <>
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h3 className="text-[18px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Request Billing Document</h3>
                    <p className="text-[12.5px] text-[#9CA3AF] mt-0.5">Our team will share your invoice shortly.</p>
                  </div>
                  <button onClick={() => setShowDocsModal(false)} className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer hover:bg-black/5 transition-colors">
                    <span className="ri-close-line text-[20px] text-[#6B7280]"></span>
                  </button>
                </div>

                <div className="flex flex-col gap-4 mb-6">
                  <div>
                    <label className="text-[12px] font-semibold text-[#374151] mb-1.5 block">Email</label>
                    <input
                      type="email"
                      value={docsForm.email}
                      onChange={(e) => setDocsForm({ ...docsForm, email: e.target.value })}
                      className="w-full rounded-xl px-4 py-2.5 text-[13px] text-[#1A1A2E] outline-none"
                      style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.7)' }}
                    />
                  </div>
                  <div>
                    <label className="text-[12px] font-semibold text-[#374151] mb-1.5 block">Message <span className="text-[#9CA3AF] font-normal">(Optional)</span></label>
                    <textarea
                      value={docsForm.message}
                      onChange={(e) => setDocsForm({ ...docsForm, message: e.target.value })}
                      placeholder="Let us know which invoice or document you need"
                      maxLength={500}
                      rows={4}
                      className="w-full rounded-xl px-4 py-2.5 text-[13px] text-[#1A1A2E] outline-none resize-none placeholder:text-[#9CA3AF]"
                      style={{ background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.7)' }}
                    />
                    <p className="text-[11px] text-[#9CA3AF] mt-1 text-right">{docsForm.message.length}/500</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setShowDocsModal(false)}
                    className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-[#374151] whitespace-nowrap cursor-pointer transition-all duration-200"
                    style={{ background: 'rgba(229,231,235,0.6)', border: '1px solid rgba(229,231,235,0.8)' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDocsSubmit}
                    className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
                    style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}
                  >
                    Submit Request
                  </button>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center gap-4 py-6">
                <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: 'rgba(16,185,129,0.10)' }}>
                  <span className="w-7 h-7 flex items-center justify-center ri-checkbox-circle-line text-[26px] text-[#10B981]"></span>
                </div>
                <div className="text-center">
                  <p className="text-[16px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Request Submitted</p>
                  <p className="text-[13px] text-[#6B7280] mt-1 max-w-[340px]">Your request has been submitted. Our team will contact you shortly.</p>
                </div>
                <button
                  onClick={() => setShowDocsModal(false)}
                  className="px-8 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
                  style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}
                >
                  Got It
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
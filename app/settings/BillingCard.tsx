'use client';

import { useState } from 'react';

const REQUESTS_USED = 134;
const REQUESTS_TOTAL = 300;
const REQUESTS_PCT = Math.round((REQUESTS_USED / REQUESTS_TOTAL) * 100);

const BILLING_HISTORY = [
  { id: 'INV-2026-004', date: 'Apr 1, 2026', plan: 'Professional', amount: '$149.00', status: 'Paid' },
  { id: 'INV-2026-003', date: 'Mar 1, 2026', plan: 'Professional', amount: '$149.00', status: 'Paid' },
  { id: 'INV-2026-002', date: 'Feb 1, 2026', plan: 'Professional', amount: '$149.00', status: 'Paid' },
  { id: 'INV-2026-001', date: 'Jan 1, 2026', plan: 'Professional', amount: '$149.00', status: 'Paid' },
  { id: 'INV-2025-012', date: 'Dec 1, 2025', plan: 'Starter', amount: '$49.00', status: 'Paid' },
  { id: 'INV-2025-011', date: 'Nov 1, 2025', plan: 'Starter', amount: '$49.00', status: 'Paid' },
];

const USAGE_STATS = [
  { icon: 'ri-image-ai-line', color: '#6366F1', bg: 'rgba(99,102,241,0.10)', title: 'Requests Used', value: '134', week: '+18 this week' },
  { icon: 'ri-share-line', color: '#10B981', bg: 'rgba(16,185,129,0.10)', title: 'Designs Shared', value: '47', week: '+6 this week' },
  { icon: 'ri-user-received-line', color: '#F59E0B', bg: 'rgba(245,158,11,0.10)', title: 'Customer Requests', value: '29', week: '+4 this week' },
];

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: '$49',
    yearlyPrice: '$39',
    desc: 'Perfect for small retailers getting started with AI jewellery design.',
    features: ['100 AI renders / month', '5 active projects', '1 team member', 'Basic analytics', 'Email support'],
    cta: 'Downgrade',
    ctaStyle: 'outline',
    current: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    monthlyPrice: '$149',
    yearlyPrice: '$119',
    desc: 'Designed for retailers handling frequent custom jewellery design requests.',
    features: ['300 AI renders / month', '30 active projects', '5 team members', 'Advanced analytics', 'Priority support', 'Manufacturer workflow'],
    cta: 'Current Plan',
    ctaStyle: 'current',
    current: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: 'Custom',
    yearlyPrice: 'Custom',
    desc: 'For large retailers and chains needing unlimited scale and dedicated support.',
    features: ['Unlimited renders', 'Unlimited projects', 'Unlimited team members', 'Custom integrations', 'Dedicated account manager', 'SLA guarantee'],
    cta: 'Contact Sales',
    ctaStyle: 'sales',
    current: false,
  },
];

export default function BillingCard() {
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [paymentForm, setPaymentForm] = useState({ card: '', expiry: '', cvv: '', zip: '' });
  const [paymentSaved, setPaymentSaved] = useState(false);

  const handleSavePayment = () => {
    setShowPaymentModal(false);
    setPaymentSaved(true);
    setTimeout(() => setPaymentSaved(false), 3000);
    setPaymentForm({ card: '', expiry: '', cvv: '', zip: '' });
  };

  const cardStyle = {
    background: 'rgba(255,255,255,0.80)',
    backdropFilter: 'blur(20px)',
    boxShadow: '0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.03)',
    border: '1px solid rgba(255,255,255,0.90)',
  };

  const innerCardStyle = {
    background: 'rgba(249,250,251,0.85)',
    border: '1px solid rgba(229,231,235,0.55)',
  };

  return (
    <div className="flex flex-col gap-5">

      {paymentSaved && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl text-[13px] font-medium text-white shadow-xl"
          style={{ background: 'linear-gradient(135deg, #10B981, #059669)' }}>
          <span className="w-4 h-4 flex items-center justify-center ri-checkbox-circle-line text-[16px]"></span>
          Payment method updated successfully
        </div>
      )}

      <div className="mb-1">
        <h2 className="text-[22px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Billing &amp; Subscription
        </h2>
        <p className="text-[13px] text-[#9CA3AF] mt-0.5">Manage your subscription, billing details, and plan usage.</p>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.10)' }}>
            <span className="ri-bar-chart-2-line text-[16px] text-[#6366F1] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <div>
            <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Your Usage This Month</p>
            <p className="text-[11.5px] text-[#9CA3AF]">Each request represents a generated jewellery design render.</p>
          </div>
        </div>

        <div className="flex items-end justify-between mb-3">
          <div>
            <p className="text-[28px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
              {REQUESTS_USED} <span className="text-[16px] font-medium text-[#9CA3AF]">/ {REQUESTS_TOTAL} Requests Used</span>
            </p>
          </div>
          <span className="text-[13px] font-semibold" style={{ color: '#6366F1' }}>{REQUESTS_PCT}%</span>
        </div>

        <div className="relative h-2.5 rounded-full overflow-hidden mb-3" style={{ background: 'rgba(229,231,235,0.7)' }}>
          <div className="absolute left-0 top-0 h-full rounded-full transition-all duration-700"
            style={{ width: `${REQUESTS_PCT}%`, background: 'linear-gradient(90deg, #6366F1, #3B82F6)', boxShadow: '0 0 8px rgba(99,102,241,0.35)' }} />
        </div>

        <div className="flex items-center justify-between">
          <p className="text-[12px] text-[#9CA3AF]">
            <span className="font-semibold text-[#374151]">{REQUESTS_TOTAL - REQUESTS_USED} requests remaining</span>
          </p>
          <p className="text-[12px] text-[#9CA3AF]">Resets on August 12, 2026</p>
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

        <div className="rounded-2xl p-5 mb-5" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.07) 0%, rgba(59,130,246,0.06) 100%)', border: '1px solid rgba(99,102,241,0.12)' }}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-[22px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Professional Plan</p>
              <p className="text-[12.5px] text-[#6B7280] mt-1 max-w-[340px]">Designed for retailers handling frequent custom jewellery design requests.</p>
            </div>
            <div className="text-right flex-shrink-0 ml-4">
              <p className="text-[26px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>$149</p>
              <p className="text-[12px] text-[#9CA3AF]">per month</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-4">
            {['AI-powered jewellery renders', 'Customer approval sharing', 'Manufacturer quotation workflow', 'Smart design detection', 'Secure design storage', 'Retailer analytics dashboard'].map((f) => (
              <div key={f} className="flex items-center gap-2 text-[12px] text-[#374151]">
                <span className="w-3.5 h-3.5 flex items-center justify-center ri-check-line text-[12px] text-[#10B981]"></span>
                {f}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          <div className="rounded-xl p-4" style={innerCardStyle}>
            <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1">Billing Cycle</p>
            <p className="text-[14px] font-semibold text-[#1A1A2E]">Monthly</p>
          </div>
          <div className="rounded-xl p-4" style={innerCardStyle}>
            <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1">Next Billing Date</p>
            <p className="text-[14px] font-semibold text-[#1A1A2E]">May 1, 2026</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowUpgradeModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
            style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}
          >
            <span className="w-4 h-4 flex items-center justify-center ri-arrow-up-circle-line text-[15px]"></span>
            Upgrade Plan
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-all duration-200"
            style={{ background: 'rgba(99,102,241,0.08)', color: '#6366F1', border: '1px solid rgba(99,102,241,0.18)' }}>
            <span className="w-4 h-4 flex items-center justify-center ri-settings-3-line text-[15px]"></span>
            Manage Plan
          </button>
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.10)' }}>
            <span className="ri-pie-chart-2-line text-[16px] text-[#3B82F6] w-4 h-4 flex items-center justify-center"></span>
          </div>
          <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Usage Breakdown</p>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {USAGE_STATS.map((s) => (
            <div key={s.title} className="rounded-2xl p-4 flex flex-col gap-3" style={innerCardStyle}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: s.bg }}>
                <span className={`w-5 h-5 flex items-center justify-center ${s.icon} text-[17px]`} style={{ color: s.color }}></span>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{s.title}</p>
                <p className="text-[22px] font-bold text-[#1A1A2E] mt-0.5" style={{ fontFamily: 'Satoshi, sans-serif' }}>{s.value}</p>
                <p className="text-[11.5px] font-medium mt-0.5" style={{ color: s.color }}>{s.week}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(245,158,11,0.10)' }}>
              <span className="ri-bank-card-line text-[16px] text-[#F59E0B] w-4 h-4 flex items-center justify-center"></span>
            </div>
            <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Billing Details</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          {[
            { label: 'Billing Cycle', value: 'Monthly' },
            { label: 'Next Billing Date', value: 'May 1, 2026' },
            { label: 'Amount Due', value: '$149.00' },
            { label: 'Payment Method', value: 'Visa ending in 4832' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl p-4" style={innerCardStyle}>
              <p className="text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide mb-1">{item.label}</p>
              <p className="text-[13.5px] font-semibold text-[#1A1A2E]">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowPaymentModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-all duration-200"
            style={{ background: 'rgba(245,158,11,0.09)', color: '#B45309', border: '1px solid rgba(245,158,11,0.20)' }}
          >
            <span className="w-4 h-4 flex items-center justify-center ri-bank-card-2-line text-[15px]"></span>
            Update Payment Method
          </button>
          <p className="text-[11.5px] text-[#9CA3AF] flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 flex items-center justify-center ri-lock-line text-[13px]"></span>
            Payments are securely processed.
          </p>
        </div>
      </div>

      <div className="rounded-[20px] p-6" style={cardStyle}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(99,102,241,0.10)' }}>
              <span className="ri-receipt-line text-[16px] text-[#6366F1] w-4 h-4 flex items-center justify-center"></span>
            </div>
            <p className="text-[14px] font-semibold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Billing History</p>
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-[12.5px] font-semibold whitespace-nowrap cursor-pointer transition-all duration-200"
            style={{ background: 'rgba(99,102,241,0.08)', color: '#6366F1', border: '1px solid rgba(99,102,241,0.15)' }}>
            <span className="w-3.5 h-3.5 flex items-center justify-center ri-download-2-line text-[13px]"></span>
            Export All
          </button>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(229,231,235,0.55)' }}>
          <table className="w-full">
            <thead>
              <tr style={{ background: 'rgba(249,250,251,0.90)' }}>
                {['Invoice ID', 'Date', 'Plan', 'Amount', 'Status', ''].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-[#9CA3AF] uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BILLING_HISTORY.map((row, i) => (
                <tr key={row.id} style={{ borderTop: i > 0 ? '1px solid rgba(229,231,235,0.45)' : 'none', background: i % 2 === 0 ? 'rgba(255,255,255,0.6)' : 'rgba(249,250,251,0.5)' }}>
                  <td className="px-4 py-3.5 text-[12.5px] font-semibold text-[#6366F1]">{row.id}</td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#374151]">{row.date}</td>
                  <td className="px-4 py-3.5 text-[12.5px] text-[#374151]">{row.plan}</td>
                  <td className="px-4 py-3.5 text-[12.5px] font-semibold text-[#1A1A2E]">{row.amount}</td>
                  <td className="px-4 py-3.5">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{ background: 'rgba(16,185,129,0.10)', color: '#10B981' }}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button className="flex items-center gap-1.5 text-[12px] font-medium text-[#6B7280] hover:text-[#6366F1] transition-colors cursor-pointer whitespace-nowrap">
                      <span className="w-3.5 h-3.5 flex items-center justify-center ri-file-download-line text-[13px]"></span>
                      PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showUpgradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)' }}>
          <div className="w-full max-w-[820px] rounded-[24px] p-8 max-h-[90vh] overflow-y-auto"
            style={{ background: 'rgba(255,255,255,0.97)', boxShadow: '0 24px 80px rgba(0,0,0,0.18)', border: '1px solid rgba(255,255,255,0.9)' }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[20px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Upgrade Your Plan</h3>
                <p className="text-[13px] text-[#9CA3AF] mt-0.5">Choose the plan that fits your business needs.</p>
              </div>
              <button onClick={() => setShowUpgradeModal(false)} className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-colors hover:bg-black/5">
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

            <div className="grid grid-cols-3 gap-4">
              {PLANS.map((plan) => (
                <div key={plan.id} className="rounded-2xl p-5 flex flex-col"
                  style={plan.current
                    ? { background: 'linear-gradient(135deg, rgba(99,102,241,0.07), rgba(59,130,246,0.06))', border: '2px solid rgba(99,102,241,0.30)' }
                    : { background: 'rgba(249,250,251,0.85)', border: '1px solid rgba(229,231,235,0.55)' }}>
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-[14px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>{plan.name}</p>
                    {plan.current && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold" style={{ background: 'rgba(99,102,241,0.12)', color: '#6366F1' }}>Current</span>
                    )}
                  </div>
                  <div className="mb-3">
                    <span className="text-[26px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>
                      {billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                    </span>
                    {plan.monthlyPrice !== 'Custom' && <span className="text-[12px] text-[#9CA3AF] ml-1">/mo</span>}
                  </div>
                  <p className="text-[11.5px] text-[#6B7280] mb-4 leading-relaxed">{plan.desc}</p>
                  <ul className="flex flex-col gap-2 mb-5 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[11.5px] text-[#374151]">
                        <span className="w-3.5 h-3.5 flex items-center justify-center ri-check-line text-[12px] text-[#10B981] mt-0.5 flex-shrink-0"></span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    disabled={plan.current}
                    className="w-full py-2.5 rounded-xl text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-all duration-200"
                    style={
                      plan.current
                        ? { background: 'rgba(229,231,235,0.7)', color: '#9CA3AF', cursor: 'not-allowed' }
                        : plan.ctaStyle === 'sales'
                        ? { background: 'rgba(30,27,75,0.92)', color: 'white' }
                        : { background: 'linear-gradient(135deg, #6366F1, #3B82F6)', color: 'white', boxShadow: '0 4px 14px rgba(99,102,241,0.25)' }
                    }
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {showPaymentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6" style={{ background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(6px)' }}>
          <div className="w-full max-w-[440px] rounded-[24px] p-8"
            style={{ background: 'rgba(255,255,255,0.97)', boxShadow: '0 24px 80px rgba(0,0,0,0.18)', border: '1px solid rgba(255,255,255,0.9)' }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-[18px] font-bold text-[#1A1A2E]" style={{ fontFamily: 'Satoshi, sans-serif' }}>Update Payment Method</h3>
                <p className="text-[12.5px] text-[#9CA3AF] mt-0.5">Your information is encrypted and secure.</p>
              </div>
              <button onClick={() => setShowPaymentModal(false)} className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer hover:bg-black/5 transition-colors">
                <span className="ri-close-line text-[20px] text-[#6B7280]"></span>
              </button>
            </div>

            <div className="flex flex-col gap-4 mb-6">
              <PaymentField label="Card Number" placeholder="1234 5678 9012 3456" value={paymentForm.card}
                onChange={(v) => setPaymentForm((p) => ({ ...p, card: v }))} icon="ri-bank-card-line" />
              <div className="grid grid-cols-2 gap-3">
                <PaymentField label="Expiry Date" placeholder="MM / YY" value={paymentForm.expiry}
                  onChange={(v) => setPaymentForm((p) => ({ ...p, expiry: v }))} icon="ri-calendar-line" />
                <PaymentField label="CVV" placeholder="•••" value={paymentForm.cvv}
                  onChange={(v) => setPaymentForm((p) => ({ ...p, cvv: v }))} icon="ri-lock-line" />
              </div>
              <PaymentField label="Billing ZIP Code" placeholder="e.g. 10001" value={paymentForm.zip}
                onChange={(v) => setPaymentForm((p) => ({ ...p, zip: v }))} icon="ri-map-pin-line" />
            </div>

            <div className="flex items-center gap-2 mb-5 px-4 py-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.15)' }}>
              <span className="w-4 h-4 flex items-center justify-center ri-shield-check-line text-[15px] text-[#10B981]"></span>
              <p className="text-[11.5px] text-[#059669]">Your payment information is encrypted and secure.</p>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={handleSavePayment}
                className="flex-1 py-2.5 rounded-xl text-[13px] font-semibold text-white whitespace-nowrap cursor-pointer transition-all duration-200"
                style={{ background: 'linear-gradient(135deg, #6366F1, #3B82F6)', boxShadow: '0 4px 14px rgba(99,102,241,0.28)' }}>
                Save Payment Method
              </button>
              <button onClick={() => setShowPaymentModal(false)}
                className="px-5 py-2.5 rounded-xl text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-all duration-200"
                style={{ background: 'rgba(229,231,235,0.6)', color: '#6B7280' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function PaymentField({ label, placeholder, value, onChange, icon }: {
  label: string; placeholder: string; value: string; onChange: (v: string) => void; icon: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold text-[#6B7280] uppercase tracking-wide mb-1.5">{label}</label>
      <div className="relative">
        <span className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center ${icon} text-[15px] text-[#9CA3AF]`}></span>
        <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
          className="w-full pl-10 pr-4 py-3 rounded-xl text-[13.5px] text-[#1A1A2E] outline-none transition-all duration-150"
          style={{ background: 'rgba(249,250,251,0.9)', border: '1.5px solid rgba(229,231,235,0.9)', fontFamily: 'Inter, sans-serif' }}
          onFocus={(e) => { e.currentTarget.style.border = '1.5px solid rgba(99,102,241,0.5)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(99,102,241,0.10)'; }}
          onBlur={(e) => { e.currentTarget.style.border = '1.5px solid rgba(229,231,235,0.9)'; e.currentTarget.style.boxShadow = 'none'; }}
        />
      </div>
    </div>
  );
}

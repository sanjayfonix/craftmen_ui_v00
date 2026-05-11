'use client';

import { useState, useMemo } from 'react';
import { RequestData, ALL_REQUESTS, statusStyles } from '@/lib/requestsData';
import { CUSTOMERS, Customer } from '@/lib/customersData';

interface ShareCustomerModalProps {
  request: RequestData;
  onClose: () => void;
  onStatusChange?: () => void;
}

function getCustomerTag(role: string): { label: string; bg: string; text: string } {
  if (role.includes('VIP') || role.includes('Elite')) return { label: 'VIP', bg: 'rgba(59,130,246,0.10)', text: '#3B82F6' };
  if (role.includes('Premium')) return { label: 'Repeat Client', bg: 'rgba(34,197,94,0.10)', text: '#16A34A' };
  if (role.includes('New')) return { label: 'New', bg: 'rgba(107,114,128,0.10)', text: '#6B7280' };
  if (role.includes('Regular')) return { label: 'Budget', bg: 'rgba(245,158,11,0.10)', text: '#D97706' };
  if (role.includes('Fashion') || role.includes('Wholesale')) return { label: 'Wholesale', bg: 'rgba(139,92,246,0.10)', text: '#7C3AED' };
  return { label: role, bg: 'rgba(107,114,128,0.10)', text: '#6B7280' };
}

export default function ShareCustomerModal({ request, onClose, onStatusChange }: ShareCustomerModalProps) {
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<string[]>([]);
  const [selectedEmailMap, setSelectedEmailMap] = useState<Record<string, string[]>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddNew, setShowAddNew] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    emails: [{ label: '', value: '' }],
    phone: '',
    tags: '',
    notes: '',
  });
  const [newCustomerError, setNewCustomerError] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [localCustomers, setLocalCustomers] = useState<Customer[]>([]);

  const [requireApproval, setRequireApproval] = useState(true);
  const [allowFeedback, setAllowFeedback] = useState(true);
  const [allowRevision, setAllowRevision] = useState(true);

  const allCustomers = useMemo(() => {
    const base = CUSTOMERS.map((c) => ({ ...c }));
    return [...base, ...localCustomers];
  }, [localCustomers]);

  const filteredCustomers = useMemo(() => {
    if (!searchQuery.trim()) return allCustomers;
    const q = searchQuery.toLowerCase();
    return allCustomers.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.emails?.some(
          (e) =>
            e.value.toLowerCase().includes(q) ||
            e.label.toLowerCase().includes(q)
        )
    );
  }, [allCustomers, searchQuery]);

  const toggleCustomer = (id: string) => {
    setSelectedCustomerIds((prev) => {
      const isNowSelected = !prev.includes(id);
      if (isNowSelected) {
        const customer = allCustomers.find((c) => c.id === id);
        const emails =
          customer?.emails?.map((e) => e.value) ||
          (customer?.email ? [customer.email] : []);
        setSelectedEmailMap((map) => ({ ...map, [id]: emails }));
        return [...prev, id];
      } else {
        setSelectedEmailMap((map) => {
          const next = { ...map };
          delete next[id];
          return next;
        });
        return prev.filter((x) => x !== id);
      }
    });
  };

  const toggleEmail = (customerId: string, emailValue: string) => {
    setSelectedEmailMap((prev) => {
      const current = prev[customerId] || [];
      const next = current.includes(emailValue)
        ? current.filter((e) => e !== emailValue)
        : [...current, emailValue];
      return { ...prev, [customerId]: next };
    });
  };

  const handleAddNewCustomer = () => {
    setNewCustomerError('');
    if (!newCustomer.name.trim()) {
      setNewCustomerError('Customer name is required');
      return;
    }
    const validEmails = newCustomer.emails.filter((em) => em.value.trim());
    if (validEmails.length === 0) {
      setNewCustomerError('At least one email is required');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalid = validEmails.find((em) => !emailRegex.test(em.value.trim()));
    if (invalid) {
      setNewCustomerError(`Invalid email: ${invalid.value.trim()}`);
      return;
    }
    const emailString = newCustomer.emails
      .filter((em) => em.value.trim())
      .map((em) => (em.label.trim() ? `${em.value.trim()} (${em.label.trim()})` : em.value.trim()))
      .join(', ');
    const added: Customer = {
      id: `new_${Date.now()}`,
      name: newCustomer.name.trim(),
      initials: newCustomer.name.trim().split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase(),
      avatarColor: '#BFDBFE',
      email: emailString,
      emails: newCustomer.emails.filter((em) => em.value.trim()),
      phone: newCustomer.phone.trim() || '-',
      location: '-',
      role: newCustomer.tags.trim() || 'New Client',
      addedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      totalRequests: 0,
      activeProjects: 0,
      lastInteraction: '-',
      totalSpent: '-',
      status: 'active',
      avatar: '',
      projects: [],
      activity: [],
    };
    setLocalCustomers((prev) => [...prev, added]);
    setSelectedCustomerIds((prev) => [...prev, added.id]);
    setSelectedEmailMap((map) => ({ ...map, [added.id]: added.emails!.map((e) => e.value) }));
    setShowAddNew(false);
    setNewCustomer({ name: '', emails: [{ label: '', value: '' }], phone: '', tags: '', notes: '' });
  };

  const handleSaveDraft = () => {
    onClose();
  };

  const handleSend = () => {
    if (selectedCustomerIds.length === 0) return;
    setSending(true);
    setTimeout(() => {
      const target = ALL_REQUESTS.find((r) => r.id === request.id);
      const primaryCustomer = allCustomers.find((c) => c.id === selectedCustomerIds[0]);
      if (target && primaryCustomer) {
        target.status = 'Sent to Customer';
        const chosenEmails =
          selectedEmailMap[primaryCustomer.id]
            ?.map((val) => {
              const found = primaryCustomer.emails?.find((e) => e.value === val);
              return found
                ? found.label
                  ? `${found.value} (${found.label})`
                  : found.value
                : val;
            })
            .join(', ') || primaryCustomer.email;
        target.customer = {
          name: primaryCustomer.name,
          role: primaryCustomer.role,
          email: chosenEmails,
          phone: primaryCustomer.phone,
          location: primaryCustomer.location,
          avatar: primaryCustomer.avatar,
        };
      }
      onStatusChange?.();
      setSending(false);
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        onClose();
      }, 2200);
    }, 900);
  };

  const isSendDisabled = selectedCustomerIds.length === 0 || sending || selectedCustomerIds.some((id) => ((selectedEmailMap?.[id])?.length ?? 0) === 0);
  const s = statusStyles[request.status] || { bg: 'rgba(107,114,128,0.10)', text: '#6B7280' };

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/25 backdrop-blur-[3px]" onClick={onClose} />
      <div
        className="relative w-full max-w-[800px] mx-6 rounded-[24px] flex flex-col max-h-[92vh]"
        style={{
          backgroundColor: '#FFFFFF',
          boxShadow: '0px 32px 80px rgba(0,0,0,0.16), 0px 6px 24px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.05)',
          animation: 'fadeUp 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-8 pt-7 pb-5 flex-shrink-0">
          <div className="flex items-start justify-between">
            <div>
              <h3
                className="text-[18px] font-semibold text-[#1A1A1A] mb-1"
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                Customer Design Overview
              </h3>
              <p className="text-[13px] text-[#9CA3AF]">
                Preview the design before sharing with customer.
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[#F3F4F6] transition-colors cursor-pointer flex-shrink-0"
            >
              <i className="ri-close-line text-[18px] text-[#9CA3AF]" />
            </button>
          </div>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-8 pb-6">

          {/* Section 2 — Design Summary */}
          <div
            className="rounded-[18px] p-5 mb-5"
            style={{
              background: '#FAFAF8',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="text-[15px] font-semibold text-[#1A1A1A]"
                  style={{ fontFamily: 'Satoshi, sans-serif' }}
                >
                  {request.id} — {request.type}
                </span>
                <span
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                  style={{ backgroundColor: s.bg, color: s.text }}
                >
                  {request.status}
                </span>
              </div>
              <span className="text-[12px] text-[#9CA3AF]">{request.type}</span>
            </div>
          </div>

          {/* Section 3 — Render Preview */}
          <div
            className="rounded-[18px] p-5 mb-5"
            style={{
              background: '#FAFAF8',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            <div className="grid grid-cols-[1fr_130px] gap-4">
              {/* LEFT: Large primary render */}
              <div
                className="rounded-[16px] overflow-hidden ring-1 ring-black/[0.06]"
                style={{ height: '320px' }}
              >
                <img
                  src={request.mainImage}
                  alt={request.type}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* RIGHT: 3 stacked angle cards */}
              <div className="flex flex-col gap-2.5" style={{ height: '320px' }}>
                {request.angles.map((angle) => (
                  <div
                    key={angle.id}
                    className="relative rounded-[12px] overflow-hidden flex-1 group"
                    style={{
                      border: '1px solid rgba(0,0,0,0.04)',
                      boxShadow: '0px 2px 8px rgba(0,0,0,0.04)',
                    }}
                  >
                    <img
                      src={angle.image}
                      alt={angle.label}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 px-2.5 py-1.5 bg-gradient-to-t from-black/30 to-transparent">
                      <span className="text-[10px] font-medium text-white">
                        {angle.label}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 4 — Message for Customer */}
          <div className="mb-5">
            <label
              className="block text-[14px] font-semibold text-[#1A1A1A] mb-2.5"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              Message for Customer
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add approval instructions or notes…"
              rows={4}
              className="w-full px-4 py-3 rounded-[14px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none resize-none"
              style={{
                backgroundColor: '#F7F6F3',
                border: '1px solid rgba(0,0,0,0.06)',
                fontFamily: 'Inter, sans-serif',
              }}
            />
          </div>

          {/* Section 6 — Customer Selection */}
          <div className="mb-5">
            <h4
              className="text-[14px] font-semibold text-[#1A1A1A] mb-3"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              Select Customers
            </h4>

            {/* Search */}
            <div className="relative mb-3">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <i className="ri-search-line text-[14px] text-[#BDBDBD]"></i>
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-10 pr-4 py-3 rounded-[14px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                style={{
                  backgroundColor: '#F7F6F3',
                  border: '1px solid rgba(0,0,0,0.06)',
                  fontFamily: 'Inter, sans-serif',
                }}
              />
            </div>

            {/* Customer list */}
            <div className="flex flex-col gap-2 mb-3 max-h-[240px] overflow-y-auto pr-0.5">
              {filteredCustomers.length === 0 && (
                <div className="py-8 text-center">
                  <p className="text-[13px] text-[#9CA3AF]">No customers found</p>
                </div>
              )}
              {filteredCustomers.map((customer) => {
                const isSelected = selectedCustomerIds.includes(customer.id);
                const tag = getCustomerTag(customer.role);
                const hasMultipleEmails = (customer.emails?.length ?? 0) > 1;
                const selectedEmails = selectedEmailMap[customer.id] || [];
                return (
                  <div key={customer.id} className="flex flex-col">
                    <button
                      onClick={() => toggleCustomer(customer.id)}
                      className={`w-full flex items-center gap-3.5 p-3.5 rounded-[14px] text-left transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 border border-blue-100'
                          : 'bg-[#FAFAF8] border border-transparent hover:border-black/[0.05]'
                      }`}
                    >
                      <div className="relative flex-shrink-0">
                        {customer.avatar ? (
                          <img
                            src={customer.avatar}
                            alt={customer.name}
                            className="w-10 h-10 rounded-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-10 h-10 rounded-full flex items-center justify-center text-[13px] font-bold text-white"
                            style={{ backgroundColor: customer.avatarColor || '#3B82F6' }}
                          >
                            {customer.initials}
                          </div>
                        )}
                        {isSelected && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-[#3B82F6] flex items-center justify-center border-[2.5px] border-white">
                            <i className="ri-check-line text-[10px] text-white" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <p className="text-[13.5px] font-medium text-[#1A1A1A] truncate">
                            {customer.name}
                          </p>
                          <span
                            className="text-[10px] font-medium px-1.5 py-0.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: tag.bg, color: tag.text }}
                          >
                            {tag.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-[#9CA3AF]">
                          <span className="truncate">
                            {customer.emails && customer.emails.length > 0
                              ? `${customer.emails.length} email${customer.emails.length > 1 ? 's' : ''}`
                              : customer.email}
                          </span>
                          {customer.phone !== '-' && (
                            <>
                              <span className="w-1 h-1 rounded-full bg-[#D1D5DB] flex-shrink-0" />
                              <span className="truncate">{customer.phone}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </button>

                    {isSelected && hasMultipleEmails && (
                      <div className="ml-[54px] mt-1.5 mb-1 flex flex-col gap-1.5">
                        {customer.emails && customer.emails.map((em) => {
                          const emailSelected = selectedEmails.includes(em.value);
                          return (
                            <label
                              key={em.value}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-[10px] cursor-pointer select-none transition-colors"
                              style={{
                                backgroundColor: emailSelected
                                  ? 'rgba(59,130,246,0.06)'
                                  : 'transparent',
                                border: emailSelected
                                  ? '1px solid rgba(59,130,246,0.12)'
                                  : '1px solid transparent',
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleEmail(customer.id, em.value);
                              }}
                            >
                              <div
                                className={`w-[16px] h-[16px] rounded-[5px] flex items-center justify-center flex-shrink-0 transition-colors ${
                                  emailSelected
                                    ? 'bg-[#3B82F6]'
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

            {/* Add New Customer */}
            {!showAddNew ? (
              <button
                onClick={() => setShowAddNew(true)}
                className="flex items-center gap-1.5 text-[13px] font-medium text-[#3B82F6] hover:text-blue-600 transition-colors cursor-pointer"
              >
                <span className="w-5 h-5 flex items-center justify-center rounded-full bg-blue-50">
                  <i className="ri-add-line text-[14px]" />
                </span>
                Add New Customer
              </button>
            ) : (
              <div
                className="rounded-[16px] p-5"
                style={{
                  backgroundColor: '#F7F6F3',
                  border: '1px solid rgba(0,0,0,0.05)',
                }}
              >
                <div className="flex items-center justify-between mb-3.5">
                  <p className="text-[13.5px] font-semibold text-[#1A1A1A]">New Customer</p>
                  <button
                    onClick={() => { setShowAddNew(false); setNewCustomerError(''); }}
                    className="text-[12px] text-[#9CA3AF] hover:text-[#6B7280] cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
                <div className="flex flex-col gap-3 mb-3.5">
                  <input
                    type="text"
                    value={newCustomer.name}
                    onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })}
                    placeholder="Customer Name *"
                    className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(0,0,0,0.06)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  />

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <label className="text-[12px] font-semibold text-[#374151]">Email Addresses</label>
                      <button
                        type="button"
                        onClick={() =>
                          setNewCustomer({
                            ...newCustomer,
                            emails: [...newCustomer.emails, { label: '', value: '' }],
                          })
                        }
                        className="text-[11px] font-medium text-[#3B82F6] hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        + Add another
                      </button>
                    </div>
                    {newCustomer.emails.map((em, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={em.label}
                          onChange={(e) => {
                            const next = [...newCustomer.emails];
                            next[idx] = { ...next[idx], label: e.target.value };
                            setNewCustomer({ ...newCustomer, emails: next });
                          }}
                          placeholder="Label (e.g. Work)"
                          className="w-[140px] flex-shrink-0 px-3 py-2.5 rounded-[10px] text-[12px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                          style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid rgba(0,0,0,0.06)',
                            fontFamily: 'Inter, sans-serif',
                          }}
                        />
                        <input
                          type="email"
                          value={em.value}
                          onChange={(e) => {
                            const next = [...newCustomer.emails];
                            next[idx] = { ...next[idx], value: e.target.value };
                            setNewCustomer({ ...newCustomer, emails: next });
                          }}
                          placeholder="Email address *"
                          className="flex-1 px-4 py-2.5 rounded-[10px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                          style={{
                            backgroundColor: '#FFFFFF',
                            border: '1px solid rgba(0,0,0,0.06)',
                            fontFamily: 'Inter, sans-serif',
                          }}
                        />
                        {newCustomer.emails.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = newCustomer.emails.filter((_, i) => i !== idx);
                              setNewCustomer({ ...newCustomer, emails: next });
                            }}
                            className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors cursor-pointer flex-shrink-0"
                          >
                            <i className="ri-close-line text-[14px] text-[#9CA3AF] hover:text-red-500" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={newCustomer.phone}
                    onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })}
                    placeholder="Phone Number (optional)"
                    className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(0,0,0,0.06)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  />
                  <input
                    type="text"
                    value={newCustomer.tags}
                    onChange={(e) => setNewCustomer({ ...newCustomer, tags: e.target.value })}
                    placeholder="Tags (optional)"
                    className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(0,0,0,0.06)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  />
                  <textarea
                    value={newCustomer.notes}
                    onChange={(e) => setNewCustomer({ ...newCustomer, notes: e.target.value })}
                    placeholder="Notes (optional)"
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-[12px] text-[13px] text-[#1A1A1A] placeholder:text-[#C4C4C4] outline-none resize-none"
                    style={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid rgba(0,0,0,0.06)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  />
                </div>
                {newCustomerError && (
                  <p className="text-[12px] text-[#DC2626] mb-2">{newCustomerError}</p>
                )}
                <button
                  onClick={handleAddNewCustomer}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-[12px] text-[13px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap hover:opacity-90"
                  style={{ backgroundColor: '#3B82F6' }}
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-user-add-line text-[14px]" />
                  </span>
                  Add & Select Customer
                </button>
              </div>
            )}
          </div>

          {/* Section 7 — Approval Settings */}
          <div
            className="rounded-[16px] p-4 mb-2 flex items-center gap-6 flex-wrap"
            style={{
              background: '#FAFAF8',
              border: '1px solid rgba(0,0,0,0.04)',
            }}
          >
            {[
              { label: 'Require Approval', value: requireApproval, set: setRequireApproval },
              { label: 'Allow Feedback', value: allowFeedback, set: setAllowFeedback },
              { label: 'Allow Revision Request', value: allowRevision, set: setAllowRevision },
            ].map((t) => (
              <label
                key={t.label}
                className="flex items-center gap-2.5 cursor-pointer select-none"
              >
                <div
                  className={`w-8 h-[18px] rounded-full transition-colors duration-200 relative flex-shrink-0 ${
                    t.value ? 'bg-[#3B82F6]' : 'bg-[#E5E7EB]'
                  }`}
                  onClick={() => t.set(!t.value)}
                >
                  <div
                    className={`absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white transition-transform duration-200 ${
                      t.value ? 'translate-x-[15px]' : 'translate-x-[2px]'
                    }`}
                  />
                </div>
                <span className="text-[12.5px] text-[#374151] font-medium">
                  {t.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Section 8 — Footer */}
        <div className="px-8 pb-7 pt-4 flex-shrink-0 flex items-center justify-between border-t border-[#F0EEEB]">
          <button
            onClick={handleSaveDraft}
            className="flex items-center gap-2 text-[13.5px] font-medium text-[#9CA3AF] hover:text-[#6B7280] transition-colors cursor-pointer"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-draft-line text-[14px]" />
            </span>
            Save Draft
          </button>
          <button
            onClick={handleSend}
            disabled={isSendDisabled}
            className="flex items-center gap-2 px-6 py-3 rounded-[12px] text-[13.5px] font-semibold text-white transition-all cursor-pointer whitespace-nowrap disabled:opacity-40"
            style={{ backgroundColor: '#3B82F6' }}
          >
            {sending ? (
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-loader-4-line text-[15px] animate-spin" />
              </span>
            ) : (
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-send-plane-line text-[14px]" />
              </span>
            )}
            {sending ? 'Sending...' : 'Send to Customer'}
          </button>
        </div>

        {/* Toast */}
        {showToast && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10">
            <div
              className="flex items-center gap-2.5 px-5 py-3 rounded-[14px] text-[13.5px] font-medium text-white"
              style={{
                backgroundColor: '#16A34A',
                boxShadow: '0px 6px 24px rgba(22,163,74,0.30)',
                animation: 'fadeUp 180ms ease forwards',
              }}
            >
              <span className="w-5 h-5 flex items-center justify-center rounded-full bg-white/20">
                <i className="ri-check-line text-[14px] text-white" />
              </span>
              Design shared with customer successfully
            </div>
          </div>
        )}

        <style jsx>{`
          @keyframes fadeUp {
            from { transform: translateY(8px); opacity: 0.7; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
}
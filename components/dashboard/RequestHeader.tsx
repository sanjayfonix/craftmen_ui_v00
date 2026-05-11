'use client';

import { useState } from 'react';

export default function RequestHeader() {
  const [search, setSearch] = useState('');

  return (
    <div className="flex items-center justify-between mb-4">
      <h2
        className="text-[18px] font-semibold text-[#1A1A1A]"
        style={{ fontFamily: 'Satoshi, sans-serif' }}
      >
        Recent Requests
      </h2>

      <div className="relative">
        <span className="w-4 h-4 flex items-center justify-center ri-search-line text-[#BDBDBD] absolute left-3 top-1/2 -translate-y-1/2 text-[15px] pointer-events-none"></span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or request..."
          className="pl-9 pr-4 py-2 rounded-full bg-white text-[13px] text-[#1A1A1A] placeholder:text-[#BDBDBD] outline-none w-64 shadow-[0_1px_6px_rgba(0,0,0,0.05)]"
          style={{ fontFamily: 'Inter, sans-serif' }}
        />
      </div>
    </div>
  );
}
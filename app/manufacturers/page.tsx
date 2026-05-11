'use client';

import { useState } from 'react';
import TopBar from '@/components/TopBar';
import ManufacturerListPanel from './ManufacturerListPanel';
import ManufacturerHeader from './ManufacturerHeader';
import SentRequests from './SentRequests';
import ProductionTimeline from './ProductionTimeline';
import { MANUFACTURERS, Manufacturer, ManufacturerRequest } from '@/lib/manufacturersData';

export default function ManufacturersPage() {
  const [manufacturers, setManufacturers] = useState<Manufacturer[]>(MANUFACTURERS);
  const [selectedManufacturer, setSelectedManufacturer] = useState<Manufacturer>(MANUFACTURERS[0]);
  const [selectedRequest, setSelectedRequest] = useState<ManufacturerRequest>(MANUFACTURERS[0].requests[0]);

  const handleSelectManufacturer = (m: Manufacturer) => {
    setSelectedManufacturer(m);
    setSelectedRequest(m.requests[0]);
  };

  const handleAddManufacturer = (m: Manufacturer) => {
    setManufacturers((prev) => [...prev, m]);
    setSelectedManufacturer(m);
    setSelectedRequest(m.requests[0]);
  };

  const handleEditManufacturer = (updated: Manufacturer) => {
    setManufacturers((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setSelectedManufacturer(updated);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F0F2F4' }}>
      <TopBar />

      <div className="px-6 pb-8 pt-5">
        <div className="flex gap-5" style={{ height: 'calc(100vh - 120px)' }}>

          <div
            className="w-[280px] flex-shrink-0 rounded-[20px] p-4 flex flex-col"
            style={{
              backgroundColor: '#FFFFFF',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              height: '100%',
              overflow: 'hidden',
            }}
          >
            <ManufacturerListPanel
              manufacturers={manufacturers}
              selectedId={selectedManufacturer.id}
              onSelect={handleSelectManufacturer}
              onAdd={handleAddManufacturer}
            />
          </div>

          <div
            className="flex-1 min-w-0 overflow-y-auto rounded-[20px] px-6 py-6"
            style={{
              background: 'linear-gradient(160deg, #FDF9F5 0%, #F7F4F0 40%, #F5F1EC 100%)',
              boxShadow: '0px 4px 20px rgba(0,0,0,0.04), 0px 1px 4px rgba(0,0,0,0.03)',
              scrollbarWidth: 'none',
            }}
          >
            <ManufacturerHeader manufacturer={selectedManufacturer} onEdit={handleEditManufacturer} />

            <div className="flex gap-5">
              <div className="w-[340px] flex-shrink-0">
                <SentRequests
                  requests={selectedManufacturer.requests}
                  selectedId={selectedRequest.id}
                  onSelect={setSelectedRequest}
                />
              </div>
              <div className="flex-1 min-w-0">
                <ProductionTimeline request={selectedRequest} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

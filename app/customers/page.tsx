'use client';

import { useState, useMemo } from 'react';
import TopBar from '@/components/TopBar';
import CustomerListPanel from './CustomerListPanel';
import CustomerHeader from './CustomerHeader';
import CustomerInsights from './CustomerInsights';
import LinkedProjects from './LinkedProjects';
import ActivityTimeline from './ActivityTimeline';
import { CUSTOMERS, Customer } from '@/lib/customersData';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(CUSTOMERS);
  const [activeId, setActiveId] = useState(CUSTOMERS[0].id);
  const [activeProjectId, setActiveProjectId] = useState(CUSTOMERS[0].projects[0]?.id ?? '');

  const customer = useMemo(
    () => customers.find((c) => c.id === activeId) ?? customers[0],
    [activeId, customers]
  );

  const handleSelectCustomer = (id: string) => {
    setActiveId(id);
    const found = customers.find((c) => c.id === id);
    if (found && found.projects.length > 0) {
      setActiveProjectId(found.projects[0].id);
    } else {
      setActiveProjectId('');
    }
  };

  const handleAddCustomer = (newCustomer: Customer) => {
    setCustomers((prev) => [...prev, newCustomer]);
  };

  const handleEditCustomer = (updatedCustomer: Customer) => {
    setCustomers((prev) => prev.map((c) => (c.id === updatedCustomer.id ? updatedCustomer : c)));
  };

  const activeProject = useMemo(
    () => customer.projects.find((p) => p.id === activeProjectId) ?? customer.projects[0],
    [customer, activeProjectId]
  );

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
            }}
          >
            <CustomerListPanel 
              activeId={activeId} 
              onSelect={handleSelectCustomer} 
              customers={customers}
              onAdd={handleAddCustomer}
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
            <CustomerHeader customer={customer} onEdit={handleEditCustomer} />
            <CustomerInsights customer={customer} />

            <div className="grid grid-cols-[1fr_340px] gap-5">
              <LinkedProjects
                customer={customer}
                activeProjectId={activeProject?.id ?? ''}
                onSelectProject={setActiveProjectId}
              />
              <ActivityTimeline
                activity={activeProject?.activity ?? customer.activity}
                projectId={activeProject?.id ?? ''}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
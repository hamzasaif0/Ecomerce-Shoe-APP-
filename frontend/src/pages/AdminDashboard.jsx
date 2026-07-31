import React, { useState } from 'react';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { OverviewPanel } from '../components/admin/OverviewPanel';
import { ProductsPanel } from '../components/admin/ProductsPanel';
import { OrdersPanel } from '../components/admin/OrdersPanel';
import { UsersPanel } from '../components/admin/UsersPanel';
import { MessagesPanel } from '../components/admin/MessagesPanel';
import '../components/admin/style/admin.css';

export const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="admin-layout">
      <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="admin-content">
        {activeTab === 'overview' && <OverviewPanel setActiveTab={setActiveTab} />}
        {activeTab === 'products' && <ProductsPanel />}
        {activeTab === 'orders' && <OrdersPanel />}
        {activeTab === 'users' && <UsersPanel />}
        {activeTab === 'messages' && <MessagesPanel />}
      </main>
    </div>
  );
};

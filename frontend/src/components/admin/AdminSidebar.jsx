import React from 'react';
import { Link } from 'react-router-dom';

const TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'products', label: 'Products' },
  { key: 'orders', label: 'Orders' },
  { key: 'users', label: 'Users' },
  { key: 'messages', label: 'Messages' },
];

export const AdminSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="admin-sidebar">
      <h2>NIKE ADMIN</h2>
      <nav>
        {TABS.map((tab) => (
          <button
            key={tab.key}
            className={activeTab === tab.key ? 'active' : ''}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <Link className="back-to-store" to="/">&larr; Back to store</Link>
    </aside>
  );
};

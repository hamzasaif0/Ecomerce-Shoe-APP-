import React, { useEffect, useState } from 'react';
import { fetchProducts } from '../../api/productApi';
import { fetchAllOrders } from '../../api/orderApi';
import { fetchAllUsers } from '../../api/userApi';
import { fetchContactMessages } from '../../api/contactApi';

export const OverviewPanel = ({ setActiveTab }) => {
  const [stats, setStats] = useState({
    products: null,
    orders: null,
    users: null,
    messages: null,
    revenue: null,
    pendingOrders: null,
  });
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const [productsData, ordersData, usersData, messagesData] = await Promise.all([
          fetchProducts({ limit: 1 }),
          fetchAllOrders({ limit: 50 }),
          fetchAllUsers({ limit: 1 }),
          fetchContactMessages(),
        ]);

        const revenue = ordersData.orders
          .filter((o) => o.isPaid)
          .reduce((sum, o) => sum + o.totalPrice, 0);
        const pendingOrders = ordersData.orders.filter((o) => o.status === 'Pending').length;

        setStats({
          products: productsData.total,
          orders: ordersData.total,
          users: usersData.total,
          messages: messagesData.count,
          revenue,
          pendingOrders,
        });

        setRecentOrders(ordersData.orders.slice(0, 5));
      } catch (err) {
        console.error(err);
      }
    })();
  }, []);

  return (
    <div>
      <h1>Dashboard Overview</h1>
      <p className="admin-subtitle">A quick snapshot of your store's activity.</p>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="label">Total Products</div>
          <div className="value">{stats.products ?? '—'}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Total Orders</div>
          <div className="value">{stats.orders ?? '—'}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Pending Orders</div>
          <div className="value">{stats.pendingOrders ?? '—'}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Registered Users</div>
          <div className="value">{stats.users ?? '—'}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Revenue (paid orders)</div>
          <div className="value">${stats.revenue?.toFixed(2) ?? '—'}</div>
        </div>
        <div className="admin-stat-card">
          <div className="label">Contact Messages</div>
          <div className="value">{stats.messages ?? '—'}</div>
        </div>
      </div>

      <h1 style={{ fontSize: '1.2rem' }}>Recent Orders</h1>
      <div className="admin-table-wrapper" style={{ marginBottom: '24px' }}>
        {recentOrders.length === 0 ? (
          <div className="admin-empty">No orders yet.</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6).toUpperCase()}</td>
                  <td>{order.user ? `${order.user.firstName || ''} ${order.user.lastName || ''}`.trim() : 'Guest'}</td>
                  <td>${order.totalPrice?.toFixed(2)}</td>
                  <td><span className={`status-badge status-${order.status}`}>{order.status}</span></td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <button className="admin-btn" onClick={() => setActiveTab('products')}>Manage Products &rarr;</button>
      {' '}
      <button className="admin-btn secondary" onClick={() => setActiveTab('orders')}>View All Orders &rarr;</button>
    </div>
  );
};

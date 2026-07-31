import React, { useEffect, useState } from 'react';
import { fetchAllOrders, updateOrderStatus } from '../../api/orderApi';

const STATUS_OPTIONS = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export const OrdersPanel = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchAllOrders({ limit: 200 });
      setOrders(data.orders);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (order, status) => {
    setUpdatingId(order._id);
    try {
      await updateOrderStatus(order._id, { status });
      setOrders((prev) =>
        prev.map((o) => (o._id === order._id ? { ...o, status, isDelivered: status === 'Delivered' } : o))
      );
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update order status');
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div>
      <h1>Orders</h1>
      <p className="admin-subtitle">Track and update every order placed in the store.</p>

      <div className="admin-table-wrapper">
        {loading ? (
          <div className="admin-empty">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="admin-empty">No orders yet.</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Status</th>
                <th>Placed On</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6).toUpperCase()}</td>
                  <td>
                    {order.user ? `${order.user.firstName || ''} ${order.user.lastName || ''}`.trim() : 'Guest'}
                    <br />
                    <small style={{ color: '#888' }}>{order.user?.email}</small>
                  </td>
                  <td>{order.orderItems?.length || 0} item(s)</td>
                  <td>${order.totalPrice?.toFixed(2)}</td>
                  <td>
                    <span className={`status-badge ${order.isPaid ? 'status-Delivered' : 'status-Pending'}`}>
                      {order.isPaid ? 'Paid' : 'Unpaid'}
                    </span>
                  </td>
                  <td>
                    <select
                      value={order.status}
                      disabled={updatingId === order._id}
                      onChange={(e) => handleStatusChange(order, e.target.value)}
                      style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #ddd' }}
                    >
                      {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

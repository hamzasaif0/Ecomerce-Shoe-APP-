import React, { useEffect, useState } from 'react';
import { fetchContactMessages, updateContactStatus, deleteContactMessage } from '../../api/contactApi';

export const MessagesPanel = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const data = await fetchContactMessages();
      setMessages(data.messages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleStatusChange = async (msg, status) => {
    try {
      await updateContactStatus(msg._id, status);
      setMessages((prev) => prev.map((m) => (m._id === msg._id ? { ...m, status } : m)));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update message');
    }
  };

  const handleDelete = async (msg) => {
    if (!window.confirm('Delete this message?')) return;
    try {
      await deleteContactMessage(msg._id);
      setMessages((prev) => prev.filter((m) => m._id !== msg._id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete message');
    }
  };

  return (
    <div>
      <h1>Contact Messages</h1>
      <p className="admin-subtitle">Messages submitted through the Contact Us page.</p>

      <div className="admin-table-wrapper">
        {loading ? (
          <div className="admin-empty">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="admin-empty">No messages yet.</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Status</th>
                <th>Received</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg._id}>
                  <td>{msg.name}</td>
                  <td>{msg.email}</td>
                  <td style={{ maxWidth: '320px', whiteSpace: 'normal' }}>{msg.message}</td>
                  <td>
                    <select
                      value={msg.status}
                      onChange={(e) => handleStatusChange(msg, e.target.value)}
                      style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #ddd' }}
                    >
                      <option value="New">New</option>
                      <option value="Read">Read</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>
                  <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="admin-row-actions">
                      <button className="delete" onClick={() => handleDelete(msg)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

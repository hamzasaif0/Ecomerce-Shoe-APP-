import React, { useEffect, useState } from 'react';
import { fetchAllUsers, updateUser, deleteUser } from '../../api/userApi';
import AuthContext from '../../store/AuthContext';
import { useContext } from 'react';

export const UsersPanel = () => {
  const { user: currentUser } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await fetchAllUsers({ limit: 200 });
      setUsers(data.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleToggle = async (userToUpdate) => {
    const newRole = userToUpdate.role === 'admin' ? 'user' : 'admin';
    setBusyId(userToUpdate.id);
    try {
      await updateUser(userToUpdate.id, { role: newRole });
      setUsers((prev) => prev.map((u) => (u.id === userToUpdate.id ? { ...u, role: newRole } : u)));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update role');
    } finally {
      setBusyId(null);
    }
  };

  const handleActiveToggle = async (userToUpdate) => {
    setBusyId(userToUpdate.id);
    try {
      const newActive = userToUpdate.isActive === false ? true : false;
      await updateUser(userToUpdate.id, { isActive: newActive });
      setUsers((prev) => prev.map((u) => (u.id === userToUpdate.id ? { ...u, isActive: newActive } : u)));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (userToDelete) => {
    if (userToDelete.id === currentUser.id) {
      alert("You can't delete your own account while logged in.");
      return;
    }
    if (!window.confirm(`Delete user "${userToDelete.email}"? This cannot be undone.`)) return;
    try {
      await deleteUser(userToDelete.id);
      setUsers((prev) => prev.filter((u) => u.id !== userToDelete.id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    }
  };

  return (
    <div>
      <h1>Users</h1>
      <p className="admin-subtitle">Manage customer accounts and admin access.</p>

      <div className="admin-table-wrapper">
        {loading ? (
          <div className="admin-empty">Loading users...</div>
        ) : users.length === 0 ? (
          <div className="admin-empty">No users found.</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className={`status-badge ${u.role === 'admin' ? 'status-Delivered' : 'status-Processing'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${u.isActive === false ? 'status-Cancelled' : 'status-Delivered'}`}>
                      {u.isActive === false ? 'Deactivated' : 'Active'}
                    </span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="admin-row-actions">
                      <button className="edit" disabled={busyId === u.id} onClick={() => handleRoleToggle(u)}>
                        {u.role === 'admin' ? 'Revoke Admin' : 'Make Admin'}
                      </button>
                      <button className="edit" disabled={busyId === u.id} onClick={() => handleActiveToggle(u)}>
                        {u.isActive === false ? 'Activate' : 'Deactivate'}
                      </button>
                      <button className="delete" onClick={() => handleDelete(u)}>Delete</button>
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

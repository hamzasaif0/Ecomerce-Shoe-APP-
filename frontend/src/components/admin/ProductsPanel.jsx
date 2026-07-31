import React, { useEffect, useState } from 'react';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../../api/productApi';

const STYLE_OPTIONS = [
  'Running', 'Casual', 'Street', 'Football', 'Jordan', 'LifeStyle',
  'BasketBall', 'Training and Gym', 'Walking', 'BaseBall', 'Golf',
  'Boots', 'Sandals and slider', 'Lacrosse',
];

const emptyForm = {
  name: '',
  price: '',
  style: 'LifeStyle',
  category: 'Unisex',
  imgurl: '',
  description: '',
  isFeatured: false,
  isActive: true,
};

export const ProductsPanel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadProducts = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts({ keyword: search || undefined, limit: 200 });
      setProducts(data.products);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadProducts, 300); // debounce search
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const openAddModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setShowModal(true);
  };

  const openEditModal = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name || '',
      price: product.price || '',
      style: product.style || 'LifeStyle',
      category: product.category || 'Unisex',
      imgurl: product.imgurl || '',
      description: product.description || '',
      isFeatured: !!product.isFeatured,
      isActive: product.isActive !== false,
    });
    setError('');
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.price || !form.imgurl) {
      setError('Name, price and image URL are required.');
      return;
    }

    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editingId) {
        await updateProduct(editingId, payload);
      } else {
        await createProduct(payload);
      }
      setShowModal(false);
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    try {
      await deleteProduct(product._id);
      setProducts((prev) => prev.filter((p) => p._id !== product._id));
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete product');
    }
  };

  return (
    <div>
      <h1>Products</h1>
      <p className="admin-subtitle">Manage your entire shoe inventory — add, edit, or remove products.</p>

      <div className="admin-toolbar">
        <input
          className="admin-search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="admin-btn" onClick={openAddModal}>+ Add Product</button>
      </div>

      <div className="admin-table-wrapper">
        {loading ? (
          <div className="admin-empty">Loading products...</div>
        ) : products.length === 0 ? (
          <div className="admin-empty">No products found.</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>Style</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td><img className="thumb" src={product.imgurl} alt={product.name} /></td>
                  <td>{product.name}</td>
                  <td>{product.style}</td>
                  <td>${product.price}</td>
                  <td>{product.totalStock ?? 0}</td>
                  <td>{product.rating ? product.rating.toFixed(1) : '—'} ({product.numReviews || 0})</td>
                  <td>
                    <span className={`status-badge ${product.isActive ? 'status-Delivered' : 'status-Cancelled'}`}>
                      {product.isActive ? 'Active' : 'Hidden'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-row-actions">
                      <button className="edit" onClick={() => openEditModal(product)}>Edit</button>
                      <button className="delete" onClick={() => handleDelete(product)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="admin-modal-backdrop" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleSave}>
              <div className="admin-form-group">
                <label>Product Name *</label>
                <input name="name" value={form.name} onChange={handleChange} required />
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Price ($) *</label>
                  <input name="price" type="number" min="0" step="0.01" value={form.price} onChange={handleChange} required />
                </div>
                <div className="admin-form-group">
                  <label>Style *</label>
                  <select name="style" value={form.style} onChange={handleChange}>
                    {STYLE_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Category</label>
                  <select name="category" value={form.category} onChange={handleChange}>
                    <option value="Men">Men</option>
                    <option value="Women">Women</option>
                    <option value="Kids">Kids</option>
                    <option value="Unisex">Unisex</option>
                  </select>
                </div>
                <div className="admin-form-group">
                  <label>Image URL *</label>
                  <input name="imgurl" value={form.imgurl} onChange={handleChange} required />
                </div>
              </div>

              <div className="admin-form-group">
                <label>Description</label>
                <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} id="isFeatured" style={{ width: 'auto' }} />
                  <label htmlFor="isFeatured" style={{ marginBottom: 0 }}>Featured on homepage</label>
                </div>
                <div className="admin-form-group" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input type="checkbox" name="isActive" checked={form.isActive} onChange={handleChange} id="isActive" style={{ width: 'auto' }} />
                  <label htmlFor="isActive" style={{ marginBottom: 0 }}>Visible in store</label>
                </div>
              </div>

              {error && <p className="admin-error-text">{error}</p>}

              <div className="admin-modal-actions">
                <button type="button" className="admin-btn secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="admin-btn" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

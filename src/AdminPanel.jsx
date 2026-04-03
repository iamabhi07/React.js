import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Headers from './Headers';
import Footer from './Footer';

const AdminPanel = () => {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [users, setUsers] = useState([]);
    const [activeTab, setActiveTab] = useState('products');
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [formData, setFormData] = useState({
        name: '', sub_heading: '', description: '', price: '', image_url: ''
    });

    const token = localStorage.getItem('token');
    const authConfig = { headers: { Authorization: `Bearer ${token}` } };

    useEffect(() => {
        fetchProducts();
        fetchOrders();
        fetchUsers();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products');
            setProducts(res.data);
        } catch (err) { console.error('Fetch products failed', err); }
    };

    const fetchOrders = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/orders', authConfig);
            setOrders(res.data);
        } catch (err) { console.error('Fetch orders failed', err); }
    };

    const fetchUsers = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/admin/users', authConfig);
            setUsers(res.data);
        } catch (err) { console.error('Fetch users failed', err); }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setSelectedFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Use FormData for file uploads
        const data = new FormData();
        data.append('name', formData.name);
        data.append('sub_heading', formData.sub_heading);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('image_url', formData.image_url); // Fallback image name if no new file
        if (selectedFile) {
            data.append('image', selectedFile);
        }

        const multipartConfig = {
            headers: { 
                Authorization: `Bearer ${token}`
            }
        };

        try {
            if (editingProduct) {
                await axios.put(`http://localhost:5000/api/admin/products/${editingProduct.id}`, data, multipartConfig);
            } else {
                await axios.post('http://localhost:5000/api/admin/products', data, multipartConfig);
            }
            setShowForm(false);
            setEditingProduct(null);
            setSelectedFile(null);
            setFormData({ name: '', sub_heading: '', description: '', price: '', image_url: '' });
            fetchProducts();
            alert('Product saved successfully!');
        } catch (err) {
            alert('Operation failed. Check if you selected a valid image.');
        }
    };

    const deleteProduct = async (id) => {
        if (window.confirm('Delete this product?')) {
            try {
                await axios.delete(`http://localhost:5000/api/admin/products/${id}`, authConfig);
                fetchProducts();
            } catch (err) { alert('Delete failed'); }
        }
    };

    const toggleUserRole = async (userId, currentRole) => {
        const newRole = currentRole === 'admin' ? 'user' : 'admin';
        if (window.confirm(`Change this user to ${newRole}?`)) {
            try {
                await axios.put(`http://localhost:5000/api/admin/users/${userId}/role`, { role: newRole }, authConfig);
                fetchUsers();
                alert('Role updated successfully!');
            } catch (err) { alert(err.response?.data?.message || 'Update failed'); }
        }
    };

    const startEdit = (product) => {
        setEditingProduct(product);
        setFormData(product);
        setSelectedFile(null);
        setShowForm(true);
    };

    return (
        <div className="admin-panel">
            <Headers />
            <section className="page-section cta my-5">
                <div className="container">
                    <div className="cta-inner bg-faded rounded p-5">
                        <h2 className="section-heading mb-4 text-center">
                            <span className="section-heading-upper">Management Center</span>
                            <span className="section-heading-lower">Admin Dashboard</span>
                        </h2>

                        {/* TABS */}
                        <div className="d-flex justify-content-center mb-4 flex-wrap">
                            <button className={`btn-xl mx-2 mb-2 ${activeTab === 'products' ? '' : 'bg-secondary'}`} onClick={() => setActiveTab('products')}>Products</button>
                            <button className={`btn-xl mx-2 mb-2 ${activeTab === 'orders' ? '' : 'bg-secondary'}`} onClick={() => setActiveTab('orders')}>Orders</button>
                            <button className={`btn-xl mx-2 mb-2 ${activeTab === 'users' ? '' : 'bg-secondary'}`} onClick={() => setActiveTab('users')}>Users</button>
                        </div>

                        {activeTab === 'products' && (
                            <div>
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <h3>Store Inventory</h3>
                                    <button className="btn btn-dark" onClick={() => { setShowForm(!showForm); setEditingProduct(null); setFormData({name:'', sub_heading:'', description:'', price:'', image_url:''}); setSelectedFile(null); }}>{showForm ? 'Cancel' : 'Add New Product'}</button>
                                </div>

                                {showForm && (
                                    <form onSubmit={handleSubmit} className="border p-4 rounded mb-4 bg-light shadow-sm">
                                        <h4>{editingProduct ? 'Edit Product' : 'Add New Product'}</h4>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label">Product Name</label>
                                                <input name="name" className="form-control" value={formData.name} onChange={handleInputChange} required />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label">Sub-heading</label>
                                                <input name="sub_heading" className="form-control" value={formData.sub_heading} onChange={handleInputChange} />
                                            </div>
                                            <div className="col-12">
                                                <label className="form-label">Description</label>
                                                <textarea name="description" className="form-control" value={formData.description} onChange={handleInputChange} required />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label">Price ($)</label>
                                                <input name="price" className="form-control" type="number" step="0.01" value={formData.price} onChange={handleInputChange} required />
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label">Product Image (Choose File)</label>
                                                <input type="file" className="form-control" onChange={handleFileChange} accept="image/*" />
                                                {editingProduct && <small className="text-muted">Current: {formData.image_url}</small>}
                                            </div>
                                            <div className="col-12 text-center mt-4">
                                                <button type="submit" className="btn btn-warning btn-lg">{editingProduct ? 'Update Product' : 'Save Product'}</button>
                                            </div>
                                        </div>
                                    </form>
                                )}

                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead className="table-dark">
                                            <tr>
                                                <th>Image</th>
                                                <th>Name</th>
                                                <th>Price</th>
                                                <th className="text-center">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {products.map(p => (
                                                <tr key={p.id}>
                                                    <td>
                                                        <img src={`/img/${p.image_url}`} alt={p.name} style={{width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px'}} onError={(e) => e.target.src='/img/img4.jpg'} />
                                                    </td>
                                                    <td><strong>{p.name}</strong></td>
                                                    <td>${p.price}</td>
                                                    <td className="text-center">
                                                        <button className="btn btn-sm btn-outline-info me-2" onClick={() => startEdit(p)}>Edit</button>
                                                        <button className="btn btn-sm btn-outline-danger" onClick={() => deleteProduct(p.id)}>Delete</button>
                                                    </td>
                                                </tr>
                                            ))}
                                            {products.length === 0 && <tr><td colSpan="4" className="text-center">No products found.</td></tr>}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'orders' && (
                            <div>
                                <h3 className="mb-3">Customer Orders</h3>
                                <div className="table-responsive">
                                    <table className="table table-hover border">
                                        <thead className="table-light"><tr><th>ID</th><th>Customer</th><th>Email</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                                        <tbody>
                                            {orders.map(o => (
                                                <tr key={o.id}><td>{o.id}</td><td>{o.user_name}</td><td>{o.email}</td><td>${o.total_price}</td><td><span className="badge bg-warning text-dark">{o.status}</span></td><td>{new Date(o.created_at).toLocaleDateString()}</td></tr>
                                            ))}
                                            {orders.length === 0 && <tr><td colSpan="6" className="text-center">No orders yet.</td></tr>}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div>
                                <h3 className="mb-3">User Management</h3>
                                <div className="table-responsive">
                                    <table className="table table-hover border align-middle">
                                        <thead className="table-light"><tr><th>Name</th><th>Email</th><th>Role</th><th className="text-center">Action</th></tr></thead>
                                        <tbody>
                                            {users.map(u => (
                                                <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td><span className={`badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}`}>{u.role.toUpperCase()}</span></td>
                                                    <td className="text-center"><button className={`btn btn-sm ${u.role === 'admin' ? 'btn-outline-primary' : 'btn-outline-danger'}`} onClick={() => toggleUserRole(u.id, u.role)}>{u.role === 'admin' ? 'Make User' : 'Make Admin'}</button></td></tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </section>
            <Footer aboutText="Fresh beans. Cozy vibes. Toroni." locationName="Ahmedabad, India" phone="+1 234 567 890" email="info@toronicoffee.com" brandName="Toroni Coffee" year={2026} />
        </div>
    );
};

export default AdminPanel;

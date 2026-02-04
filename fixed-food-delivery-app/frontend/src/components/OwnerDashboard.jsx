import React, { useState, useEffect } from 'react';
import { addFoodItem, deleteFoodItem, getOwnerFoodItems, getAllOrders, getAllUsers, getOwnerStats } from '../services/api';

function OwnerDashboard({ onLogout }) {
  const [foodItems, setFoodItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [activeTab, setActiveTab] = useState('foods');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'VEG',
    imageUrl: '',
  });
  const userName = localStorage.getItem('name');

  useEffect(() => {
    fetchFoodItems();
    fetchOrders();
    fetchUsers();
    fetchStats();
  }, []);

  const fetchFoodItems = async () => {
    try {
      const response = await getOwnerFoodItems();
      setFoodItems(response.data);
    } catch (error) {
      console.error('Error fetching food items:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await getAllOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await getAllUsers();
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await getOwnerStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addFoodItem({
        ...formData,
        price: parseFloat(formData.price),
      });
      alert('Food item added successfully! ✅');
      setFormData({
        name: '',
        description: '',
        price: '',
        category: 'VEG',
        imageUrl: '',
      });
      fetchFoodItems();
    } catch (error) {
      alert('Failed to add food item. Please try again.');
      console.error('Error adding food item:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await deleteFoodItem(id);
        alert('Food item deleted successfully! ✅');
        fetchFoodItems();
      } catch (error) {
        // Extract error message from response
        const errorMessage = error.response?.data || error.message || 'Failed to delete food item.';
        alert(`❌ Error: ${errorMessage}`);
        console.error('Error deleting food item:', error);
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getTotalRevenue = () => {
    return orders.reduce((total, order) => total + order.totalAmount, 0).toFixed(2);
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>🏪 Owner Dashboard</h1>
        <div className="navbar-right">
          <span>Welcome, {userName}!</span>
          <button className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        {/* Statistics Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', opacity: 0.9 }}>Total Revenue</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>₹{stats.totalRevenue?.toFixed(2) || '0.00'}</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', opacity: 0.9 }}>Total Orders</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{stats.totalOrders || 0}</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', opacity: 0.9 }}>Total Customers</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{stats.totalCustomers || 0}</p>
          </div>
          <div style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 10px 0', fontSize: '14px', opacity: 0.9 }}>Food Items</h3>
            <p style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>{foodItems.length}</p>
          </div>
        </div>

        <div className="category-filter">
          <button
            className={`filter-button ${activeTab === 'foods' ? 'active' : ''}`}
            onClick={() => setActiveTab('foods')}
          >
            🍽️ Manage Food Items
          </button>
          <button
            className={`filter-button ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            💰 View Payments
          </button>
          <button
            className={`filter-button ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 View Users
          </button>
        </div>

        {activeTab === 'foods' && (
          <>
            <div className="add-food-form">
              <h2>Add New Food Item</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="e.g., Chicken Biryani"
                    />
                  </div>
                  <div className="form-group">
                    <label>Price (₹) *</label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      required
                      step="0.01"
                      min="0"
                      placeholder="e.g., 299"
                    />
                  </div>
                  <div className="form-group">
                    <label>Category *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="VEG">Vegetarian</option>
                      <option value="NON_VEG">Non-Vegetarian</option>
                      <option value="SNACKS">Snacks</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Description *</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows="3"
                      placeholder="Describe your food item..."
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Image URL</label>
                    <input
                      type="url"
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleChange}
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>
                <button type="submit" className="submit-button">
                  Add Food Item
                </button>
              </form>
            </div>

            <h2 style={{ marginBottom: '20px' }}>Your Food Items ({foodItems.length})</h2>
            {foodItems.length === 0 ? (
              <div className="empty-state">
                <h3>No food items yet</h3>
                <p>Add your first food item above!</p>
              </div>
            ) : (
              <div className="food-grid">
                {foodItems.map(item => (
                  <div key={item.id} className="food-card">
                    <img
                      src={item.imageUrl || 'https://via.placeholder.com/300x200?text=Food+Item'}
                      alt={item.name}
                      className="food-image"
                    />
                    <div className="food-details">
                      <span className={`food-category ${item.category}`}>
                        {item.category}
                      </span>
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <div className="food-price">₹{item.price}</div>
                      <button
                        className="delete-button"
                        onClick={() => handleDelete(item.id)}
                      >
                        Delete Item
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === 'orders' && (
          <div className="orders-section">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2>Payment & Order Details</h2>
              <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', padding: '15px 30px', borderRadius: '10px' }}>
                <h3 style={{ margin: 0 }}>Total Revenue: ₹{getTotalRevenue()}</h3>
              </div>
            </div>

            {orders.length === 0 ? (
              <div className="empty-state">
                <h3>No orders yet</h3>
                <p>Orders will appear here once customers start ordering!</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer (Account)</th>
                      <th>Customer Email</th>
                      <th>Delivery Name</th>
                      <th>Phone</th>
                      <th>Delivery Address</th>
                      <th>Date & Time</th>
                      <th>Items</th>
                      <th>Payment Method</th>
                      <th>Amount</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order.id}>
                        <td><strong>#{order.id}</strong></td>
                        <td>{order.user?.name || 'N/A'}</td>
                        <td>{order.user?.email || 'N/A'}</td>
                        <td><strong>{order.customerName || 'Not Provided'}</strong></td>
                        <td>{order.customerPhone || 'Not Provided'}</td>
                        <td style={{ maxWidth: '200px', whiteSpace: 'normal' }}>{order.deliveryAddress || 'Not Provided'}</td>
                        <td>{new Date(order.orderDate).toLocaleString()}</td>
                        <td>
                          {order.orderItems && order.orderItems.map((item, index) => (
                            <div key={index}>
                              {item.foodItem?.name || 'N/A'} x {item.quantity}
                            </div>
                          ))}
                        </td>
                        <td><span style={{ padding: '5px 10px', background: '#e3f2fd', borderRadius: '5px' }}>{order.paymentMethod}</span></td>
                        <td><strong>₹{order.totalAmount?.toFixed(2) || '0.00'}</strong></td>
                        <td>
                          <span className={`status-badge ${order.paymentStatus}`}>
                            {order.paymentStatus}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-section">
            <h2 style={{ marginBottom: '20px' }}>Registered Users ({users.length})</h2>
            {users.length === 0 ? (
              <div className="empty-state">
                <h3>No users yet</h3>
                <p>Users will appear here once they register!</p>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>User ID</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Total Orders</th>
                      <th>Total Spent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(user => {
                      const userOrders = orders.filter(order => order.user?.id === user.id);
                      const totalSpent = userOrders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);
                      return (
                        <tr key={user.id}>
                          <td><strong>#{user.id}</strong></td>
                          <td>{user.name}</td>
                          <td>{user.email}</td>
                          <td>
                            <span style={{ 
                              padding: '5px 12px', 
                              background: user.role === 'CUSTOMER' ? '#e8f5e9' : '#fff3e0', 
                              color: user.role === 'CUSTOMER' ? '#2e7d32' : '#e65100',
                              borderRadius: '5px',
                              fontWeight: 'bold'
                            }}>
                              {user.role}
                            </span>
                          </td>
                          <td>{userOrders.length}</td>
                          <td><strong>₹{totalSpent.toFixed(2)}</strong></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default OwnerDashboard;

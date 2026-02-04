import React, { useState, useEffect } from 'react';
import { getAllFoodItems, createOrder } from '../services/api';

function CustomerDashboard({ onLogout }) {
  const [foodItems, setFoodItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [cart, setCart] = useState([]);
  const [showDeliveryModal, setShowDeliveryModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('CASH');
  const [deliveryInfo, setDeliveryInfo] = useState({
    customerName: '',
    customerPhone: '',
    deliveryAddress: '',
  });
  const userName = localStorage.getItem('name');

  useEffect(() => {
    fetchFoodItems();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'ALL') {
      setFilteredItems(foodItems);
    } else {
      setFilteredItems(foodItems.filter(item => item.category === selectedCategory));
    }
  }, [selectedCategory, foodItems]);

  const fetchFoodItems = async () => {
    try {
      const response = await getAllFoodItems();
      setFoodItems(response.data);
      setFilteredItems(response.data);
    } catch (error) {
      console.error('Error fetching food items:', error);
    }
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const updateQuantity = (itemId, change) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    setShowDeliveryModal(true);
  };

  const handleDeliverySubmit = () => {
    if (!deliveryInfo.customerName || !deliveryInfo.customerPhone || !deliveryInfo.deliveryAddress) {
      alert('Please fill in all delivery information');
      return;
    }
    setShowDeliveryModal(false);
    setShowPaymentModal(true);
  };

  const handlePayment = async () => {
    try {
      const orderData = {
        items: cart.map(item => ({
          foodItemId: item.id,
          quantity: item.quantity,
        })),
        paymentMethod: paymentMethod,
        customerName: deliveryInfo.customerName,
        customerPhone: deliveryInfo.customerPhone,
        deliveryAddress: deliveryInfo.deliveryAddress,
      };

      await createOrder(orderData);
      alert('Order placed successfully! 🎉');
      setCart([]);
      setShowPaymentModal(false);
      setDeliveryInfo({
        customerName: '',
        customerPhone: '',
        deliveryAddress: '',
      });
    } catch (error) {
      alert('Failed to place order. Please try again.');
      console.error('Error placing order:', error);
    }
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>🍕 Food Delivery</h1>
        <div className="navbar-right">
          <span>Welcome, {userName}!</span>
          <button className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="category-filter">
          <button
            className={`filter-button ${selectedCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            All Items
          </button>
          <button
            className={`filter-button ${selectedCategory === 'VEG' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('VEG')}
          >
            🥗 Vegetarian
          </button>
          <button
            className={`filter-button ${selectedCategory === 'NON_VEG' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('NON_VEG')}
          >
            🍖 Non-Vegetarian
          </button>
          <button
            className={`filter-button ${selectedCategory === 'SNACKS' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('SNACKS')}
          >
            🍿 Snacks
          </button>
        </div>

        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <h3>No items available</h3>
            <p>Check back later for delicious food!</p>
          </div>
        ) : (
          <div className="food-grid">
            {filteredItems.map(item => (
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
                    className="add-to-cart-button"
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {cart.length > 0 && (
          <div className="cart-section">
            <h2>🛒 Your Cart</h2>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>₹{item.price} each</p>
                </div>
                <div className="cart-quantity">
                  <button
                    className="quantity-button"
                    onClick={() => updateQuantity(item.id, -1)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    className="quantity-button"
                    onClick={() => updateQuantity(item.id, 1)}
                  >
                    +
                  </button>
                </div>
                <div className="food-price">₹{(item.price * item.quantity).toFixed(2)}</div>
                <button
                  className="delete-button"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
            <div className="cart-total">
              <h3>Total: ₹{getTotalPrice()}</h3>
              <button className="checkout-button" onClick={handleCheckout}>
                Proceed to Payment
              </button>
            </div>
          </div>
        )}
      </div>

      {showDeliveryModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>📍 Delivery Information</h2>
            <div className="input-group">
              <label>Full Name *</label>
              <input
                type="text"
                value={deliveryInfo.customerName}
                onChange={(e) => setDeliveryInfo({...deliveryInfo, customerName: e.target.value})}
                placeholder="Enter your full name"
                style={{ padding: '10px', borderRadius: '8px', border: '2px solid #e0e0e0', width: '100%' }}
              />
            </div>
            <div className="input-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                value={deliveryInfo.customerPhone}
                onChange={(e) => setDeliveryInfo({...deliveryInfo, customerPhone: e.target.value})}
                placeholder="Enter your phone number"
                style={{ padding: '10px', borderRadius: '8px', border: '2px solid #e0e0e0', width: '100%' }}
              />
            </div>
            <div className="input-group">
              <label>Delivery Address *</label>
              <textarea
                value={deliveryInfo.deliveryAddress}
                onChange={(e) => setDeliveryInfo({...deliveryInfo, deliveryAddress: e.target.value})}
                placeholder="Enter your complete delivery address"
                rows="4"
                style={{ padding: '10px', borderRadius: '8px', border: '2px solid #e0e0e0', width: '100%', resize: 'vertical' }}
              />
            </div>
            <div className="modal-buttons">
              <button
                className="cancel-button"
                onClick={() => setShowDeliveryModal(false)}
              >
                Cancel
              </button>
              <button
                className="confirm-button"
                onClick={handleDeliverySubmit}
              >
                Continue to Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {showPaymentModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>💳 Payment Details</h2>
            <div className="input-group">
              <label>Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                style={{ padding: '10px', borderRadius: '8px', border: '2px solid #e0e0e0' }}
              >
                <option value="CASH">Cash on Delivery</option>
                <option value="CARD">Credit/Debit Card</option>
                <option value="UPI">UPI</option>
                <option value="NET_BANKING">Net Banking</option>
              </select>
            </div>
            <div style={{ marginTop: '20px', padding: '15px', background: '#f8f9fa', borderRadius: '8px' }}>
              <h3>Order Summary</h3>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div style={{ marginTop: '15px', paddingTop: '15px', borderTop: '2px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                <span>Total Amount:</span>
                <span>₹{getTotalPrice()}</span>
              </div>
            </div>
            <div className="modal-buttons">
              <button
                className="cancel-button"
                onClick={() => setShowPaymentModal(false)}
              >
                Cancel
              </button>
              <button
                className="confirm-button"
                onClick={handlePayment}
              >
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomerDashboard;

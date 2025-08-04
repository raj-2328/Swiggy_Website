import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../syle/body.css';
import Shimmer from './Shimmer';

const Body = ({ senData = [], setCheckItem }) => {
  const navigate = useNavigate();

  // Calculate total price of selected items
  const totalPrice = senData.reduce((sum, item) => sum + item.price, 0);

  // Format price to Indian locale
  const formattedPrice = price => price.toLocaleString('en-IN');

  // Remove item from selected items & update parent state
  const removeItem = (id) => {
    const filteredItems = senData.filter(item => item.id !== id);
    setCheckItem(filteredItems);
  };

  // Order button handler
  const handleOrder = () => {
    if (senData.length === 0) {
      alert("No items to order.");
      return;
    }
    if (window.confirm("Are you sure you want to place the order?")) {
      navigate('/transaction');
    }
  };

  // If no items selected, show shimmer and message
  if (!senData || senData.length === 0) {
    return (
      <Shimmer>
        <p className="no-items-text">🛒 No items selected. Please select an item.</p>
      </Shimmer>
    );
  }

  return (
    <div className="body-container">
      <h3 className="total-price">Total: ₹{formattedPrice(totalPrice)}</h3>
      <button onClick={handleOrder} className="order-btn">Order</button>
      
      <h2>Selected Items</h2>
      <ul className="cards-list">
        {senData.map(item => (
          <li key={item.id} className="card">
            <img src={item.thumbnail} alt={item.title} className="image" />
            <h4 className="heading">{item.title}</h4>
            <p><strong>₹{formattedPrice(item.price)}</strong></p>
            <p>Rating: {item.rating}</p>
            <p>{item.description}</p>
            <button
              className="removebutton"
              onClick={() => removeItem(item.id)}
            >
              Remove Item
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Body;

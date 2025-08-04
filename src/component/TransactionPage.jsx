import React, { useState } from 'react';
import {
  FaPhoneAlt,
  FaGooglePay,
  FaCreditCard,
  FaWallet,
  FaTimes
} from 'react-icons/fa';
import '../syle/TransactionPage.css';

const TransactionPage = () => {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <div className="transaction-container">
      <button className="open-button" onClick={() => setShowPopup(true)}>
         Payment Now
      </button>

      {showPopup && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-button" onClick={() => setShowPopup(false)}>
              <FaTimes />
            </button>
            <h2>Choose Payment Method</h2>
            <ul className="payment-options">
              <li><FaPhoneAlt className="icon" /> PhonePe</li>
              <li><FaWallet className="icon" /> Paytm</li>
              <li><FaGooglePay className="icon" /> Google Pay</li>
              <li><FaCreditCard className="icon" /> Credit/Debit Card</li>
            </ul>
            <p className="note">⚠️ This is a demo. No real transactions are processed.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionPage;

import React from 'react';

const TransactionPage = () => {
  return (
    <div className="payment-page">
      <h2>💳 Choose Payment Method</h2>
      <ul className="payment-options">
        <li>📱 PhonePe</li>
        <li>💰 Paytm</li>
        <li>🤑 Google Pay</li>
        <li>💳 Credit/Debit Card</li>
      </ul>
      <p>Note: This is a demo. No real transactions are processed.</p>
    </div>
  );
};

export default TransactionPage;

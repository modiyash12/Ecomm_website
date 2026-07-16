import React, { useState, useContext } from 'react'
import './Checkout.css'
import { ShopContext } from '../../Context/ShopContext'

const PaymentMode = () => {
  const { orderDetails, updateOrderDetails, setCheckoutStep } = useContext(ShopContext);
  const [selectedMode, setSelectedMode] = useState(orderDetails.paymentMode || 'card');

  const paymentOptions = [
    { id: 'card', label: 'Credit/Debit Card', icon: '💳' },
    { id: 'upi', label: 'UPI (Paytm, Google Pay)', icon: '📱' },
    { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
    { id: 'cod', label: 'Cash on Delivery', icon: '💵' }
  ];

  const handleSelect = (mode) => {
    setSelectedMode(mode);
  };

  const handleContinue = () => {
    updateOrderDetails({ paymentMode: selectedMode });
    setCheckoutStep('summary');
  };

  return (
    <div className='checkout-form'>
      <h2>Select Payment Mode</h2>
      <div className='payment-options'>
        {paymentOptions.map(option => (
          <div
            key={option.id}
            className={`payment-option ${selectedMode === option.id ? 'selected' : ''}`}
            onClick={() => handleSelect(option.id)}
          >
            <div className='payment-radio'>
              <input
                type='radio'
                name='payment'
                value={option.id}
                checked={selectedMode === option.id}
                onChange={(e) => handleSelect(e.target.value)}
              />
            </div>
            <div className='payment-info'>
              <span className='payment-icon'>{option.icon}</span>
              <span className='payment-label'>{option.label}</span>
            </div>
          </div>
        ))}
      </div>

      {selectedMode === 'card' && (
        <div className='payment-details'>
          <h3>Card Details</h3>
          <div className='form-group'>
            <label>Card Number</label>
            <input type='text' placeholder='1234 5678 9012 3456' maxLength='19' />
          </div>
          <div className='form-row'>
            <div className='form-group'>
              <label>Expiry Date</label>
              <input type='text' placeholder='MM/YY' />
            </div>
            <div className='form-group'>
              <label>CVV</label>
              <input type='text' placeholder='123' maxLength='3' />
            </div>
          </div>
        </div>
      )}

      {selectedMode === 'upi' && (
        <div className='payment-details'>
          <h3>UPI Details</h3>
          <div className='form-group'>
            <label>UPI ID</label>
            <input type='text' placeholder='yourname@upi' />
          </div>
          <p className='payment-note'>You will be redirected to your UPI app to complete the payment.</p>
        </div>
      )}

      {selectedMode === 'cod' && (
        <div className='payment-details'>
          <p className='payment-note'>✓ You will pay the amount when the order is delivered to you.</p>
        </div>
      )}

      <div className='form-actions'>
        <button onClick={() => setCheckoutStep('address')} className='btn-back'>Back</button>
        <button onClick={handleContinue} className='btn-continue'>Review Order</button>
      </div>
    </div>
  );
};

export default PaymentMode;

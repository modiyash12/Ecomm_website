import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import './Checkout.css'
import { ShopContext } from '../../Context/ShopContext'

const OrderSummary = () => {
  const navigate = useNavigate();
  const { 
    orderDetails, 
    setCheckoutStep, 
    cartItems, 
    all_product, 
    getTotalCartAmount,
    user,
    clearCart,
    addNotification
  } = useContext(ShopContext);

  const paymentModeLabels = {
    'card': 'Credit/Debit Card',
    'upi': 'UPI',
    'netbanking': 'Net Banking',
    'cod': 'Cash on Delivery'
  };

  const handlePlaceOrder = () => {
    const orderId = `#${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const orderAmount = getTotalCartAmount();
    
    // Show success notification
    addNotification(`Order Placed Successfully!\nOrder ID: ${orderId}\nTotal: $${orderAmount}`, 'success');
    
    // Store order in session for reference
    sessionStorage.setItem('lastOrder', JSON.stringify({
      orderId,
      amount: orderAmount,
      date: new Date().toISOString(),
      address: orderDetails
    }));
    
    // Clear cart and reset checkout
    clearCart();
    setCheckoutStep('cart');
    
    // Redirect to home page
    setTimeout(() => {
      navigate('/');
    }, 1500);
  };

  return (
    <div className='checkout-form'>
      <h2>Order Summary</h2>
      
      <div className='summary-section'>
        <h3>Delivery Address</h3>
        <div className='summary-content'>
          <p><strong>{user?.name}</strong></p>
          <p>{orderDetails.address}</p>
          <p>{orderDetails.city}, {orderDetails.state} - {orderDetails.zipcode}</p>
        </div>
      </div>

      <div className='summary-section'>
        <h3>Payment Method</h3>
        <div className='summary-content'>
          <p>{paymentModeLabels[orderDetails.paymentMode]}</p>
        </div>
      </div>

      <div className='summary-section'>
        <h3>Order Items</h3>
        <div className='summary-items'>
          {all_product.map((product) => {
            if (cartItems[product.id] > 0) {
              return (
                <div key={product.id} className='summary-item'>
                  <img src={product.image} alt={product.name} />
                  <div className='item-details'>
                    <p className='item-name'>{product.name}</p>
                    <p className='item-price'>
                      ${product.new_price} x {cartItems[product.id]} = ${product.new_price * cartItems[product.id]}
                    </p>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>

      <div className='summary-section'>
        <h3>Payment Details</h3>
        <div className='summary-content'>
          <div className='payment-summary'>
            <div className='summary-row'>
              <span>Subtotal:</span>
              <span>${getTotalCartAmount()}</span>
            </div>
            <div className='summary-row'>
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className='summary-row total'>
              <span>Total Amount:</span>
              <span>${getTotalCartAmount()}</span>
            </div>
          </div>
        </div>
      </div>

      <div className='form-actions'>
        <button onClick={() => setCheckoutStep('payment')} className='btn-back'>Back</button>
        <button onClick={handlePlaceOrder} className='btn-place-order'>Place Order</button>
      </div>
    </div>
  );
};

export default OrderSummary;

import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import CartItems from '../Components/CartItems/CartItems'
import AddressForm from '../Components/Checkout/AddressForm'
import PaymentMode from '../Components/Checkout/PaymentMode'
import OrderSummary from '../Components/Checkout/OrderSummary'
import './CSS/Cart.css'
import { ShopContext } from '../Context/ShopContext'

const Cart = () => {
  const navigate = useNavigate();
  const { user, checkoutStep, getTotalCartItems } = useContext(ShopContext);

  // Redirect to login if not logged in
  if (!user) {
    return (
      <div className='cart-login-required'>
        <div className='login-prompt'>
          <h2>Login Required</h2>
          <p>Please login to your account to continue shopping and checkout.</p>
          <button onClick={() => navigate('/LoginSignup')} className='btn-login-now'>
            Login Now
          </button>
        </div>
      </div>
    );
  }

  // Show checkout steps
  const renderCheckoutStep = () => {
    switch(checkoutStep) {
      case 'cart':
        return <CartItems />;
      case 'address':
        return <AddressForm />;
      case 'payment':
        return <PaymentMode />;
      case 'summary':
        return <OrderSummary />;
      default:
        return <CartItems />;
    }
  };

  // Only show step indicator if we have items in cart or not on cart step
  const emptyCart = getTotalCartItems() === 0;

  return (
    <div className='cart-page'>
      {!emptyCart && checkoutStep !== 'cart' && (
        <div className='checkout-steps'>
          <div className={`step ${checkoutStep === 'cart' ? 'active' : 'completed'}`}>
            <div className='step-number'>✓</div>
            <span className='step-label'>Cart</span>
          </div>
          <div className={`step ${checkoutStep === 'address' ? 'active' : checkoutStep !== 'cart' ? 'completed' : ''}`}>
            <div className='step-number'>2</div>
            <span className='step-label'>Address</span>
          </div>
          <div className={`step ${checkoutStep === 'payment' ? 'active' : checkoutStep === 'summary' ? 'completed' : ''}`}>
            <div className='step-number'>3</div>
            <span className='step-label'>Payment</span>
          </div>
          <div className={`step ${checkoutStep === 'summary' ? 'active' : ''}`}>
            <div className='step-number'>4</div>
            <span className='step-label'>Confirm</span>
          </div>
        </div>
      )}
      {renderCheckoutStep()}
    </div>
  )
}

export default Cart

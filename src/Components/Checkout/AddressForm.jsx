import React, { useState, useContext } from 'react'
import './Checkout.css'
import { ShopContext } from '../../Context/ShopContext'

const AddressForm = () => {
  const { orderDetails, updateOrderDetails, setCheckoutStep } = useContext(ShopContext);
  const [formData, setFormData] = useState({
    address: orderDetails.address || '',
    city: orderDetails.city || '',
    state: orderDetails.state || '',
    zipcode: orderDetails.zipcode || ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field if it exists
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.city.trim()) newErrors.city = 'City is required';
    if (!formData.state.trim()) newErrors.state = 'State is required';
    if (!formData.zipcode.trim()) newErrors.zipcode = 'Zipcode is required';
    if (formData.zipcode && !/^\d{6}$/.test(formData.zipcode)) newErrors.zipcode = 'Zipcode must be 6 digits';
    
    return newErrors;
  };

  const handleContinue = () => {
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    updateOrderDetails(formData);
    setCheckoutStep('payment');
  };

  return (
    <div className='checkout-form'>
      <h2>Delivery Address</h2>
      <div className='form-group'>
        <label>Street Address *</label>
        <input
          type='text'
          name='address'
          placeholder='Enter your full address'
          value={formData.address}
          onChange={handleChange}
          className={errors.address ? 'input-error' : ''}
        />
        {errors.address && <span className='error-text'>{errors.address}</span>}
      </div>

      <div className='form-row'>
        <div className='form-group'>
          <label>City *</label>
          <input
            type='text'
            name='city'
            placeholder='City'
            value={formData.city}
            onChange={handleChange}
            className={errors.city ? 'input-error' : ''}
          />
          {errors.city && <span className='error-text'>{errors.city}</span>}
        </div>
        <div className='form-group'>
          <label>State *</label>
          <input
            type='text'
            name='state'
            placeholder='State'
            value={formData.state}
            onChange={handleChange}
            className={errors.state ? 'input-error' : ''}
          />
          {errors.state && <span className='error-text'>{errors.state}</span>}
        </div>
      </div>

      <div className='form-group'>
        <label>Zipcode (6 digits) *</label>
        <input
          type='text'
          name='zipcode'
          placeholder='123456'
          value={formData.zipcode}
          onChange={handleChange}
          maxLength='6'
          className={errors.zipcode ? 'input-error' : ''}
        />
        {errors.zipcode && <span className='error-text'>{errors.zipcode}</span>}
      </div>

      <div className='form-actions'>
        <button onClick={() => setCheckoutStep('cart')} className='btn-back'>Back</button>
        <button onClick={handleContinue} className='btn-continue'>Continue to Payment</button>
      </div>
    </div>
  );
};

export default AddressForm;

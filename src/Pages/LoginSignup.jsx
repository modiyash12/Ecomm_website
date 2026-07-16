import React, { useState, useContext } from 'react'
import './CSS/LoginSignup.css'
import { ShopContext } from '../Context/ShopContext'
import { useNavigate } from 'react-router-dom'

const LoginSignup = () => {
  const navigate = useNavigate();
  const { loginUser } = useContext(ShopContext);
  const [isSignup, setIsSignup] = useState(true)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    agreeTerms: false
  })
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState(''); // 'success' or 'error'

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (isSignup) {
      if (!formData.name || !formData.email || !formData.password) {
        setMessage('Please fill all fields')
        setMessageType('error')
        return
      }
      if (!formData.agreeTerms) {
        setMessage('Please agree to terms and conditions')
        setMessageType('error')
        return
      }
      // Signup success
      const userData = {
        name: formData.name,
        email: formData.email,
        timestamp: new Date().toISOString()
      };
      loginUser(userData);
      setMessage(`✓ Sign up successful! Welcome ${formData.name}`)
      setMessageType('success')
      setFormData({ name: '', email: '', password: '', agreeTerms: false })
      
      // Redirect to home after 1.5 seconds
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } else {
      if (!formData.email || !formData.password) {
        setMessage('Please fill all fields')
        setMessageType('error')
        return
      }
      // Login success
      const userData = {
        name: formData.email.split('@')[0],
        email: formData.email,
        timestamp: new Date().toISOString()
      };
      loginUser(userData);
      setMessage(`✓ Login successful! Welcome back`)
      setMessageType('success')
      setFormData({ name: '', email: '', password: '', agreeTerms: false })
      
      // Redirect to home after 1.5 seconds
      setTimeout(() => {
        navigate('/');
      }, 1500);
    }
  }

  const toggleMode = () => {
    setIsSignup(!isSignup)
    setMessage('')
    setMessageType('')
    setFormData({ name: '', email: '', password: '', agreeTerms: false })
  }

  return (
    <div className='loginsignup'>
      <div className="loginsignup-container">
        <h1>{isSignup ? 'Sign Up' : 'Login'}</h1>
        <form onSubmit={handleSubmit}>
          <div className="loginsignup-fields">
            {isSignup && (
              <input 
                type="text" 
                name="name"
                placeholder='Your Name'
                value={formData.name}
                onChange={handleChange}
              />
            )}
            <input 
              type="email" 
              name="email"
              placeholder='Email Address'
              value={formData.email}
              onChange={handleChange}
            />
            <input 
              type="password" 
              name="password"
              placeholder='Password'
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          <button type="submit">Continue</button>
          {message && <p className={`login-message ${messageType}`}>{message}</p>}
          <p className='loginsignup-login'>
            {isSignup ? 'Already have an account? ' : 'Don\'t have an account? '}
            <span onClick={toggleMode}>{isSignup ? 'Login here' : 'Sign up here'}</span>
          </p>
          {isSignup && (
            <div className='loginsignup-agree'>
              <input 
                type="checkbox" 
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
              />
              <p>By continuing, i agree to the terms of use and privacy policy.</p>
            </div>
          )}
        </form>
      </div>
    </div>
  )
}

export default LoginSignup

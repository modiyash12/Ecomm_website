import React, { useEffect } from 'react'
import './Toast.css'

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 3000) // Auto-close after 3 seconds

    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={`toast toast-${type}`}>
      <div className='toast-content'>
        <span className='toast-icon'>
          {type === 'success' && '✓'}
          {type === 'error' && '✕'}
          {type === 'info' && 'ℹ'}
        </span>
        <span className='toast-message'>{message}</span>
      </div>
      <div className='toast-progress'></div>
    </div>
  )
}

export default Toast

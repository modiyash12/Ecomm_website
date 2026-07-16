import React, { useContext } from 'react'
import { ShopContext } from '../../Context/ShopContext'
import Toast from './Toast'
import './NotificationContainer.css'

const NotificationContainer = () => {
  const { notifications, removeNotification } = useContext(ShopContext);

  return (
    <div className='notification-container'>
      {notifications.map((notification) => (
        <Toast
          key={notification.id}
          message={notification.message}
          type={notification.type}
          onClose={() => removeNotification(notification.id)}
        />
      ))}
    </div>
  );
};

export default NotificationContainer;

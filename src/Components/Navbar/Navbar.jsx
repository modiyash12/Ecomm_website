import React, { useContext, useRef, useState } from 'react'
import './Navbar.css'
import logo from '../Pics/logo.png'
import cart_icon from '../Pics/cart_icon.png'
import {Link, useNavigate} from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'
import drop_menu from '../Pics/drop-down1.jpg'

const Navbar = () => {
  const navigate = useNavigate();
  const [menu,setMenu] = useState("shop");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const {getTotalCartItems, user, logoutUser}=useContext(ShopContext);
  const menuRef=useRef();
  const profileRef=useRef();

const dropdown_toggle=(e)=>{
menuRef.current.classList.toggle('nav-menu-visible');
e.target.classList.toggle('open');
}

const toggleProfileMenu=()=>{
  setShowProfileMenu(!showProfileMenu);
}

const handleLogout=()=>{
  logoutUser();
  setShowProfileMenu(false);
  navigate('/');
}

  return (
    <div className='navbar'>
      <Link to='/' className='nav-logo' onClick={() => setMenu("shop")}>
        <img src={logo} alt="logo"/>
        <p>Narendra Garment</p>
      </Link>
      <img className='nav-dropdown' onClick={dropdown_toggle} src={drop_menu} alt=''/>
      <ul ref={menuRef} className='nav-menu'>
        <li onClick={()=>{setMenu("shop")}}><Link style={{textDecoration:'none'}} to='/'>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("mens")}}><Link style={{textDecoration:'none'}} to='/mens'>Men</Link>{menu==="mens"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("womens")}}><Link style={{textDecoration:'none'}} to='/womens'>Women</Link>{menu==="womens"?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu("kids")}}><Link style={{textDecoration:'none'}} to='/kids'>Kids</Link>{menu==="kids"?<hr/>:<></>}</li>
      </ul>
      <div className='nav-login-cart'>
        {user ? (
          <div className='nav-profile' ref={profileRef}>
            <div className='profile-icon' onClick={toggleProfileMenu}>
              <div className='profile-initial'>{user.name.charAt(0).toUpperCase()}</div>
            </div>
            {showProfileMenu && (
              <div className='profile-menu'>
                <div className='profile-info'>
                  <p className='profile-name'>{user.name}</p>
                  <p className='profile-email'>{user.email}</p>
                </div>
                <hr/>
                <button onClick={handleLogout} className='logout-btn'>Logout</button>
              </div>
            )}
          </div>
        ) : (
          <Link to='/LoginSignup'><button>Login</button></Link>
        )}
        <Link to='/cart'><img src={cart_icon} alt=''/></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  )
}
 
export default Navbar

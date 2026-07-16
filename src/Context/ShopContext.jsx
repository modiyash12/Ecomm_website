import React,{createContext} from 'react';
import all_product from '../Components/Pics/all_product';
import { useState, useEffect } from 'react';

export const ShopContext=createContext(null);

const getDefaultCart=()=>{
    let cart={};
    for (let index = 0; index < all_product.length+1; index++) {
       cart[index]=0;
    }
    return cart;
}

const getDefaultUser=()=>{
    const savedUser = sessionStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
}

const ShopContextProvider=(props)=>{

    const [cartItems,setCartItems]=useState(getDefaultCart());
    const [user, setUser] = useState(getDefaultUser());
    const [checkoutStep, setCheckoutStep] = useState('cart'); // cart, address, payment, summary
    const [notifications, setNotifications] = useState([]);
    const [orderDetails, setOrderDetails] = useState({
        address: '',
        city: '',
        state: '',
        zipcode: '',
        paymentMode: 'card' // card, upi, netbanking, cod
    });

    // Save user to session storage whenever it changes
    useEffect(()=>{
        if(user){
            sessionStorage.setItem('user', JSON.stringify(user));
        } else {
            sessionStorage.removeItem('user');
        }
    }, [user]);
    
const addToCart=(itemId)=>{
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}));
}

const removeFromCart=(itemId)=>{
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
}

const getTotalCartAmount=()=>{
    let totalAmount=0;
    for(const item in cartItems){
        if(cartItems[item]>0){
            let itemInfo=all_product.find((product)=>product.id===Number(item))
            totalAmount+=itemInfo.new_price*cartItems[item];
        }
    }
    return totalAmount;
}

const getTotalCartItems=()=>{
    let totalItem=0;
    for(const item in cartItems){
        if(cartItems[item]>0){
            totalItem+=cartItems[item];
        }
    }
    return totalItem;
}

const loginUser=(userData)=>{
    setUser(userData);
}

const logoutUser=()=>{
    setUser(null);
    setCartItems(getDefaultCart());
    setCheckoutStep('cart');
    setOrderDetails({
        address: '',
        city: '',
        state: '',
        zipcode: '',
        paymentMode: 'card'
    });
}

const clearCart=()=>{
    setCartItems(getDefaultCart());
}

const updateOrderDetails=(details)=>{
    setOrderDetails(prev=>({...prev, ...details}));
}

const addNotification=(message, type='success')=>{
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
}

const removeNotification=(id)=>{
    setNotifications(prev => prev.filter(notification => notification.id !== id));
}

const contextValue={
    getTotalCartItems,
    getTotalCartAmount,
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    user,
    loginUser,
    logoutUser,
    checkoutStep,
    setCheckoutStep,
    orderDetails,
    updateOrderDetails,
    clearCart,
    notifications,
    addNotification,
    removeNotification
};

    return(
        <ShopContext.Provider value={contextValue}>
        {props.children}
        </ShopContext.Provider>
    )
    }
export default ShopContextProvider;

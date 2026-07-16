import React,{useContext, useState} from 'react'
import './ProductDisplay.css'
import star_icon from '../Pics/star_icon.png'
import star_dull_icon from '../Pics/star_dull_icon.png';
import { ShopContext } from '../../Context/ShopContext';


const ProductDisplay = (props) => {
    const {product}=props;
    const {addToCart, addNotification}=useContext(ShopContext);
    const [selectedSize, setSelectedSize] = useState(null);
  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
     
        <div className="productdisplay-img-list">
            <img src={product.image} alt=''/>
            <img src={product.image} alt=''/>
            <img src={product.image} alt=''/>
            <img src={product.image} alt=''/>
        </div>
        <div className="productdisplay-img">
            <img className='productdisplay-main-img' src={product.image} alt=''/>
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
<div className="productdisplay-right-star">
    <img src={star_icon} alt=''/>
    <img src={star_icon} alt=''/>
    <img src={star_icon} alt=''/>
    <img src={star_icon} alt=''/>
    <img src={star_dull_icon} alt=''/>
    <p>(122)</p>
</div>
<div className="productdisplay-right-prices">
<div className="productdisplay-right-price-old">${product.old_price}</div>
<div className="productdisplay-right-price-new">${product.new_price}</div>
</div>
<div className="productdisplay-right-description">
    A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer 
    garment.
</div>
<div className="productdisplay-right-size">
    <h1>Select Size</h1>
    <div className="productdisplay-right-sizes">
        {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
            <div 
                key={size}
                className={`size-option ${selectedSize === size ? 'selected' : ''}`}
                onClick={() => setSelectedSize(size)}
            >
                {size}
            </div>
        ))}
    </div>
    {selectedSize && <p className='selected-size-text'>Selected Size: <strong>{selectedSize}</strong></p>}
</div>
<button 
    onClick={()=>{
        if(selectedSize) {
            addToCart(product.id);
            addNotification(`✓ Added ${product.name} (Size: ${selectedSize}) to cart!`, 'success');
        } else {
            addNotification('Please select a size first', 'error');
        }
    }}
    className={selectedSize ? 'btn-active' : 'btn-disabled'}
>
    ADD TO CART
</button>
<p className='productdisplay-right-category'><span>Category :</span>
Women, T-Shirt , Crop Top
</p>
<p className='productdisplay-right-category'><span>Tags :</span>
Modern, Latest, Affordable, Comfortable
</p>
      </div>
    </div>
  )
}

export default ProductDisplay

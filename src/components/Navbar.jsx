import './style/navbar.css'
import Nike from '../nike1.png'
import { Link, useNavigate } from 'react-router-dom';
import React, { useContext, useRef } from 'react'
import { Button } from './Button';
import CartContext from '../store/CartContext';
import { Modal } from './Modal';
import { Cart } from './cart';
import UserProgress, { UserProgressProvider } from '../store/UserProgress';
import { IoBag } from "react-icons/io5";
function Navbar(){
    const navigate = useNavigate();
   const {progress , showCart} = useContext(UserProgress);
    const cartctx = useContext(CartContext);

    const modal = useRef();
    const cartquantiy = cartctx.item.reduce((totalnum , item )=>{
        return totalnum + item.quantity 
    },0);
    // function handleModel(){
    //       modal.current.open();
    // }
    // function handleclose(){
    //   modal.current.close();
    // }

return (
    <div className='maindiv'>
       <img className='nikeimg' src={Nike} alt="" />
<nav className='navbar'>
     
    <ul>
<Link to='/'>Home</Link>
<Link to ="/shop">Shop</Link>
<Link to="/location">Location</Link>
<Link  to="/joinus">Join Us</Link>
<Link to="/contact">Contact Us</Link>

</ul>
 
</nav>
<header id='main-header'>
<Button textOnly={true} onClick={showCart}>
  <IoBag style={{ fontSize: "25px" }} />{" "}
  <span style={{ fontSize: "14px" }}>{cartquantiy}</span>
</Button>

  
    {progress ==='cart' && <Cart ref={modal}  />}

</header>
<button className='login' onClick={()=>navigate('/login')}>Login</button>
</div>



    
)



}
export default Navbar;
import './style/navbar.css'
import Nike from '../nike1.png'
import { Link, useNavigate } from 'react-router-dom';
import React, { useContext, useRef } from 'react'
import { Button } from './Button';
import CartContext from '../store/CartContext';
import { Modal } from './Modal';
import { Cart } from './cart';
import UserProgress, { UserProgressProvider } from '../store/UserProgress';
import AuthContext from '../store/AuthContext';
import { IoBag } from "react-icons/io5";
import { HiOutlineMenu, HiX } from "react-icons/hi";
function Navbar(){
    const navigate = useNavigate();
   const {progress , showCart} = useContext(UserProgress);
    const cartctx = useContext(CartContext);
    const { user, logout } = useContext(AuthContext);

    async function handleAuthClick(){
      if (user) {
        await logout();
        navigate('/');
      } else {
        navigate('/login');
      }
    }

    const modal = useRef();
    const cartquantiy = cartctx.item.reduce((totalnum , item )=>{
        return totalnum + item.quantity 
    },0);
    const [mobileOpen, setMobileOpen] = React.useState(false);
    // function handleModel(){
    //       modal.current.open();
    // }
    // function handleclose(){
    //   modal.current.close();
    // }

return (
    <div className='maindiv'>
       <img className='nikeimg' src={Nike} alt="" />
<button className='hamburger-btn' aria-label="Toggle menu" onClick={()=>setMobileOpen(!mobileOpen)}>
  {mobileOpen ? <HiX /> : <HiOutlineMenu />}
</button>
<nav className='navbar'>
     
    <ul className={mobileOpen ? 'mobile-open' : ''}>
<Link to='/' onClick={()=>setMobileOpen(false)}>Home</Link>
<Link to ="/shop" onClick={()=>setMobileOpen(false)}>Shop</Link>
<Link to="/location" onClick={()=>setMobileOpen(false)}>Location</Link>
<Link  to="/joinus" onClick={()=>setMobileOpen(false)}>Join Us</Link>
<Link to="/contact" onClick={()=>setMobileOpen(false)}>Contact Us</Link>
{user && user.role === 'admin' && <Link to="/admin" onClick={()=>setMobileOpen(false)}>Admin Dashboard</Link>}
<button className='login login-mobile' onClick={()=>{setMobileOpen(false); handleAuthClick()}}>{user ? 'Logout' : 'Login'}</button>
</ul>
 
</nav>
<header id='main-header'>
<Button textOnly={true} onClick={showCart}>
  <IoBag style={{ fontSize: "25px" }} />{" "}
  <span style={{ fontSize: "14px" }}>{cartquantiy}</span>
</Button>

  
    {progress ==='cart' && <Cart ref={modal}  />}

</header>
<button className='login login-desktop' onClick={handleAuthClick}>{user ? 'Logout' : 'Login'}</button>
</div>



    
)



}
export default Navbar;
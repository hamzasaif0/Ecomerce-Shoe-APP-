
import '../components/style/content.css'
import shoe from '../shoe.png'

import { useNavigate } from 'react-router-dom'
function Content(){
let nav = useNavigate();
return(
    <>
    <main className="main">

<div className='content'>
    <h1>Your Feets Deserve The Best</h1>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos, laboriosam? Commodi rem beatae harum voluptas et deserunt! Repellat atque aperiam perspiciatis numquam voluptates blanditiis sequi, error, itaque asperiores officia repudiandae voluptatibus non. Eius, aliquam?</p>
    <div className='contentbtn'>
        <button className='primary' id='heh' onClick={()=>nav('/shop')}>Shop Now</button>
        <button className='secondary'>Category</button>
    </div>
   <div className='shop'>
        <p>Availiable on :</p>
        <img src='/amazon.png'  />
        <img src='/fl.jpeg' alt="" />
        {/* <img src={flip}/> */}
    </div>
</div>
 
<div className='content-image'>
    
<img className='img-shoe'src={shoe} alt="shoe-img"  />
</div>

    </main>
    <footer className='content-footer'>
     <h1>SPOTLIGHT</h1>
     <p>Classic silhouettes and cutting-edge innovation to build your game from the ground up.</p>
     <img src='https://static.nike.com/a/images/f_auto/dpr_1.0,cs_srgb/q_auto/dpr_auto/w_1824,c_limit/f8aaccc0-9f42-4956-9b6b-3112596a9d01/nike-just-do-it.png'/>
     <div className='footerlist'>
        <div className='featured'>
        <h1>Featured</h1>
        <p>Air Force 1</p>
        <p>Jordan </p>
        <p>Air Max DN</p>
        <p>Vomero</p>
        </div>
        <div className='shoes'>
 <h1>Shoes</h1>
        <p>All Shoes</p>
        <p>Jordan Shoes </p>
        <p>Running Shoes</p>
        <p>BasketBall Shoes</p>
        </div>
        <div className='kids'>
 <h1>Featured</h1>
        <p>Infant & Toddler Shoes</p>
        <p>Kids Shoes </p>
        <p>Kids BasketBall Shoes</p>
        <p>Kids Running Shoes</p>
        </div>
     </div>
     <hr />
     <div className='lastdiv'>
        
        <div className='resources'>
            <h2>Resources</h2>
        <p>Gift Cards</p>
        <p>Find a Store</p>
        <p>Membership</p>
        <p>Nike Journal</p>
        <p>Site Feedback</p>
        </div>
        <div className='help'>
            <h2>Help</h2>
<p>Get Help</p>
<p>Order Status</p>
<p>Shipping and Delivery</p>
<p>Returns</p>
<p>Order Cancellation</p>
<p>Payment Options</p>
<p>Gift Card Balance</p>
<p>Contact Us</p>

        </div>
        <div className='company'>
            <h2>Company</h2>
<p>About Nike</p>
<p>News</p>
<p>Careers</p>
<p>Investors</p>
<p>Purpose</p>
<p>Sustainability</p>
<p>Accessibility</p>
        </div>
        <div className='discount'>
            <h2>Promotions & Discounts</h2>
<p>Student</p>
<p>Military</p>
<p>Teacher</p>
<p>First Responders & Medical Professionals</p>
<p>Birthday</p>
        </div>
     </div>
    </footer>
    </>
)





}
export default Content;
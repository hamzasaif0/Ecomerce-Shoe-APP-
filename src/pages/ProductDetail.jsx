import React, { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../components/style/productdetail.css'
import { Sizebtn } from '../components/Sizebtn';
import CartContext from '../store/CartContext';
import { carddata } from '../data/carddata';




export const ProductDetail = () => {
    const {id} = useParams();
    const product = carddata.find(data=>data.id === Number(id));
    const { additem} = useContext(CartContext);
    if (!product) {
    return <h2>Product not found</h2>;
  }
  let arr1 = [3.5,4.5,5.5,6.5,7.5,8.5,9.5,10.5,11.5,12.5,13.5,14.5 ]
  return (
   <div className='main-div'>
    <div className='shoepic'>
   <img src={product.imgurl} />
    </div>
    <div className='sizedetail'>
        <h2 className='prname'>{product.name}</h2>
        {/* <br></br> */}
        <p className='tag'>Shoe</p>
     
        <h4 className='price'>${product.price}</h4>
       <h4 className='price'>Select Size : </h4>
   <p style={{ fontWeight: 400, marginLeft: '10px', color: 'gray' }}>
  &bull; Fits small; we recommend ordering a half size up
</p>

        {/* <span>M 4.5 / W 6</span>
        <span>M 4.5 / W 6</span>
        <span>M 4.5 / W 6</span>
        <span>M 4.5 / W 6</span>
        <span>M 4.5 / W 6</span> */}
       {arr1.map((size, idx) => (
  <Sizebtn key={idx} j={size} i={size + 1.5} />
))}
        <button className='bagbtn' onClick={()=>additem(product)}>Add to Bag</button>
        <p className='ship'>Shipping : <br /> You'll see our shipping options at checkout.</p>
        <p className='pick'>Free Pickup : <br /> <Link className='linkstore' to={'https://www.nike.com'}>Find a Store</Link></p>
        <div className='colordiv'>
            <p>This product is made with at least 20% recycled content by weight</p>
        </div>
        <p className='para'>Performance-ready innovation, engineered for the city. The Nike {product.name} elevates your everyday with a stacked ReactX midsole and an ultralight outsole designed with the streets in mind. Top it all off with a sleek, breathable upper that looks as good as it feel.

<br />
<br/>

&bull;  Shown: Pure Platinum/Pure Platinum/Black/Black
<br />
<br></br>
&bull; Style: DX4215-010</p>
    </div>






   </div>
  )
}

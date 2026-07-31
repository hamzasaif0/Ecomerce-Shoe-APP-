import React, { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import '../components/style/productdetail.css'
import { Sizebtn } from '../components/Sizebtn';
import CartContext from '../store/CartContext';
import { carddata } from '../data/carddata';
import { fetchProductById } from '../api/productApi';




export const ProductDetail = () => {
    const {id} = useParams();
    const { additem } = useContext(CartContext);
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState(null);
    const [sizeError, setSizeError] = useState('');
    const [added, setAdded] = useState(false);

    useEffect(() => {
      let isMounted = true;
      setLoading(true);
      setProduct(null);
      setSelectedSize(null);
      setAdded(false);

      // Try the backend first (real MongoDB product with sizes/stock).
      // Fall back to the local static catalog so the page still works
      // if the backend isn't running yet.
      fetchProductById(id)
        .then((data) => {
          if (isMounted) setProduct(data.product);
        })
        .catch(() => {
          const fallback = carddata.find((data) => data.id === Number(id));
          if (isMounted) setProduct(fallback || null);
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });

      return () => { isMounted = false; };
    }, [id]);

    if (loading) {
      return <h2 style={{ textAlign: 'center', marginTop: '40px' }}>Loading...</h2>;
    }

    if (!product) {
    return <h2>Product not found</h2>;
  }

  const sizeOptions = product.sizes && product.sizes.length > 0
    ? product.sizes.map((s) => s.size)
    : [3.5,4.5,5.5,6.5,7.5,8.5,9.5,10.5,11.5,12.5,13.5,14.5];

  const handleAddToBag = () => {
    if (!selectedSize) {
      setSizeError('Please select a size');
      return;
    }
    setSizeError('');
    additem({ id: product._id || product.id, name: product.name, price: product.price, imgurl: product.imgurl }, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
   <div className='main-div'>
    <div className='shoepic'>
   <img src={product.imgurl} />
    </div>
    <div className='sizedetail'>
        <h2 className='prname'>{product.name}</h2>
        <p className='tag'>Shoe</p>

        <h4 className='price'>${product.price}</h4>
       <h4 className='price'>Select Size : </h4>
   <p style={{ fontWeight: 400, marginLeft: '10px', color: 'gray' }}>
  &bull; Fits small; we recommend ordering a half size up
</p>

       {sizeOptions.map((size, idx) => (
  <Sizebtn key={idx} j={size} i={size + 1.5} selected={selectedSize} onSelect={setSelectedSize} />
))}
        {sizeError && <p style={{ color: 'red' }}>{sizeError}</p>}
        <button className='bagbtn' onClick={handleAddToBag}>{added ? 'Added!' : 'Add to Bag'}</button>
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

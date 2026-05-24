import React, { useRef, useEffect, useContext } from 'react';
import { Modal } from './Modal';
import CartContext from '../store/CartContext';
import UserProgress from '../store/UserProgress';
import { Button } from './Button';
import { Cartitems } from './Cartitems';
import { Checkout } from './Checkout.jsx';
import { VscSmiley } from "react-icons/vsc";

export const Cart = () => {
  const cartModalRef = useRef();
  const checkoutModalRef = useRef();

  const { progress, hideCart } = useContext(UserProgress);
  const ctx = useContext(CartContext);

  const totalPrice = ctx.item.reduce((total, item) => total + item.price * item.quantity, 0);

  useEffect(() => {
    if (progress === 'cart') cartModalRef.current.open();
    else cartModalRef.current.close();
  }, [progress]);

  return (
    <>
      {/* Cart Modal */}
      <Modal ref={cartModalRef}>
        <h2>Your Bag</h2>
        <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {ctx.item.map(item => <Cartitems key={item.id} item={item} />)}
        </ul>
        {totalPrice === 0 && <><h4>Starting Shopping to see Item <VscSmiley /> </h4> </> }
        <p className='cart-total'>${totalPrice}</p>
        <p className='modal-actions'>
          <Button onClick={hideCart} textOnly>Close</Button>
          {ctx.item.length > 0 && <Button
  onClick={() => {
    cartModalRef.current?.close();       // close cart modal
    checkoutModalRef.current?.open();    // open checkout modal
  }}
>
  Go to Checkout
</Button>
}
        </p>
      </Modal>

      <Checkout modalref={checkoutModalRef} />
    </>
  );
};

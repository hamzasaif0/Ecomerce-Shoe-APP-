import React, { useContext, useEffect } from 'react'
import { Modal } from './Modal'
import CartContext from '../store/CartContext';
import UserProgress from '../store/UserProgress';
import { InputField } from './InputField';
import { Button } from './Button';

export const Checkout = ({ modalref }) => {
    const ctx = useContext(CartContext);
    const { progress, hideChekout } = useContext(UserProgress);

    const totalprice = ctx.item.reduce((total, item) => total + item.price * item.quantity, 0);

 useEffect(() => {
  if (progress === "checkout") {
    console.log("checkout modal should open");
    modalref.current?.open(); 
  } else {
    modalref.current?.close();
  }
}, [progress]);



    async function handlesubmit(e) {
        e.preventDefault();

        const formdata = new FormData(e.target);
        const data = Object.fromEntries(formdata.entries());
        console.log("Form data:", data);

        if (!data.email.includes('@')) {
            alert("Please enter a valid email!");
            return;
        }

        // Example: clear cart properly via context
        ctx.item.forEach(item => ctx.removeitem(item.id)); // if you have removeitem
        // OR ideally create a clearCart function in CartContext

        hideChekout();
    }

    return (
        <Modal ref={modalref}>
            <form onSubmit={handlesubmit}>
                <h2>Checkout</h2>
                <p>Total Amount: ${totalprice}</p>
                <InputField label="Full Name" type='text' id="name" name="name" required />
                <InputField label="Email Address" type='email' id='email' name="email" required />
                <InputField label="Street" type='text' id='street' name="street" required />
                
                <div className='control-row'>
                    <InputField label='Postal Code' type='text' id='postal-code' name="postal" required />
                    <InputField label="City" type="text" id="city" name="city" required />
                </div>

                <p className='modal-actions'>
                    <Button type="button" onClick={hideChekout} textOnly>Close</Button>
                    <Button type="submit">Submit</Button>
                </p>
            </form>
        </Modal>
    )
}

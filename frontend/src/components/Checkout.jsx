import React, { useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { Modal } from './Modal'
import CartContext from '../store/CartContext';
import UserProgress from '../store/UserProgress';
import AuthContext from '../store/AuthContext';
import { InputField } from './InputField';
import { Button } from './Button';
import { createOrder } from '../api/orderApi';

export const Checkout = ({ modalref }) => {
    const ctx = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const { progress, hideChekout } = useContext(UserProgress);
    const navigate = useNavigate();
    const [placing, setPlacing] = useState(false);
    const [error, setError] = useState('');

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
        setError('');

        if (!user) {
            setError('Please log in before checking out.');
            navigate('/login');
            return;
        }

        const formdata = new FormData(e.target);
        const data = Object.fromEntries(formdata.entries());

        if (!data.email.includes('@')) {
            alert("Please enter a valid email!");
            return;
        }

        setPlacing(true);
        try {
            await createOrder({
                shippingAddress: {
                    fullName: data.name,
                    phone: data.phone || '0000000000',
                    street: data.street,
                    city: data.city,
                    postalCode: data.postal,
                    country: data.country || 'Pakistan',
                },
                paymentMethod: 'COD',
            });

            await ctx.clearCart();
            alert('Order placed successfully!');
            hideChekout();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to place order, please try again.');
        } finally {
            setPlacing(false);
        }
    }

    return (
        <Modal ref={modalref}>
            <form onSubmit={handlesubmit}>
                <h2>Checkout</h2>
                <p>Total Amount: ${totalprice}</p>
                <InputField label="Full Name" type='text' id="name" name="name" required />
                <InputField label="Email Address" type='email' id='email' name="email" required />
                <InputField label="Street" type='text' id='street' name="street" required />
                
                <InputField label="Phone" type='text' id='phone' name="phone" required />

                <div className='control-row'>
                    <InputField label='Postal Code' type='text' id='postal-code' name="postal" required />
                    <InputField label="City" type="text" id="city" name="city" required />
                </div>

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <p className='modal-actions'>
                    <Button type="button" onClick={hideChekout} textOnly>Close</Button>
                    <Button type="submit" disabled={placing}>{placing ? 'Placing order...' : 'Submit'}</Button>
                </p>
            </form>
        </Modal>
    )
}

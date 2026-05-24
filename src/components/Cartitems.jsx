import React, { useContext } from 'react'
import CartContext from '../store/CartContext'

export const Cartitems = ({item}) => {
    const {additem , removeitem} = useContext(CartContext);
  return (
    <li className='cart-item' key={item.id}>
        <p> {item.name} - {item.quantity} x ${item.price}  </p>
        <p className='cart-item-actions'>&nbsp;<button onClick={()=>removeitem(item.id)}>-</button><span>Quantity</span><button onClick={()=>additem(item)}>+</button></p>
    
    </li>
  )
}

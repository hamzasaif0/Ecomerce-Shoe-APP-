import React from "react";
import { useContext } from 'react'
import './style/menucard.css'
// index.js or App.js
// import 'bootstrap/dist/css/bootstrap.min.css';
import CartContext from '../store/CartContext'
import { useNavigate } from "react-router-dom";
export const MenuCards = ({ id,imgurl, name, price }) => {
  const {additem} = useContext(CartContext);
    function handlecartitem (){
        const itemed = {
           id:id,
           imgurl : imgurl,
           name : name,
           price  : price
    }
         additem(itemed);
         console.log("added ",id);
    }
  const navigate = useNavigate();

  return (
    <div className="menu-card-container">
      <div className="card menu-card">
        <img src={imgurl} alt={name} onClick={()=>navigate(`/products/${id}`)} style={{cursor:'pointer'}}/>
       <div className="card-body menu-card-body">
  <h5>{name}</h5>
  <p>${price}</p>
  <button className="menu-card-btn"   type="button" onClick={()=>handlecartitem()}>Add to Bag</button>
</div>

      </div>
    </div>
  );
};

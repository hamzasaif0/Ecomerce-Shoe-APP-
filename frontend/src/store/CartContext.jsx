import React, { createContext, useReducer, useContext, useEffect, useCallback } from 'react'
import AuthContext from './AuthContext';
import { fetchCart, addToCart as addToCartApi, updateCartItem as updateCartItemApi, removeCartItem as removeCartItemApi, clearCart as clearCartApi } from '../api/cartApi';

const CartContext = createContext({
    item :[],
    additem:(item, size)=>{},
    removeitem : (id)=>{},
    clearCart: ()=>{},
    loading: false,
})

// Local (guest) reducer - used when no user is logged in, mirrors original behaviour
function CartReducer (state , action){
    if(action.type ==='Additem'){
           const existingitemindex = state.item.findIndex((item )=> item.id === action.item.id && item.size === action.size);
           const updateditems = [...state.item];
            if(existingitemindex > -1){
            const existingitem = state.item[existingitemindex];
            const updateditem = {
                ...existingitem,
                    quantity : existingitem.quantity+1
            }
            updateditems[existingitemindex] = updateditem
            }
            else{
          updateditems.push({...action.item , size: action.size, quantity:1})
            }
            return {...state , item:updateditems}
    }
    if(action.type === "Removeitem"){
        const existingitemindex = state.item.findIndex((item )=> item.id === action.id);
        const Cartitem = state.item[existingitemindex];
          const updateItems = [...state.item];
        if(Cartitem.quantity === 1){
            updateItems.splice(existingitemindex , 1);
        }
        else{
           const  updateItem ={
                ...Cartitem,
                quantity : Cartitem.quantity-1
            }
            updateItems[existingitemindex] = updateItem
        }
        return {...state , item : updateItems};
    }
    if(action.type === 'Clear'){
        return { ...state, item: [] };
    }
    if(action.type === 'Set'){
        return { ...state, item: action.items };
    }
return state;
}

// Maps a backend cart document's items into the shape the UI components expect
function mapBackendItems(cart) {
  return (cart?.items || []).map((i) => ({
    id: i.product,
    _cartItemId: i._id,
    name: i.name,
    imgurl: i.imgurl,
    price: i.price,
    size: i.size,
    quantity: i.quantity,
  }));
}

export const CartContextProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [state, dispatch] = useReducer(CartReducer, { item: [] });
  const [loading, setLoading] = React.useState(false);

  // Load the persisted cart from the backend whenever a user logs in
  const loadServerCart = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await fetchCart();
      dispatch({ type: 'Set', items: mapBackendItems(data.cart) });
    } catch (error) {
      console.error('Failed to load cart', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadServerCart();
    } else {
      dispatch({ type: 'Clear' });
    }
  }, [user, loadServerCart]);

  async function additemHandler(item, size) {
    if (user) {
      try {
        const data = await addToCartApi(item.id, size, 1);
        dispatch({ type: 'Set', items: mapBackendItems(data.cart) });
        return;
      } catch (error) {
        console.error('Failed to add item to server cart', error);
      }
    }
    dispatch({ type: 'Additem', item, size });
  }

  async function removeitemHandler(id) {
    if (user) {
      const existing = state.item.find((i) => i.id === id);
      try {
        if (existing && existing.quantity > 1) {
          const data = await updateCartItemApi(existing._cartItemId, existing.quantity - 1);
          dispatch({ type: 'Set', items: mapBackendItems(data.cart) });
        } else if (existing) {
          const data = await removeCartItemApi(existing._cartItemId);
          dispatch({ type: 'Set', items: mapBackendItems(data.cart) });
        }
        return;
      } catch (error) {
        console.error('Failed to remove item from server cart', error);
      }
    }
    dispatch({ type: 'Removeitem', id });
  }

  async function clearCartHandler() {
    if (user) {
      try {
        await clearCartApi();
      } catch (error) {
        console.error('Failed to clear server cart', error);
      }
    }
    dispatch({ type: 'Clear' });
  }

  const contextValue = {
    item: state.item,
    additem: additemHandler,
    removeitem: removeitemHandler,
    clearCart: clearCartHandler,
    loading,
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;

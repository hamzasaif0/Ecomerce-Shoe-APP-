import React from 'react'
import { createContext , useReducer } from 'react'
const CartContext = createContext({
    item :[],
    additem:(item)=>{},
    removeitem : (id)=>{}
})
function CartReducer (state , action){
    if(action.type ==='Additem'){
      console.log("added item");
           const existingitemindex = state.item.findIndex((item )=> item.id === action.item.id);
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
          updateditems.push({...action.item , quantity:1})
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
return state;

}

export const CartContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(CartReducer, { item: [] });

  function additemHandler(item) {
    dispatch({ type: 'Additem', item });
  }

  function removeitemHandler(id) {
    dispatch({ type: 'Removeitem', id });
  }

  const contextValue = {
    item: state.item,
    additem: additemHandler,
    removeitem: removeitemHandler
  };
  console.log(contextValue);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;

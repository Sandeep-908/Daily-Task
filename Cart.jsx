// Shopping Cart Using useReducer 
import { useReducer } from "react"

function reducer(state,action){
    switch(action.type){
        case "add":
            return {
                items: state.items + 1
            };
                default:
                    return state;
    }
}
function Cart(){
    const [state,dispatch]=useReducer(reducer,
        {
        items:0
        });
    return(
        <>
        <h2>Shopping Cart using useReducer </h2>
          <h2> Cart Items: {state.items}</h2>
          
          <button onClick={()=> dispatch({type:"add"})}>
            Add Item
          </button>
        </>
      
    )
}
export default Cart;
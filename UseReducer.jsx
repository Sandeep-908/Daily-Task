// UseReducer 
import { useReducer } from "react"

function reducer(state,action){
    switch(action.type){
        case "deposit":
            return {
                balance: state.balance +100
            };
                default:
                    return state;
    }
}
function State(){
    const [state,dispatch]=useReducer(reducer,
        {
        balance:1000
        });
    return(
        <>
        <h2> useReducer Example </h2>
          <h2> Balance: {state.balance}</h2>
          
          <button onClick={()=> dispatch({type:"deposit"})}>
            Deposit
          </button>
        </>
      
    )
}
export default State;
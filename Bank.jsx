// Manage Complex  State Using useReducer 
import { useReducer } from "react"

function reducer(state,action){
    switch(action.type){
        case "deposit":
            return {
                balance: state.balance +500
            };
                default:
                    return state;
    }
}
function Bank(){
    const [state,dispatch]=useReducer(reducer,
        {
        balance:1000
        });
    return(
        <>
        <h2>Manage Complex State using useReducer </h2>
          <h2> Balance: ${state.balance}</h2>
          
          <button onClick={()=> dispatch({type:"deposit"})}>
            Deposit
          </button>
        </>
      
    )
}
export default Bank;
// Light ON/OFF 
// Create Reducer functions with Different Action Types 

import { useReducer } from "react";
function reducer(state,action){
    switch(action.type){
        case "on":
            return {status:"ON"};
            case "off":
                return{status: "OFF"};
                default:
                    return state;
    }
}
function Light(){
    const [state,dispatch]=useReducer(reducer,{status:"OFF"});
    return(
        <>
        <h2>Create Reducer functions Light ON/OFF</h2>
          <h2>Light: {state.status}</h2>
          <button onClick={()=> dispatch({type:"on"})}>
            ON
          </button>
          
          <button onClick={()=> dispatch({type:"off"})}>
            OFF
          </button>
        </>
      
    )
}
export default Light;
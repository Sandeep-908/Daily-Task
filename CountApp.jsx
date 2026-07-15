// Create Reducer functions with Different Action Types 

import { useReducer } from "react";
function reducer(state,action){
    switch(action.type){
        case "increment":
            return {count:state.count +1};
            case "decrement":
                return{count:state.count -1};
                default:
                    return state;
    }
}
function CountApp(){
    const [state,dispatch]=useReducer(reducer,{count:0});
    return(
        <>
        <h2>Create Reducer functions Incre/Decre</h2>
          <h2>{state.count}</h2>
          <button onClick={()=> dispatch({type:"increment"})}>
            +
          </button>
          
          <button onClick={()=> dispatch({type:"decrement"})}>
            -
          </button>
        </>
      
    )
}
export default CountApp;
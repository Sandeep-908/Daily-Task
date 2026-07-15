// Counter Reducer 

import { useReducer } from "react";
function reducer(state,action){
    if(action,type == "increment"){
        return{count:state.count + 1};
    }
    return state;
}
function CounterReducer (){
    const[state,dispatch]=useReducer(reducer,{count:0});

    return(
        <>
        <h3>UseReducer</h3>
        <h2>Count:{state.count} </h2>

        <button onClick={() => dispatch({type:"increment"})}>
            Increment
        </button>
        
        </>
    );
}
export default CounterReducer;
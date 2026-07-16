import { useReducer } from "react";
function reducer(state,action){
    switch(action.type){
        case "increment":
            return {count:state.count +5};
            case "decrement":
                return{count:state.count -2};
                default:
                    return state;
    }
}
function CoApp(){
    const [state,dispatch]=useReducer(reducer,{count:0});
    return(
        <>
        <h1>UseReducer Example </h1>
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
export default CoApp;
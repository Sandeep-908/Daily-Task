// Difference Between Usestate & Usereducer 
import { useState } from "react";

function Counter1(){
    const [count,setCount]=useState(0);
    return(
        <>
        <h3>Difference Between useState And useReducer </h3>
        <h4>Usestate</h4>
        <h2>Count : {count} </h2>
        <button onClick={()=> setCount(count +1)}> 
            Increment
        </button>
        
        </>
    );
}
export default Counter1;
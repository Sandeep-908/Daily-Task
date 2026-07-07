// Update UI using  state 

import { useState } from "react";
function Counter(){
    const[number,setNumber]=useState(1);
    return(
        <>
        <h2>{number}</h2>
        <button onClick={()=>setNumber(number +1)}>
            Increase
        </button>
        </>
    )
}
export default Counter;
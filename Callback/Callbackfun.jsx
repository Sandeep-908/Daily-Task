// Prevent Unnecessary Recreation of Functions 
import { useState, useCallback } from "react";
function UserCallbackFunction(){
    const [count,setCount]=useState(0);
    const printMessage=useCallback(()=>{
        console.log("Hello React");
    },[]);
    return(
        <>
        <h1>Prevent Function Recreation </h1>
        <h2>Count:{count} </h2>
        <button onClick={()=>setCount(count +1)}>
        Increment
        </button>

        <button onClick={printMessage}>
        Print Message
        </button>
        </>
    );
}
export default UserCallbackFunction;

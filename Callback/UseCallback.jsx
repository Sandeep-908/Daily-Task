import { useState, useCallback } from "react";
function UseCallback(){
    const [count,setCount]=useState(0);
    const showMessage=useCallback(()=>{
        console.log("Hello Sandeep");
    },[]);
    return(
        <>
        <h1>useCallback Example</h1>
        <h2>Count:{count} </h2>
        <button onClick={()=>setCount(count +1)}>
        Increment
        </button>

        <button onClick={showMessage}>
        Show Message
        </button>
        </>
    );
}
export default UseCallback;
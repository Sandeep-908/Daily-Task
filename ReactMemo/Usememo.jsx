// Optimize Expensive calculations 
import { useState,useMemo } from "react";
function UseMemoEx(){
    const[count,setCount]=useState(0);
    const [number,setNumber]=useState(5);
    const square=useMemo(()=>{
        console.log("Calculating Square..");
        return number * number;
    },[number]);
    return(
        <>
        <h1>useMemo Example</h1>
        <h2>Square :{square} </h2>
        <button onClick={() => setCount(count+1)}>
            Count :{count}
        </button>

        <button onClick={() => setNumber(number+1)}>
    Change Number
        </button>
        
        
        </>
    );
}
export default UseMemoEx;
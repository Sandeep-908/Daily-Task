// Implemented react memo To prevent Unnecessary Re-renders 

import { useState,memo } from "react";
const Employee =memo(function Employee({name}){
    console.log("Employee Component Rendered");
    return(
        <>
        <h2>Employee Name: {name}</h2>
        </>
    );
}
);
function ReactMemoEx(){
    const[count,setCount]=useState(0);
    return(
        <>
        <h1>React.memo()Example</h1>
        <button onClick={() => setCount(count + 1)}>
            Count: {count}
        </button>
        <Employee name="Sandeep" />
        
        </>
    );
}
export default ReactMemoEx
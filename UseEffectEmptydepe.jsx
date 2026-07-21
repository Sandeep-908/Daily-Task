// Use Effect with an empty dependency array 

import { useEffect,useState } from "react";
function UseEffectEmpty(){
    const [count,setCount]=useState(0);

    useEffect(()=>{
        console.log("Component Loaded");
    });
    function increaseCount(){
        setCount(count +5);
    }
    return(
        <div>
            <h1>useEffect With Empty Dependency</h1>
            <h2>Count :{count} </h2>
            <button onClick={increaseCount}>
                Increment
            </button>
        </div>
    );
}
export default UseEffectEmpty;
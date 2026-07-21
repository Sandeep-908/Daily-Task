// UseEffect with dependency 

import { useEffect,useState } from "react";
function UseEffectDependency(){
    const [count,setCount]=useState(0);

    useEffect(()=>{
        console.log("Count Changed :" ,count);
    },[count]);
    function increaseCount(){
        setCount(count +20);
    }
    return(
        <div>
            <h1>useEffect With  Dependency</h1>
            <h2>Count :{count} </h2>
            <button onClick={increaseCount}>
                Increment
            </button>
        </div>
    );
}
export default UseEffectDependency;
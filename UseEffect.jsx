// UseEffect without Dependency 
import { useEffect,useState } from "react";
function UseEffect(){
    const [count,setCount]=useState(0);

    useEffect(()=>{
        console.log("Component Rendered");
    });
    function increaseCount(){
        setCount(count +1);
    }
    return(
        <div>
            <h1>useEffect Without Dependency</h1>
            <h2>Count :{count} </h2>
            <button onClick={increaseCount}>
                Increment
            </button>
        </div>
    );
}
export default UseEffect;
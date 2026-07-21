// CleanUp Function in Useeffect 
import { useEffect,useState } from "react";
function CleanUp(){
    const[time,setTime]=useState(0);
    useEffect (()=>{
        const timer =setInterval(() => {
            setTimeout((prevTime)=> prevTime +1);
            
        }, 1000);
        return () =>{
            clearInterval(timer);
            console.log("Timer Stopped");
        };
    },[]);
    return(
        <div>
            <h1>CleanUp Function Example</h1>
            <h2>Timer : {time} Seconds</h2>
            <p>Timer updates every second</p>
        </div>
    );

}
export default CleanUp;
// Demonstrating  Local State 
import { useState } from "react";
function Login(){
    const[status,setStatus]=useState("Logged out");
    return(
        <div>
            <h2>Status :{status} </h2>
            <button onClick={()=>setStatus("Logged In")}>
                Login
            </button>
            
             <button onClick={()=>setStatus("Logged Out")}>
                Logout
            </button>
        </div>
    )
}
export default Login;
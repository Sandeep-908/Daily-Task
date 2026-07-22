// TextField 
import { useState } from "react";
function TextField(){
    const [username,setUsername]=useState("");
    function handleInput (event){
        setUsername(event.target.value);
    }
    return(
        <div>
            <h1>Login Form</h1>
            <label>
                UserName
            </label>
            <br />

            <input type="text"
             placeholder="Enter Username"
             value={username}
             onChange={handleInput}
             
             />
             <h3>Username :{username} </h3>
        </div>
    );
}
export default TextField;
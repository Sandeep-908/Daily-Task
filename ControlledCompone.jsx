// Create Controlled components using React state
import { useState } from "react"; 
function ControlledCompo(){
    const[name,setName]=useState("");
    function handleChange(event){
        setName(event.target.value);
    }
    return(
        <div>
            <h1>Controlled Component</h1>
            <label >Name:</label>
            <input type="text" 
            value={name}
            onChange={handleChange}
            placeholder="Enter Name"
            
            />
            <h3>Entered Name :{name} </h3>
        </div>
    );
}
export default ControlledCompo;

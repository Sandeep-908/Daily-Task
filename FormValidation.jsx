// Form Validation Example 
import { useState } from "react";
function FormValid(){
    const[name,setName]=useState("");
    const[error,setError]=useState("");
    function handleSubmit(){
        if(name ===""){
            setError("Name is required")
        }
        else{
            setError("");
            alert("Form Submitted");
        }
    }
    return(
        <div>
            <h2>Registration Form</h2>
            <input type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            
            />
            <br /> <br />
            <button onClick={handleSubmit}>
                Submit
            </button>
            <p>{error} </p>
        </div>
    );
}
export default FormValid;
// Radio Button Example 
import { useState } from "react";
function RadioBtn(){
    const[gender,setGender]=useState("");
    return(
        <div>
            <h2>Select Gender</h2>
            <input 
            type="radio" 
            value="Male"
            onChange={(e) =>
                setGender(e.target.value)
            }
            
            /> Male
            <input 
            type="radio" 
            value="Female"
            onChange={(e) =>
                setGender(e.target.value)
            }
            
            /> Female
            <h3>Selected:{gender} </h3>
        </div>
    );
}
export default RadioBtn;
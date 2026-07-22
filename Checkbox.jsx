// Checkbox Example 
import { useState } from "react";
function Checkbox(){
    const[checked,setChecked]=useState(false);
    return(
        <div>
            <h2> Terms & Conditions</h2>
            <input type="checkbox" 
            onChange={(e) =>
                setChecked(e.target.value)
            } /> I Agree
            <h3>
                {checked ? "Accepted" : "Not Accepted"}
            </h3>

        </div>
    );
}
export default Checkbox;
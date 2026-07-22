// Dropdown Example 
import { useState } from "react";
function Dropdown(){
    const[course,setCourse]=useState("");
    return(
        <div>
            <h2>Select Course</h2>
            <select onChange={(e)=>setCourse(e.target.value)}>
                <option value="">Select</option>
                <option value="React">React</option>
                <option value="Java">Java</option>
                <option value="Python">Python</option>
                <option value=".Net">.Net</option>

            </select>
            <h3>Course :{course} </h3>
        </div>
    );
}
export default Dropdown;
// Update LS using Usestate 

import { useState } from "react";
function Name(){
    const[name,setName]=useState("Sandeep");
    return(
        <div >
            <h2> Name :{name} </h2>
            <button onClick={()=> setName("React Developer")}>
                Name Change
            </button>

        </div>
    )
}
export default Name;
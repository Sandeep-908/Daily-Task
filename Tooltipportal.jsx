// Build Tooltip Using React Portals 
import { useState } from "react";
import { createPortal } from "react-dom";

function TooltipPortal(){
    const [show,setShow]=useState(false);
    return(
        <>
        <button 
        onMouseLeave={() => setShow(false)}
        onMouseEnter={() => setShow (true)}>
        
            Hover Me
        </button>
        {show &&
        createPortal(
            <div style={{
                position:"fixed",
                top:"80px",
                left:"100px"
            }}>
            <h2>This is a  Tooltip</h2>
        

            </div>,
            document.body

        )
        }
        </>
    );
}
export default TooltipPortal;
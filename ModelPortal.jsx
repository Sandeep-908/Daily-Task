import { useState } from "react";
import { createPortal } from "react-dom";
function ModalPortal(){
    const[open,setOpen]=useState(false);
    
    return(
        <>
        <button onClick={() => setOpen(true)}>
            Open Modal
        </button>
        {open &&
         createPortal(
            <div>
                <h2>Welcome to React Portal</h2>
                 <button onClick={() => setOpen(false)}>
            Close
        </button>
            </div>,
             document.body
        )}
        </>
    );
}
export default ModalPortal;
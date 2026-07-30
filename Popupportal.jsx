// Popup Portal; Using React Portal 
import { useState } from "react";
import { createPortal } from "react-dom";

function PopupPortal(){
    const [show,setShow]=useState(false);
    return(
        <>
        <button onClick={() => setShow(true)}>
            Open Popup
        </button>
        {show &&
        createPortal(
            <div style={{
                position:"fixed",
                top:"100px",
            }}>
            <h2>This is a Popup</h2>
            <button onClick={() =>setShow(false)}>Close</button>

            </div>,
            document.body

        )
        }
        </>
    );
}
export default PopupPortal;
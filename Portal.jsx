// Portal Using ReactDOM.createPortal()

import {createPortal} from "react-dom";
function Portal(){
    return(
        <>
        <h1>React Portal Example</h1>
        {createPortal(
            <h2>Hello from Portal</h2>,
            document.getElementById("portal-root")

        )}
        </>
    );
}

export default Portal;
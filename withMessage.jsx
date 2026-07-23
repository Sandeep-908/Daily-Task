// Create A Resuable HOC
import React from "react";

function Welcome(){
    return <h2>Welcome TO Ract</h2>;
}
function withMessage(Component){
    return function(){
        return(
            <div>
                <h1>Higher Order Components</h1>
                <Component/>
            </div>
        );
    };
}
const EnhancedComponent=withMessage(Welcome);
function ResuableHOC(){
    return <EnhancedComponent/>
}
export default ResuableHOC;
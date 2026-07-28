/* <React.Fragment></React.Fragment> and the ShortHand <>...</> syntax
     */
import React from 'react';
function FragSyntax(){
    return(
        <>
        <h1>React Fragment Syntax Example</h1>
        <React.Fragment>
            <h1>Using React . Fragment</h1>
            <p>This is the full Fragment syntax.</p>
        </React.Fragment>
        <hr />
        <>
        <h2>Using Shorthand Fragment</h2>
        <p>This is the Shorthand Syntax</p>
        </>
        </>
    );
}
export default FragSyntax;
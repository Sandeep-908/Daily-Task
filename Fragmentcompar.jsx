// Fragment comparison 
import  React from 'react';
function FragmentCom(){
    return(
    <>
    <h1>Normal HTML Wrappers</h1>
    <div>
        <h2>Student Name: Sandeep</h2>
        <p>Course: React JS</p>
    </div>
    <hr />
    <h1>React Fragment</h1>
    <React.Fragment>
    <h2>Student Name:Rahul</h2>
    <p>Course: ReactJS</p>
    </React.Fragment>
    </>
    );
}
export default FragmentCom
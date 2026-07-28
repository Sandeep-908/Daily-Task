// Create Component using Fragment to avoid Unnecessary DOM Elememts 
function Student(){
    return(
        <>
        <h1>React Fragment Example</h1>
        <h2>Name: Sandeep</h2>
        <p>Course: React JS</p>
        <hr />
        <h2>Name: Sandhya</h2>
        <p>Course: Java</p>
       <hr />
     <h2>Name: Santhosh</h2>
        <p>Course: Python</p>
        
        </>
    );
}
export default Student;
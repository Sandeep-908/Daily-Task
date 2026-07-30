// Pass Parameters to Event Handlers 
function ParameterEvent(){
    function showStudent(name){
        alert("Student Name :" + name);

    }
    return (
        <>
        
            <h1>Student List</h1>
        <button onClick={()=>showStudent("Sandeep") }>
            Student 1
        </button>
         <button onClick={()=>showStudent("Rahul") }>
            Student 2
        </button>
        
        </>
    );
}
export default ParameterEvent;
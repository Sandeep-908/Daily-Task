// Compare Inline Event handling and Function Reference 
function EventCompare(){
    function showMessage(){
 alert("Function Reference");

    }
   
    return (
        <>
        
            <h1>Event Handling</h1>
        <button onClick={showMessage }>
            Functional Reference
        </button>
         <button onClick={()=>alert("Inline Event") }>
            Inline Event
        </button>
        
        </>
    );
}
export default EventCompare;

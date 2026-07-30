// Event Binding In Functional Component 

function EventBinding(){
    function showMessage(){
        alert("Button clicked");
    }
    return(
        <>
        <h1>Event Binding</h1>
        <button onClick={showMessage}>
            Click Me
        </button>
        
        </>
    );
}
export default EventBinding;
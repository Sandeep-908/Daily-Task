// Understand Event Handling in Class Component 
import React,{Component} from "react";

class EventClass extends Component{
    showMessage(){
      alert("Button clicked");
    }
    render(){
    return(
        <>
        <h1>Class Component Event</h1>
        <button onClick={() => this.showMessage()}>
            Click Me
        </button>
        
        </>
    );
}
}
export default EventClass;
    

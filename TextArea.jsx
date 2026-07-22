// Text Area
import { useState } from "react";
function TextArea(){
    const[feedback,setFeedback]=useState("");
    function handleFeedback(event){
        setFeedback(event.target.value);
    }
    return(
        <div>
            <h1>Feedback Form</h1>
            <textarea 
            rows="5"
            cols="30"
            placeholder="Enter  Your Feedback"
            value={feedback}
            onChange={handleFeedback}
            
            ></textarea>
            <h3>Your Feedback</h3>
            <p>{feedback} </p>
        </div>
    );
}
export default TextArea;
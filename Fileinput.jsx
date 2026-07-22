// File Input Example 
import { useState } from "react";
function FileInput (){
    const[fileName,setFileName]=useState("");
    function handleFile(event){
        setFileName(event.target.files[0].name);
    }
    return(
        <div>
            <h2>Upload Resume</h2>
            <input type="file" 
            onChange={handleFile}
            
            />
            <h1>File :{fileName} </h1>
        </div>
    );
}
export default FileInput;
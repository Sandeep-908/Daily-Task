// Implement Events (onclick,onchange,onsubmit,onfocus,onblur)

import { useState } from "react";
 
function EventExample() {
  const [name, setName] = useState("");
 
  function submitForm(e) {
    e.preventDefault();
    alert("Form Submitted");
  }
 
  return (
    <>
      <h2>Student Form</h2>
 
      <form onSubmit={submitForm}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onFocus={() => console.log("Input Focused")}
          onBlur={() => console.log("Input Blurred")}
        />
 
        <br /><br />
 
        <button type="submit">Submit</button>
      </form>
 
      <button onClick={() => alert("Button Clicked")}>
        Click Me
      </button>
    </>
  );
}
 
export default EventExample;
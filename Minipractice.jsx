import { useState } from "react";
import { createPortal } from "react-dom";
 
function ModalPopup() {
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");
 
  function submitForm(e) {
    e.preventDefault();
    alert("Welcome " + name);
    setShow(false);
  }
 
  return (
    <>
      <button onClick={() => setShow(true)}>Open Modal</button>
 
      {show &&
        createPortal(
          <div
            style={{
              position: "fixed",
              top: "100px",
              left: "100px",
              background: "white",
              padding: "20px",
              border: "1px solid black",
            }}
          >
            <h2>Login Form</h2>
 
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
              <button type="button" onClick={() => setShow(false)}>
                Close
              </button>
            </form>
          </div>,
          document.body
        )}
    </>
  );
}
 
export default ModalPopup;
import { useEffect } from "react";
 
function BeforeAfterTranspile() {
  useEffect(() => {
    // Before Transpilation (ES6)
    const name = "Sandeep";
    const greet = () => `Hello ${name}`;
 
    // After Transpilation (ES5)
    var user = "Sandeep";
    function welcome() {
      return "Hello " + user;
    }
 
    console.log("Before:", greet());
    console.log("After:", welcome());
  }, []);
 
  return (
    <>
      <h1>Before vs After Transpilation</h1>
 
      <h3>Before</h3>
      <p>ES6 Features</p>
 
      <h3>After</h3>
      <p>ES5 Compatible Code</p>
 
      <p>Both produce the same output.</p>
    </>
  );
}
 
export default BeforeAfterTranspile;
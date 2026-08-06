import { useEffect } from "react";
 
function BabelTranspile() {
  useEffect(() => {
    const user = "Sandeep";
 
    console.log("ES6 Code:");
    console.log(`Welcome ${user}`);
 
    console.log("ES5 Code:");
    console.log("Welcome " + user);
  }, []);
 
  return (
    <>
      <h1>Babel Transpilation</h1>
 
      <h3>ES6</h3>
      <p>{`Welcome Sandeep`}</p>
 
      <h3>ES5</h3>
      <p>{"Welcome " + "Sandeep"}</p>
 
      <p>Open the browser console to view the output.</p>
    </>
  );
}
 
export default BabelTranspile;
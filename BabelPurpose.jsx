import { useEffect } from "react";
 
function BabelPurpose() {
  useEffect(() => {
    const language = "Modern JavaScript";
 
    console.log("Before Babel:", language);
    console.log("After Babel: Compatible with older browsers");
  }, []);
 
  return (
    <>
      <h1>Babel Purpose</h1>
 
      <h3>Input</h3>
      <p>Modern JavaScript (ES6+)</p>
 
      <h3>Output</h3>
      <p>Browser Compatible JavaScript (ES5)</p>
 
      <p>Open the browser console to view the output.</p>
    </>
  );
}
 
export default BabelPurpose;
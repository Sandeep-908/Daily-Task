// Entry and Output Configuration 
import { useEffect } from "react";
 
function EntryOutput() {
  useEffect(() => {
    function welcome() {
      console.log("Welcome to Webpack");
    }
 
    function entry() {
      console.log("Entry File Executed");
    }
 
    welcome();
    entry();
 
    // Entry : EntryOutput.jsx
    // Output : dist/bundle.js
  }, []);
 
  return (
    <>
      <h1>Entry and Output Configuration</h1>
      <p>Open the browser console to view the output.</p>
      <p>Webpack starts bundling from the entry file.</p>
      <p>The final bundled file is generated in the output folder.</p>
    </>
  );
}
 
export default EntryOutput;
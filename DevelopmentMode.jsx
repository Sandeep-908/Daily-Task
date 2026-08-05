// Development mode vs production Mode 
import { useEffect } from "react";
 
function DevelopmentProduction() {
  useEffect(() => {
    const mode = "Development";
 
    console.log("Current Mode:", mode);
 
    if (mode === "Development") {
      console.log("Fast build with detailed error messages.");
    } else {
      console.log("Optimized build for production.");
    }
  }, []);
 
  return (
    <>
      <h1>Development vs Production</h1>
 
      <h3>Current Mode</h3>
      <p>Development</p>
 
      <h3>Features</h3>
      <p>Fast Build</p>
      <p>Detailed Errors</p>
 
      <p>Open the browser console to view the output.</p>
    </>
  );
}
 
export default DevelopmentProduction;
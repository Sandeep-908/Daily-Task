import { useEffect } from "react";
 
function AnalyzeBundle() {
  useEffect(() => {
    const bundle = "bundle.js";
    const folder = "dist";
 
    console.log("Generated File:", bundle);
    console.log("Stored In:", folder);
    console.log("Bundle contains optimized application code.");
  }, []);
 
  return (
    <>
      <h1>Analyze Generated Bundle</h1>
 
      <h3>Bundle File</h3>
      <p>bundle.js</p>
 
      <h3>Output Folder</h3>
      <p>dist</p>
 
      <p>Webpack creates an optimized bundle after the build.</p>
    </>
  );
}
 
export default AnalyzeBundle;
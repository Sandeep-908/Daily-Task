import { useEffect } from "react";
 
function BabelWebpack() {
  useEffect(() => {
    const tool1 = "Webpack";
    const tool2 = "Babel";
 
    console.log("Webpack bundles project files.");
    console.log("Babel converts ES6+ to ES5.");
    console.log(tool1 + " + " + tool2 + " work together.");
  }, []);
 
  return (
    <>
      <h1>Babel with Webpack</h1>
 
      <h3>Webpack</h3>
      <p>Bundles project files</p>
 
      <h3>Babel</h3>
      <p>Transpiles modern JavaScript</p>
 
      <p>Webpack uses Babel to process JavaScript files.</p>
    </>
  );
}
 
export default BabelWebpack;
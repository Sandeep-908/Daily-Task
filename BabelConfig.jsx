
import { useEffect } from "react";
 
function BabelConfig() {
  useEffect(() => {
    const config = {
      presets: ["@babel/preset-env"],
    };
 
    console.log("Babel Configuration");
    console.log(config);
    console.log("Preset:", config.presets[0]);
  }, []);
 
  return (
    <>
      <h1>Configure Babel</h1>
 
      <h3>Configuration File</h3>
      <p>babel.config.json</p>
 
      <h3>Preset</h3>
      <p>@babel/preset-env</p>
 
      <p>Open the browser console to view the output.</p>
    </>
  );
}
 
export default BabelConfig;
 
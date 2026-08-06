import { useEffect } from "react";
 
function BabelPresetPlugin() {
  useEffect(() => {
    const preset = "@babel/preset-env";
    const plugin = "@babel/plugin-transform-arrow-functions";
 
    console.log("Preset:", preset);
    console.log("Plugin:", plugin);
  }, []);
 
  return (
    <>
      <h1>Babel Presets and Plugins</h1>
 
      <h3>Preset</h3>
      <p>@babel/preset-env</p>
 
      <h3>Plugin</h3>
      <p>@babel/plugin-transform-arrow-functions</p>
 
      <p>Open the browser console to view the output.</p>
    </>
  );
}
 
export default BabelPresetPlugin;
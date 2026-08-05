import { useEffect } from "react";
 
function LoadersPlugins() {
  useEffect(() => {
    const loader = "CSS Loader";
    const plugin = "HtmlWebpackPlugin";
 
    console.log("Loader:", loader);
    console.log("Plugin:", plugin);
 
    console.log(loader + " processes CSS files.");
    console.log(plugin + " generates HTML automatically.");
  }, []);
 
  return (
    <>
      <h1>Loaders and Plugins</h1>
 
      <h3>Loader</h3>
      <p>CSS Loader</p>
 
      <h3>Plugin</h3>
      <p>HtmlWebpackPlugin</p>
 
      <p>Open the browser console to view the output.</p>
    </>
  );
}
 
export default LoadersPlugins;
import { useEffect } from "react";
 
function AssetManagement() {
  useEffect(() => {
    const image = "logo.png";
    const css = "style.css";
    const font = "Roboto.ttf";
 
    console.log("Image:", image);
    console.log("CSS:", css);
    console.log("Font:", font);
 
    console.log("Webpack bundles and manages these assets.");
  }, []);
 
  return (
    <>
      <h1>Asset Management</h1>
 
      <h3>Assets Used</h3>
      <p>logo.png</p>
      <p>style.css</p>
      <p>Roboto.ttf</p>
 
      <p>Open the browser console to view the output.</p>
    </>
  );
}
 
export default AssetManagement;
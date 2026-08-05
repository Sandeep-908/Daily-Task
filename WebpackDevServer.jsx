// Configure WebPack DevServer 
import { useEffect } from "react";
 
function WebpackDevServer() {
  useEffect(() => {
    const server = "Webpack Dev Server";
    const port = 3000;
 
    console.log("Server:", server);
    console.log("Running on Port:", port);
    console.log("Application reloads automatically after changes.");
  }, []);
 
  return (
    <>
      <h1>Webpack Dev Server</h1>
 
      <h3>Server Name</h3>
      <p>Webpack Dev Server</p>
 
      <h3>Port</h3>
      <p>3000</p>
 
      <p>Supports automatic reload during development.</p>
    </>
  );
}
 
export default WebpackDevServer;
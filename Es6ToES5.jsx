import { useEffect } from "react";
 
function ES6ToES5() {
useEffect(() => {
// ES6
const name = "Sandeep";
const greet = () => `Hello ${name}`;
 
// ES5 Equivalent
var user = "Sandeep";
function welcome() {
return "Hello " + user;
}
 
console.log("ES6:", greet());
console.log("ES5:", welcome());
}, []);
 
return (
<>
<h1>ES6 to ES5 Conversion</h1>
 
<h3>ES6</h3>
<p>const and Arrow Function</p>
 
<h3>ES5</h3>
<p>var and Normal Function</p>
 
<p>Open the browser console to view the output.</p>
</>
);
}
 
export default ES6ToES5;
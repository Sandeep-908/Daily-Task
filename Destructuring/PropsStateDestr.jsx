// PropsStateDestructuring
import { useState } from "react";
 
function PropsStateDestructuring() {
  const props = {
    name: "Sandeep",
    course: "React JS",
  };
 
  const { name, course } = props;
 
  const [count, setCount] = useState(0);
 
  return (
    <>
      <h1>Props and State Destructuring</h1>
 
      <h2>Name: {name}</h2>
      <h2>Course: {course}</h2>
      <h2>Count: {count}</h2>
 
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </>
  );
}
 
export default PropsStateDestructuring;
 
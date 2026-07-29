   import{ useState, useCallback, memo } from "react";
 
const Employee = memo(function Employee({ showMessage }) {
  console.log("Employee Component Rendered");
 
  return (
    <>
      <h2>Employee Component</h2>
 
      <button onClick={showMessage}>
        Show Message
      </button>
    </>
  );
});
 
function UseCallbackProps() {
 
  const [count, setCount] = useState(0);
 
  const showMessage = useCallback(() => {
    alert("Hello Sandeep");
  }, []);
 
  return (
    <>
      <h1>useCallback with Props</h1>
 
      <button onClick={() => setCount(count + 1)}>
        Count : {count}
      </button>
 
      <Employee showMessage={showMessage} />
    </>
  );
}
 
export default UseCallbackProps;
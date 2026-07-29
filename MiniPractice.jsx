// Mini Practice 
 
import React, {
  useState,
  useMemo,
  useCallback,
  memo,
  PureComponent,
} from "react";
 
// Pure Component
class PureEmployee extends PureComponent {
  render() {
    console.log("Pure Component Rendered");
    return <h3>Pure Component</h3>;
  }
}
 
// React.memo Component
const MemoEmployee = memo(function MemoEmployee({ showMessage }) {
  console.log("React.memo Component Rendered");
 
  return (
    <>
      <h3>React.memo Component</h3>
      <button onClick={showMessage}>Show Message</button>
    </>
  );
});
 
function PerformanceOptimization() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(5);
 
  // useMemo
  const square = useMemo(() => {
    console.log("Calculating Square");
    return number * number;
  }, [number]);
 
  // useCallback
  const showMessage = useCallback(() => {
    alert("Hello Sandeep");
  }, []);
 
  return (
    <>
      <h1>Performance Optimization Demo</h1>
 
      <button onClick={() => setCount(count + 1)}>
        Count : {count}
      </button>
 
      <button onClick={() => setNumber(number + 1)}>
        Change Number
      </button>
 
      <h2>Square : {square}</h2>
 
      <PureEmployee />
 
      <MemoEmployee showMessage={showMessage} />
    </>
  );
}
 
export default PerformanceOptimization;
 
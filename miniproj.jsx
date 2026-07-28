import React, { useState } from "react";
 
// Custom Hook
function useCounter() {
  const [count, setCount] = useState(0);
 
  function increment() {
    setCount(count + 1);
  }
 
  return { count, increment };
}
 
// Higher Order Component
function withLoading(WrappedComponent) {
 
  return function LoadingComponent() {
 
    const isLoading = false;
 
    if (isLoading) {
      return <h2>Loading...</h2>;
    }
 
    return <WrappedComponent />;
  };
}
 
// Main Component
function MiniProject() {
 
  const { count, increment } = useCounter();
 
  return (
    <React.Fragment>
 
      <h1>Mini React Project</h1>
 
      <h2>React Fragment + HOC + Custom Hook</h2>
 
      <h3>Count : {count}</h3>
 
      <button onClick={increment}>
        Increment
      </button>
 
    </React.Fragment>
  );
}
 
export default withLoading(MiniProject);
 
import React, {
 useState,
 useMemo,
 useCallback,
 memo,
 lazy,
 Suspense,
} from "react";
import { createPortal } from "react-dom";
 
// Custom Hook
function useCounter() {
 const [count, setCount] = useState(0);
 
 const increment = () => setCount(count + 1);
 
 return { count, increment };
}
 
// React.memo
const Student = memo(({ name, onSelect }) => {
 console.log("Rendering:", name);
 
 return (
 <li onClick={onSelect}>
 {name}
 </li>
 );
});
 
// HOC
function withBorder(Component) {
 return function () {
 return (
 <div
 style={{
 border: "2px solid blue",
 padding: "10px",
 margin: "10px",
 }}
 >
 <Component />
 </div>
 );
 };
}
 
function Profile() {
 return <h2>React Mini Project</h2>;
}
 
const ProfileWithBorder = withBorder(Profile);
 
// Lazy Loading
const LazyHome = lazy(() =>
 Promise.resolve({
 default: () => <h3>Lazy Loaded Home Component</h3>,
 })
);
 
export default function App() {
 const { count, increment } = useCounter();
 
 const [showPortal, setShowPortal] = useState(false);
 
 const students = [
 { id: 1, name: "Sandeep" },
 { id: 2, name: "Rahul" },
 { id: 3, name: "Kiran" },
 ];
 
 const total = useMemo(() => {
 console.log("Calculating...");
 return count * 10;
 }, [count]);
 
 const handleSelect = useCallback(() => {
 alert("Student Selected");
 }, []);
 
 return (
 <>
 <h1>React Final Mini Project</h1>
 
 <ProfileWithBorder />
 
 <button onClick={increment}>
 Count : {count}
 </button>
 
 <h2>Total : {total}</h2>
 
 <h2>Student List</h2>
 
 <ul>
 {students.map(({ id, name }) => (
 <Student
 key={id}
 name={name}
 onSelect={handleSelect}
 />
 ))}
 </ul>
 
      <button onClick={() => setShowPortal(true)}>
        Open Portal
      </button>
 
      {showPortal &&
        createPortal(
          <div
            style={{
              background: "lightgray",
              padding: "20px",
              border: "1px solid black",
            }}
          >
            <h2>React Portal</h2>
 
            <button onClick={() => setShowPortal(false)}>
              Close
            </button>
          </div>,
          document.body
        )}
 
      <hr />
 
      <input
        type="text"
        placeholder="Enter Name"
        onFocus={() => console.log("Focused")}
        onBlur={() => console.log("Blur")}
        onChange={(e) => console.log(e.target.value)}
      />
 
      <br />
      <br />
 
      <button
        onClick={() => alert("Button Clicked")}
      >
        Click Me
      </button>
 
      <hr />
 
      <Suspense fallback={<h2>Loading...</h2>}>
        <LazyHome />
      </Suspense>
 
      <h2>Topics Covered</h2>
 
      <ul>
        <li>Fragments</li>
        <li>Higher Order Component</li>
        <li>Custom Hook</li>
        <li>React.memo()</li>
        <li>useMemo()</li>
        <li>useCallback()</li>
        <li>React Portal</li>
        <li>Event Binding</li>
        <li>List Rendering</li>
        <li>Destructuring</li>
        <li>Lazy Loading</li>
      </ul>
    </>
  );
}
 
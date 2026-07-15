import { useReducer } from "react";
 
function reducer(state, action) {
  switch (action.type) {
    case "change":
      return { name: "Sandeep" };
 
    default:
      return state;
  }
}
 
function StudentForm() {
  const [state, dispatch] = useReducer(reducer, { name: "" });
 
  return (
    <>
      <h2>Name : {state.name}</h2>
 
      <button onClick={() => dispatch({ type: "change" })}>
        Show Name
      </button>
    </>
  );
}
 
export default StudentForm;
 
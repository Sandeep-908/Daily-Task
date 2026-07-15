//Manage Complex  State Using useReducer

import { useReducer } from "react"

function reducer(state,action){
    switch(action.type){
        case "update":
            return {
                name:"Rahul",
                course:"React"
            };
                default:
                    return state;
    }
}
function Stude(){
    const [state,dispatch]=useReducer(reducer,
        {
            name:"kiran",
            course:"Java"
        });
    return(
        <>
        <h2>Manage Complex State using useReducer </h2>
          <h2>{state.name}</h2>
          <h3>{state.course}</h3>
          <button onClick={()=> dispatch({type:"update"})}>
            Update
          </button>
        </>
      
    )
}
export default Stude;
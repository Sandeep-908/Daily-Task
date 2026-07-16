// Context API Example 
import { createContext,useContext } from "react";
const StudentContext=createContext();

function Details (){
    const name=useContext(StudentContext);
    return <h2>Student:{name} </h2>
}
function UserCon(){
    return(
        <StudentContext.Provider value="Ranjith">
            <h1>Context API</h1>
            <Details />
        </StudentContext.Provider>
    )
} 
export default UserCon;
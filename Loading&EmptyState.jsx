// Loading state And Empty State 
import { useState } from "react";
function LoadingEmptyState(){
    const [loading]=useState(false);
    const[users]=useState([]);
    if(loading){
        return <h2>Loading...</h2>;
    }
    if(users.length===0){
        return (
            <div>
                <h2>No Users Found</h2>
                <p>Please add new Users.</p>
                <button>Add User</button>

            </div>
        );
    }
    return(
        <div>

            <h2>User List</h2>
            {users.map((user,index)=>(
                <p key={index}>{user}</p>
            ))}
        </div>
    );
}
export default LoadingEmptyState;
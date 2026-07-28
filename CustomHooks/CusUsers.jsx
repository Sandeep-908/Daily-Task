// Custom HOOK for API Calls 
import { useState } from "react";
import useUsers  from "./useUsers";
function CusUsers(){
    const users=useUsers();
    return(
        <>
        <h1>Custom HOOK -API call</h1>
        {
            users.map((user)=> (
                <div key={user.id}>
                    <h3>{user.name} </h3>
                    <p>{user.email} </p>
                    <hr />
                </div>
            ))
        }
        
        
        </>
    );
}
export default CusUsers;
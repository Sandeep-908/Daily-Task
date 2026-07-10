// Handle API Responses and Errors 

import { useEffect,useState } from "react";
function FetchError(){
    const[users,setUsers]=useState([]);
    const[error, setError]=useState(" ");
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{
            if(!response.ok){
                throw new Error("Failed to Fetch Data");
            }
            return response.json();
        })
        .then((data) => setUsers(data))
        .catch((err)=>setError(err.message));
    }, []);
    return(
        <div>
            <h2>Users</h2>
            {error &&  <h3>{error}</h3> }
            {users.map((user)=>(
                <p key={user.id}>{user.name}</p>
            ))}
        </div>
    )
}
export default FetchError;
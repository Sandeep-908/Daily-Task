// Async/Await with API Calls 
import { useEffect,useState } from "react";
function AsyncGet(){
    const[users,setUsers]=useState([]);
    useEffect(()=>{
        getUsers();
    },[]);
    async function getUsers( ) {
        const response=await fetch("https://jsonplaceholder.typicode.com/users");
        const data=await response.json();
        setUsers(data);
        
    }
    return(
        <div>
            <h1>Async/Await With Api Calls</h1>
            <h2>User List</h2>
            {users.map((user)=>(
            <p key={user.id}> {user.id}-{user.name} </p>
            ))}
        </div>
    );
}
export default AsyncGet;
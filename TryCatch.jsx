// Implement Try-Catch Blocks 

import { useState,useEffect } from "react";
function TryCatch(){
    const [users,setUsers]=useState([]);
    useEffect(()=>{
        async function getUsers() {
            try{
            const response=await fetch("https://jsonplaceholder.typicode.com/users" );
            const data=await response.json();
            setUsers(data);
            }
            catch (error){
                console.log(error);
            }
            
        }
        getUsers();
    },[]);
    return(
        <div>
        <h1>Try-Catch</h1>
        <h2>User List</h2>
        {users.map((user)=>(
        <p key={user.id}>{user.name} </p>
    ))}
        </div>
    );
}
export default TryCatch;   
// Promise Chaining 
import { useEffect,useState } from "react";
function PromiseGet(){
    const[users,setUsers]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response)=>response.json())
        .then((data)=>{
            setUsers (data);
        })
        .catch((error)=>{
            console.log(erroe);
        });
    },[]);
    return(
        <div>
            <h1>Promise Chaining</h1>
            <h2>User List</h2>
            {users.map((user)=>(
                <p key={user.id}> {user.name} </p>
            ))}
        </div>
    );
}
export default PromiseGet;
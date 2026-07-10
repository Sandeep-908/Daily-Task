// Axios GET Request 

import { useEffect,use, useState } from "react";
import axios from "axios";
function AxiosGet(){
    const [users,setUsers]=useState([]);
    useEffect(()=>{
        axios
        .get("https://jsonplaceholder.typicode.com/users")
        .then((response)=>{
            setUsers(response.data);
        });
    },[]);
    return(
        <div>
            <h1>Axios GET Example</h1>
            <h2>User List</h2>
            {users.map((user) =>(
                <p key={user.id}>
                    {user.id}-{user.name}
                </p>
            ))}
        </div>
    );
}
export default AxiosGet;
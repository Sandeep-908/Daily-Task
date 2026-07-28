// Custom Hook for Api Calls 
import { useEffect,useState } from "react";
function useUsers(){
    const[users,setUsers]=useState([]);
    useEffect(() =>{
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((data)=>setUsers(data));
    },[]);
    return users;
}
export default useUsers;
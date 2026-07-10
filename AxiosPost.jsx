// Axios POST Request 
import axios from "axios";
function AxiosPost(){
    const addUser=()=>{
    
        axios
        .post("https://jsonplaceholder.typicode.com/users",
            {
          name:"Dhoni",
          city:"Ranchi",
        })
        .then((response)=>{
            console.log(response.data);
        });
    };
    return(
        <div>
            <h1>Axios POST Request</h1>
            
            <button onClick={addUser}> 
                Add User
            </button>
        
        </div>
    );
}
export default AxiosPost;
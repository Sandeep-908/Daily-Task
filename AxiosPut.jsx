// Axios PUT Request 
import axios from "axios";
function AxiosPut(){
    const updateUser=()=>{
    
        axios
        .put("https://jsonplaceholder.typicode.com/users/7",
            {
                id:7,
          name:"Dhoni",
          city:"Ranchi",
        })
        .then((response)=>{
            console.log(response.data);
        });
    };
    return(
        <div>
            <h1>Axios PUT Request</h1>
            
            <button onClick={updateUser}> 
                Update User
            </button>
        
        </div>
    );
}
export default AxiosPut;
// PUT Request 
function FetchPut(){
    const updateUser=() =>{
        fetch("https://jsonplaceholder.typicode.com/users/1",{

            method :"PUT",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify({
                name:"Sandeep Reddy",
                city:"Hyderabad",

            }),
        })
        .then((response)=>response.json())
        .then((data)=> console.log(data));
    };
    return (
        
        
            <button onClick={updateUser}>
                Update User
            
        </button>
    );
}
export default FetchPut;
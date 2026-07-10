// POst Requst 
function FetchPost(){
    const addUser=() =>{
        fetch("https://jsonplaceholder.typicode.com/users",{

            method :"POST",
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
        <div>
            <h2>POST Request</h2>
            <button onClick={addUser}>
                Add User
            </button>
        </div>
    );
}
export default FetchPost;
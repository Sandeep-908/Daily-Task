// Delete Request 
function FetchDelete(){
    const deleteUser=() =>{
        fetch("https://jsonplaceholder.typicode.com/users/1",{

            method :"Delete",
            

            })
        
        .then(()=>alert("User Deleted"));

    };
    return (
        
        
            <button onClick={deleteUser}>
            Delete User
        </button>
    );
}
export default FetchDelete;
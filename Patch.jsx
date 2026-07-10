// Patch Request 
function FetchPatch(){
    const updateCity=() =>{
        fetch("https://jsonplaceholder.typicode.com/users/1",{

            method :"PATCH",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify({
                
                city:"Bangalore",

            }),
        })
        .then((response)=>response.json())
        .then((data)=> console.log(data));
    };
    return (
        
        
            <button onClick={updateCity}>
                Update City
            
        </button>
    );
}
export default FetchPatch;
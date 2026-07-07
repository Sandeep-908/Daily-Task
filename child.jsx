// sending data bfrom parent to child 
function Child(props){
    return(
        <>
        <h1>parent to child</h1>
        <h2> Name : {props.name} </h2>
        <p>Age : {props.age}</p>
        
        </>
    );
}
export default Child;
// Dynamic data using props 

function Demoo(props){
    return(
        <>
        <h2>Student Details  </h2>
        <p> Name : {props.name}</p>
        <p> Course :{props.course} </p>
        
        
        </>
    );
}
export default Demoo;
// Understand the Import of the key Prop 
function KeyProp(){
    const students=[
        {id:1,name:"Sandeep"},
        {id:2,name:"Manoj"},
        {id:3,name:"Piyush"},
  
    ];
    return(
        <>
    <h2>Student List</h2>
    {students.map((student) => (
        <h3 key={student.id}>
            {student.name}
        </h3>
    ))}
        
        </>
    );
}
export default KeyProp;
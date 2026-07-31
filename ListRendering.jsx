// Render Lists Dynamically Using map()

function  ListRendering(){
    const students=["Sandeep","Rahul","Kiran"];
    return(
        <>
        <h2>Student List</h2>
        {students.map((student) =>(
            <h2>{student}</h2>
        ))}
        
        </>
    );
}
export default ListRendering;
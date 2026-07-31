// Render nested Lists With Props keys 
function NestedList (){
    const departments=[
       { id:290,
        name:"IT",
        emplyees:["Sandeep","Sunil","Vinay"]
       },
        { id:292,
        name:"HR",
        emplyees:["Sunil","Vinay"]
       },
    ];
    return(
        <>
        {departments.map((dept) =>(
            <div key={dept.id}>
                <h2>{dept.name} </h2>
                <ul>
                    {dept.emplyees.map((emp,index) => (
                        <li key={index}>{emp} </li>
                    ))}
                </ul>
            </div>
            
        ))}
        
        </>
    );
}
export default NestedList
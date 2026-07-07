// Dynamic Data using JSX 
function Dynam (){
    const std="Aarav Reddy";
    const marks=98;
    return(
        <>
        <h1>Dynamic Demo</h1>
        <h2>student Details</h2>
        <p>Name :{std}</p>
        <p>Marks :{marks}</p>
        <p>status: {marks >=35 ? "Pass"  :"Fail"   }</p>
        </>
    );
}
export default Dynam;
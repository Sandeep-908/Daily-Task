// Loading HOC 
import withLoading from "./withLoad";

function Employee(){
    return(
        <>
        <h1>Loading HOC</h1>
    <h2>Employee  Details</h2>
    <p>Name: Sandeep</p>
    <p>Role; ReactDeveloper</p>
        </>
    );
}
export default withLoading(Employee);
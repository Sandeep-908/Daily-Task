// Authentication HOC 
import withAuth from "./withAuth";
function Dashboard(){
    return(
        <>
        <h1>Authentication HOC</h1>
        <h2> Welcome TO Dashboard</h2>
        <p>User Logged In Successfully</p>
        
        
        </>
    );
}
export default withAuth(Dashboard);
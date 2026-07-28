// Authentication HOC  
function withAuth(WrappedComponent){
    function Authentication(){
        const isLoggedIn=true;
        if (!isLoggedIn){
            return <h2>Please Login First</h2>
        }
        return <WrappedComponent/>
    }
    return Authentication
}
export default withAuth;
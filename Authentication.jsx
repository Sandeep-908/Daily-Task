// Authentication HOC 

function Dashboard(){
    return <h2>Welcome To Dashboard</h2>;
}
function withAuthentication(Component){
    const isLoggedIn=true;
    return function(){
        if(isLoggedIn){
            return <Component />
        } else{
            return <h2>Please Login</h2>

        }
    };
}
const ProtectedDashboard=withAuthentication(Dashboard);
function AuthenticationHOC(){
    return <ProtectedDashboard />;
}
export default AuthenticationHOC;
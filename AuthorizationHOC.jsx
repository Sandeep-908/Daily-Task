// Authorization HOC

function AdminPanel(){
    return <h2>Welcome Admin</h2>;
}
function withAuthorization(Component){
    const role="Admin";
    return function(){
        return(
            <div>
                <h1>Authorization HOC Example</h1>
                {role === "Admin" ? (
                    <Component />
                ):(
                    <h2>Access Denied</h2>
                )}
            </div>
        );
    };
}
const ProtectedAdmin=withAuthorization(AdminPanel);
function AuthorizationHoc(){
    return <ProtectedAdmin />;
}
export default AuthorizationHoc;
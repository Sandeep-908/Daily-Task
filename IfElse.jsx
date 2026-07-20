// IfElse 
function IfElse(){
    let isLoggedIn=true;
    let userName="Sandeep"
    if(isLoggedIn){
        return(
            <div>
                <h1>Welcome</h1>
                <h1>Hello {userName}</h1>
                <p>You Have Successfully logged in.</p>
                <button>View Profile</button>
            </div>
        );
    }
    else{
        return(
            <div>
            <h1>Login Required</h1>
            <p>Please Login to Continue.</p>
            <button>Login</button>
        </div>

        );
    }
}
export default IfElse
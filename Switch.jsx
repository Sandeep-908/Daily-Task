// Switch Case Example 
function SwitchCase(){
    const role="Admin";
    function displayDashboard(){
        switch(role){
            case "Admin":
            return(
<div>
    <h2>Admin Dashboard</h2>
    <p>Manage Users and Products</p>
    <button> Manage</button>
</div>
            );
            case "User":
                return(
<div>
    <h2>User Dashboard</h2>
    <p>View Your Profile</p>
    <button> Profile</button>
</div>
                );
                default:
                      return(
<div>
    <h2>Guest</h2>
    <p>Please Login</p>
    <button> Login</button>
</div>
                );

        }
    }
    return(
        <div>
            <h1>Switch Case Example</h1>
            {displayDashboard()}
        </div>
    );
}
export default SwitchCase;
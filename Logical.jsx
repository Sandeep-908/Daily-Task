// Logical And Example 

function LogicalAnd(){
    const isAdmin=true;
    const userName="Sandeep";
    return(
        <div>
            <h1>Logical && Operator Example</h1>
            <h2>Welcome {userName}</h2>
            {isAdmin && (
                <div>
                    <h3>Admin Dashboard</h3>
                    <p>You have Access to manage users.</p>
                <button>Manage Users</button>
                </div>
            )}
            <p>Thank you for Visiting our Application.</p>
        </div>
    );
}
export default LogicalAnd;
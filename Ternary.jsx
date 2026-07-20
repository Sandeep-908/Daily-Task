// Ternary  Operator Example

function Ternary(){
    const isLoggedIn=false;
    const userName="Sandeep";
    return(
        <div>
            <h1>Ternary Operator Example</h1>
            <h2>
            {isLoggedIn
            ?`Welcome ${userName}`
           :"Please Login"}

            </h2>
            <p>
                {isLoggedIn?
                "you can access your dashboard."
            :"Login to continue."}
            </p>
            <button>
                {isLoggedIn ? "Logout":
                "Login"}
            </button>
        </div>
    );
}
export default Ternary;
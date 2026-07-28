import withMessage from "./withMessage";
function User(){
    return(
        <>
        <h2>User Component</h2>
        <p>Name:Sandeep</p>
        
        </>
    );
}
export default withMessage(User);
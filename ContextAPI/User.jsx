import { useContext } from "react";
import UserContext from "./UserContex";
function User(){
    const user=useContext(UserContext);
    return(
        <div>
            <h2>User Details</h2>
            <p> Name:{user}</p>
        </div>
    );
}
export default User;



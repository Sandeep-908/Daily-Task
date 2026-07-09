import { useContext } from "react";
import UserContext from "./UserContex";

function Header(){
    const user=useContext(UserContext);
    return(
        <div>
            <h2>Header Component </h2>
            <p>Welcome :{user.name} </p>
            <p>Course :{user.course} </p>
        </div>
    )
}
export default Header;
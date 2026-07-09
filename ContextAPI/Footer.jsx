import { useContext } from "react";
import UserContext from "./UserContex";
function Footer(){
    const user=useContext(UserContext);
    return(
        <div>
            <h2>Footer Component</h2>
            <p>Name:{user.name} </p>
            <p>Company :{user.company} </p>
        </div>
    )
}
export default Footer;

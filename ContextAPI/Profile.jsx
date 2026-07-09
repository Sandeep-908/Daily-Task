import { useContext} from "react";

import UserContext from "./UserContex";
function Profile(){
    const user=useContext(UserContext);
    return(
        <div>
            <h2>Profile Component</h2>
            <p>City:{user.city} </p>
            <p>Company :{user.company}</p>
        </div>
    )
}
export default Profile;
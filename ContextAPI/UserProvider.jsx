import UserContext from "./UserContex";
import User from "./User";
function UserProvider(){
    const  user ="Sandeep";
    return(
        <UserContext.Provider
        value={user}>
            <User />
        </UserContext.Provider>
    )
}
export default UserProvider;


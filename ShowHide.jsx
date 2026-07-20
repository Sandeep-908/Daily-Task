// Show And Hide Components 
import { useState } from "react";
function ShowHide(){
    const [showProfile,setShowProfile]=useState(false);
    function handleProfile(){
        setShowProfile(!showProfile);
    }
    return(
        <div>
            <h1>Show / Hide Component</h1>
            <button onClick={handleProfile}>
                {showProfile ? "Hide Profile":"Show Profile"}
            </button>
            {showProfile && (
                <div>
                    <h2>Name: Sandeep</h2>
                    <p>Role :ReactDeveloper</p>
                    <p>Location: Hyderabad</p>
                    <button>Edit Profile</button>
                </div>
            )}
        </div>
    );
}

export default ShowHide;
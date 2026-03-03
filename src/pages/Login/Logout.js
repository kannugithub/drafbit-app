import {GoogleLogout} from "react-google-login";

const clientId = process.env.REACT_APP_CLIENT_ID;

function Logout() {

    const onSuccess = () =>{
        console.log("Log out successfully!");
    }
    return(
        <div id="signOutButton">
            <GoogleLogout 
                clientId={clientId}
                buttonText={"Logout"}
                onLogoutSuccess={onSuccess}
                className="logout-google"
            />
        </div>
    )
}

export default Logout;
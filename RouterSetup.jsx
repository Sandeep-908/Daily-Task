// Install and Configure ReactRouter 
import {BrowserRouter,Routes,Route} from "react-router-dom"
function Home (){
    return <h2>Home Page</h2>;
}

function RouterSetup(){
    return(
        <BrowserRouter>
        <h1>React Router Setup</h1>
        <Routes>
<Route path="/"
element={<Home />}/>

        </Routes>
    
        </BrowserRouter>
    );
}
export default RouterSetup;
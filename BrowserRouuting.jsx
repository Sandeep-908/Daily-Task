// Browser Routing 

import {BrowserRouter,Routes,Route} from "react-router-dom"
function Home (){
    return <h2>Home Page</h2>;
}
function About(){
    return <h2>About Page</h2>
}
function BrowserRouting(){
    return(
        <BrowserRouter>
        <h1>Browser Routing</h1>
        <Routes>
<Route path="/"
element={<Home/>}/>
<Route path="/about"
element={<About/>}/>
        </Routes>
    
        </BrowserRouter>
    )
}
export default BrowserRouting;
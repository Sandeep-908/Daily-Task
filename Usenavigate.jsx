// UseNavigate 
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
 
function Login() {
const navigate = useNavigate();
 
const loginUser = () => {
navigate("/dashboard");
};
 
return (
<>
<h1>Login Page</h1>
<button onClick={loginUser}>Login</button>
</>
);
}
 
function Dashboard() {
return (
<>
<h1>Dashboard</h1>
<p>Welcome to Dashboard</p>
<p>Login Successful</p>
</>
);
}
 
function UseNavigate() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Login />} />
<Route path="/dashboard" element={<Dashboard />} />
</Routes>
</BrowserRouter>
);
}
 
export default UseNavigate;
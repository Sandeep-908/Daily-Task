

import { BrowserRouter, Routes, Route } from "react-router-dom";
 
function Login() {
  return <h2>Login Page</h2>;
}
 
function Dashboard() {
  return <h2>Dashboard Page</h2>;
}
 
function Profile() {
  return <h2>Profile Page</h2>;
}
 
function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default AppRoutes;
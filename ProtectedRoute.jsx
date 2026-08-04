
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
 
const isLoggedIn = false;
 
function Login() {
  return <h1>Please Login</h1>;
}
 
function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
      <p>Employee Records</p>
      <p>Salary Details</p>
    </>
  );
}
 
function ProtectedRoute() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route path="/" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default ProtectedRoute;
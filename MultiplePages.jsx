// Multiple Pages 
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
 
function Dashboard() {
  return <h2>Dashboard Page</h2>;
}
 
function Profile() {
  return <h2>Profile Page</h2>;
}
 
function Settings() {
  return <h2>Settings Page</h2>;
}
 
function MultiplePages() {
  return (
    <BrowserRouter>
      <h1>Multiple Pages Routing</h1>
 
      <Link to="/">Dashboard</Link> |{" "}
      <Link to="/profile">Profile</Link> |{" "}
      <Link to="/settings">Settings</Link>
 
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default MultiplePages;
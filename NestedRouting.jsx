// Nested Routing 

import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom";
 
function Dashboard() {
  return (
    <>
      <h1>Dashboard</h1>
 
      <Link to="profile">Profile</Link> |{" "}
      <Link to="settings">Settings</Link>
 
      <Outlet />
    </>
  );
}
 
function Profile() {
  return <h2>Profile Page</h2>;
}
 
function Settings() {
  return <h2>Settings Page</h2>;
}
 
function NestedRouting() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
 
export default NestedRouting;
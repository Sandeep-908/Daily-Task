// Create Routes using Routes and Route 
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
 
function Employees() {
  return <h2>Employee List</h2>;
}
 
function AddEmployee() {
  return <h2>Add Employee</h2>;
}
 
function EmployeeRoutes() {
  return (
    <BrowserRouter>
      <h1>Employee Management</h1>
 
      <Link to="/employees">Employees</Link> |{" "}
      <Link to="/add">Add Employee</Link>
 
      <Routes>
        <Route path="/employees" element={<Employees />} />
        <Route path="/add" element={<AddEmployee />} />
      </Routes>
    </BrowserRouter>
  );
}
 
export default EmployeeRoutes;
import { useState, useEffect } from "react";
 
// Authentication HOC
function withAuthentication(Component) {
  const isLoggedIn = true;
 
  return function () {
    if (isLoggedIn) {
      return <Component />;
    } else {
      return <h2>Please Login</h2>;
    }
  };
}
 
function EmployeeManagement() {
 
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 
  const [form, setForm] = useState({
    name: "",
    email: ""
  });
 
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch data");
        setLoading(false);
      });
  }, []);
 
  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }
 
  if (loading) {
    return <h2>Loading...</h2>;
  }
 
  if (error) {
    return <h2>{error}</h2>;
  }
 
  return (
    <div>
 
      <h1>Employee Management System</h1>
 
      <h2>Employee List</h2>
 
      {employees.map((employee) => (
        <div key={employee.id}>
          <h3>{employee.name}</h3>
          <p>{employee.email}</p>
          <hr />
        </div>
      ))}
 
      {/* Registration Form - Part 2 continues here */}
       <h2>Employee Registration</h2>
 
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={form.name}
        onChange={handleChange}
      />
 
      <br /><br />
 
      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={form.email}
        onChange={handleChange}
      />
 
      <br /><br />
 
      <button
        onClick={() => {
          if (form.name === "" || form.email === "") {
            alert("All fields are required");
          } else {
            const newEmployee = {
              id: employees.length + 1,
              name: form.name,
              email: form.email,
            };
 
            setEmployees([...employees, newEmployee]);
 
            setForm({
              name: "",
              email: "",
            });
 
            alert("Employee Added Successfully");
          }
        }}
      >
        Add Employee
      </button>
 
 
    </div>
  );
}
 
const ProtectedComponent = withAuthentication(EmployeeManagement);
 
function MiniProject() {
  return <ProtectedComponent />;
}
 
export default MiniProject;
     
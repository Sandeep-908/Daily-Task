// FunctionParameterDestructuring 
function FunctionParameterDestructuring() {
 
  const employee = {
    name: "Sandeep",
    role: "React Developer",
    salary: 30000,
  };
 
  function EmployeeDetails({ name, role, salary }) {
    return (
      <>
        <h2>Name: {name}</h2>
        <h2>Role: {role}</h2>
        <h2>Salary: {salary}</h2>
      </>
    );
  }
 
  return (
    <>
      <h1>Function Parameter Destructuring</h1>
 
      <EmployeeDetails
        name={employee.name}
        role={employee.role}
        salary={employee.salary}
      />
    </>
  );
}
 
export default FunctionParameterDestructuring;
 
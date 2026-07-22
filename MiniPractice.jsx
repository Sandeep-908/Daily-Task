import { useState } from "react";
 
function RegistrationForm() {
 
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
 
  const [error, setError] = useState("");
 
  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }
 
  function handleSubmit(event) {
    event.preventDefault();
 
    if (
      form.name === "" ||
      form.email === "" ||
      form.password === ""
    ) {
      setError("All fields are required");
    } else {
      setError("");
      alert("Registration Successful");
    }
  }
 
  return (
    <div>
      <h2>Registration Form</h2>
 
      <form onSubmit={handleSubmit}>
 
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
 
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={form.password}
          onChange={handleChange}
        />
        <br /><br />
 
        <button type="submit">Register</button>
 
      </form>
 
      <p>{error}</p>
 
      <h3>Name : {form.name}</h3>
      <h3>Email : {form.email}</h3>
 
    </div>
  );
}
 
export default RegistrationForm;
 
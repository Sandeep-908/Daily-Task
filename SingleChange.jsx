// Handle Multiple Input Fields using a single change Handler 
import { useState } from "react";
 
function SingleChange() {
 
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
 
  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  }
 
  return (
    <div>
      <h1>Employee Form</h1>
 
      <input
        type="text"
        name="name"
        placeholder=" Name"
        onChange={handleChange}
      />
      <br /><br />
 
      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        onChange={handleChange}
      />
      <br /><br />
      <br /><br />
 
      <h3>Name : {form.name}</h3>
      <h3>Email : {form.email}</h3>
      
 
    </div>
  );
 
}
export default SingleChange;
 
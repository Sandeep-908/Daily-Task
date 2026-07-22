// Handle input fields Dynamically 
import { useState } from "react";
 
function DynamicInput() {
 
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
 
  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  }
 
  return (
    <div>
      <h1>Employee Form</h1>
 
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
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
 
      <input
        type="text"
        name="phone"
        placeholder="Enter Phone"
        onChange={handleChange}
      />
      <br /><br />
 
      <h3>Name : {formData.name}</h3>
      <h3>Email : {formData.email}</h3>
      <h3>Phone : {formData.phone}</h3>
 
    </div>
  );
 
}
export default DynamicInput;
 
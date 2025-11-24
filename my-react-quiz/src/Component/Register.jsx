import { useState } from "react";
import axios from "axios";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", formData);
      setMessage(res.data);
    } catch (err) {
      setMessage(err.response.data);
    }
  };

  return (
    <div style={{ width: "300px", margin: "50px auto" }}>
      <h2>Create Account</h2>

      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          required
        /><br/><br/>

        <input 
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        /><br/><br/>

        <input 
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        /><br/><br/>

        <button type="submit">Register</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Register;
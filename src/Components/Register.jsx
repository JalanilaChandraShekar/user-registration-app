import { useState } from "react";
import axios from "axios";

function Register() {

  const [employeeName, setEmployeename] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function save(event) {
    event.preventDefault();
    try {
      await axios.post("http://localhost:1999/api/v1/employee/save", {
        employeeName: employeeName,
        email: email,
        password: password
      });

      alert("Employee Registered Successfully");

      // Clear form after submit
      setEmployeename("");
      setEmail("");
      setPassword("");

    } catch (err) {
      console.error(err);
      alert("Error while registering");
    }
  }

  return (
    <div>
      <div className="container mt-4">
        <div className="card p-4">
          <h1>Employee Registration</h1>

          <form onSubmit={save}>
            
            <div className="form-group">
              <label>Employee Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Name"
                value={employeeName}
                onChange={(e) => setEmployeename(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn-primary mt-3">
              Save
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
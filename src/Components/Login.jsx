import { useState } from "react";

import { useNavigate } from 'react-router-dom';
import axios from "axios";



function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function login(event) {
    event.preventDefault();
    try {
      const res = await axios.post("http://localhost:1999/api/v1/employee/login", {
        email,
        password
      });

      console.log(res.data);

      if (res.data.message === "Email Not Exist") {
        alert("Email Not Exist");
      } else if (res.data.message === "Login Success") {
        navigate('/home');
      } else {
        alert("Incorrect email and password");
      }

    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  }

  return (
    <div>
      <div className="container">
        <div className="row">
          <h2>Login</h2>
          <hr />
        </div>

        <div className="row">
          <div className="col-sm-6"></div>

          <form onSubmit={login}>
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

            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Login;

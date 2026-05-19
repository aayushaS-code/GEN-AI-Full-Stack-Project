import React from "react";
import "../auth.form.scss";
import { useNavigate,Link } from "react-router";

const login = () => {
 
    const navigate=useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <main>
      <div className="form-container">
        <h1>Login form</h1>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="enter your email address..."
            />
          </div>
          <div className="input-group">
            <label htmlFor="passsword">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="enter your email address..."
            />
          </div>

          <button className="button primary-button">Login</button>
        </form>

        <p>Don't have an account?<Link to={"/Register"}> Register</Link></p>
      </div>
    </main>
  );
};

export default login;

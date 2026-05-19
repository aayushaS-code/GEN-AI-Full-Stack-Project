import React from 'react'
import { Link } from 'react-router';

const Register = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
      <main>
      <div className="form-container">
        <h1>Register form</h1>

        <form onSubmit={handleSubmit}>
            <div className="input-group">
            <label htmlFor="username">Username</label>
            <input
              type="username"
              id="username"
              name="username"
              placeholder="enter username..."
            />
          </div>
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

          <button className="button primary-button">Register</button>
        </form>

        <p>Already have an account?<Link to={"/Login"}> Login</Link></p>
      </div>
    </main>
  )
}

export default Register
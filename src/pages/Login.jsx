import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div className="login-page">
      <div className="overlay"></div>
      <div className="login-card">
        <h2>Welcome to Direct Connect</h2>
        <p>Find your first job or internship easily!</p>
        
        <form>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" className="btn-login">Sign In</button>
        </form>

        <div className="divider">OR</div>

        <div className="social-login">
          <button className="btn-google">Continue with Google</button>
          <button className="btn-linkedin">Continue with LinkedIn</button>
        </div>

        <p className="signup-text">
          Don't have an account? <a href="/register">Sign Up</a>
        </p>
      </div>
    </div>
  );
}

export default Login;

import React, { useState } from "react";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("login");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState("");

  /* -------- LOGIN -------- */
  const handleLogin = (e) => {
    e.preventDefault();
    setSuccessMsg("Login successful! Redirecting...");
    setTimeout(() => {
      alert("Login Successful!");
    }, 500);
  };

  /* -------- SIGNUP -------- */
  const handleSignup = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (signupData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (signupData.password !== signupData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSuccessMsg("Account created successfully!");
    setTimeout(() => {
      alert("Registration successful!");
      setActiveTab("login");
      setSuccessMsg("");
    }, 500);
  };

  return (
    <div className="auth-container">
      {/* LEFT PANEL */}
      <div className="left-panel">
        <h2>Welcome Back!</h2>
        <p>
          Join thousands of users and experience the best platform for your
          needs. Sign up or log in to get started.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="right-panel">
        <div className="tab-container">
          <div
            className={`tab ${activeTab === "login" ? "active" : ""}`}
            onClick={() => setActiveTab("login")}
          >
            Login
          </div>
          <div
            className={`tab ${activeTab === "signup" ? "active" : ""}`}
            onClick={() => setActiveTab("signup")}
          >
            Sign Up
          </div>
        </div>

        {/* LOGIN FORM */}
        {activeTab === "login" && (
          <form className="form active" onSubmit={handleLogin}>
            <h2 className="form-title">Welcome Back</h2>
            <p className="form-subtitle">Login to your account</p>

            {successMsg && <div className="success-message">{successMsg}</div>}

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" required />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-container">
                <input
                  type={showLoginPassword ? "text" : "password"}
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                >
                  {showLoginPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button className="submit-btn">Login</button>
          </form>
        )}

        {/* SIGNUP FORM */}
        {activeTab === "signup" && (
          <form className="form active" onSubmit={handleSignup}>
            <h2 className="form-title">Create Account</h2>
            <p className="form-subtitle">Sign up to get started</p>

            {successMsg && <div className="success-message">{successMsg}</div>}

            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                required
                onChange={(e) =>
                  setSignupData({ ...signupData, name: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                required
                onChange={(e) =>
                  setSignupData({ ...signupData, email: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="password-container">
                <input
                  type={showSignupPassword ? "text" : "password"}
                  onChange={(e) =>
                    setSignupData({
                      ...signupData,
                      password: e.target.value,
                    })
                  }
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() =>
                    setShowSignupPassword(!showSignupPassword)
                  }
                >
                  {showSignupPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && (
                <div className="error-message">{errors.password}</div>
              )}
            </div>

            <div className="form-group">
              <label>Confirm Password</label>
              <div className="password-container">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  onChange={(e) =>
                    setSignupData({
                      ...signupData,
                      confirmPassword: e.target.value,
                    })
                  }
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.confirmPassword && (
                <div className="error-message">
                  {errors.confirmPassword}
                </div>
              )}
            </div>

            <button className="submit-btn">Sign Up</button>
          </form>
        )}
      </div>
    </div>
  );
}

export default App;

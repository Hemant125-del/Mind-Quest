import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navigation() {
  const { user, logout } = useAuth();

  return (
    // UPDATED: The nav-bar class is now styled in App.css for the new theme
    <nav className="nav-bar">
      <Link to="/" className="logo">
        Mind Quest
      </Link>
      <ul>
        {!user && (
          <>
            <li>
              <Link
                to="/login"
                className="font-semibold text-text hover:text-primary transition-colors"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/register"
                className="btn bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2 rounded-lg transition-colors"
              >
                Register
              </Link>
            </li>
          </>
        )}

        {user && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>

            {user.role === "student" && (
              <li><Link to="/my-results">My Results</Link></li>
            )}

            {user.role === "teacher" && (
              <li><Link to="/create-quiz">Create Quiz</Link></li>
            )}

            <li>
              <button className="logout-btn" onClick={logout}>
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;

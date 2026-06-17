import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function HomePage() {
  const { user, logout } = useAuth();

  return (
    <div style={{ padding: 24 }}>
      <h1>Home</h1>
      {user ? (
        <>
          <p>Signed in as <strong>{user.email}</strong> ({user.role})</p>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <p>You are not signed in.</p>
          <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
        </>
      )}

      <hr />
      <nav>
        <Link to="/bills">Bills</Link> | <Link to="/products">Products</Link> |{" "}
        <Link to="/compare">Compare</Link> | <Link to="/invoice">Invoice</Link> |{" "}
        <Link to="/admin-dashboard">Admin Dashboard</Link>
      </nav>
    </div>
  );
}

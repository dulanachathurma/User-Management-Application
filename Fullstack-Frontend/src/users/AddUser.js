import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function AddUser() {
  const navigate = useNavigate();
  const [user, setUser] = useState({ name: "", username: "", email: "" });
  const { name, username, email } = user;

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/user", user);
      navigate("/");
    } catch (error) {
      console.error("Failed to add user:", error);
      alert("Error adding user. Please try again.");
    }
  };

  return (
    <div className="adduser-container">
      <div className="adduser-card">
        <h2>Register User</h2>
        <form onSubmit={onSubmit}>
          {["name", "username", "email"].map((field) => (
            <div className="form-group" key={field}>
              <label htmlFor={field}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input
                type={field === "email" ? "email" : "text"}
                id={field}
                name={field}
                value={user[field]}
                onChange={onInputChange}
                required
              />
            </div>
          ))}
          <button type="submit" className="btn submit-btn">
            Submit
          </button>
          <Link to="/">
            <button type="button" className="btn cancel-btn">
              Cancel
            </button>
          </Link>
        </form>
      </div>

      <style jsx>{`
        .adduser-container {
          display: flex;
          justify-content: center;
          margin-top: 3rem;
          padding: 0 1rem;
        }
        .adduser-card {
          background: #f7faff;
          border-radius: 20px;
          box-shadow: 0 10px 32px #e0e6ed, 0 2px 8px #fff;
          padding: 2.5rem;
          width: 100%;
          max-width: 420px;
          animation: fadeInUp 0.7s cubic-bezier(0.68, -0.55, 0.27, 1.55);
        }
        .adduser-card h2 {
          text-align: center;
          color: #2645ea;
          font-weight: 700;
          margin-bottom: 2rem;
        }
        .form-group {
          margin-bottom: 1.25rem;
        }
        .form-group label {
          display: block;
          color: #45507a;
          font-weight: 700;
          font-size: 1.08rem;
          margin-bottom: 0.3rem;
        }
        .form-group input {
          width: 100%;
          padding: 0.5rem 0.75rem;
          border-radius: 12px;
          border: 1px solid #bed5fd;
          font-size: 1rem;
        }
        .btn {
          width: 100%;
          padding: 0.75rem 0;
          font-weight: 600;
          font-size: 1.13rem;
          border: none;
          border-radius: 14px;
          cursor: pointer;
          margin-bottom: 0.75rem;
          transition: background 0.25s;
        }
        .submit-btn {
          background: linear-gradient(90deg, #2753f3 50%, #5998ff 100%);
          color: #fff;
          box-shadow: 0 2px 12px #b6cbe7aa;
        }
        .submit-btn:hover {
          background: linear-gradient(90deg, #1d3dc7 50%, #4977e3 100%);
        }
        .cancel-btn {
          background: #b5179e;
          color: #fff;
          box-shadow: 0 2px 12px #e6b6d0aa;
        }
        .cancel-btn:hover {
          background: #8f0f78;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </div>
  );
}

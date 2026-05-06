import { useState } from "react";
import { register } from "../api/authApi";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "CITIZEN"
  });

  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      await register(form);
      alert("Registration successful. Redirecting to login...");

      // ✅ Redirect to Login page after registration
      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-3">Register</h4>

              <form onSubmit={submit}>
                <input
                  className="form-control mb-2"
                  placeholder="Name"
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  required
                />

                <input
                  className="form-control mb-2"
                  placeholder="Email"
                  type="email"
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  required
                />

                <input
                  className="form-control mb-2"
                  placeholder="Phone"
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  required
                />

                <input
                  type="password"
                  className="form-control mb-3"
                  placeholder="Password"
                  onChange={(e) =>
                    setForm({ ...form, password: e.target.value })
                  }
                  required
                />

                <button className="btn btn-success w-100" type="submit">
                  Register
                </button>
              </form>

              <div className="text-center mt-3">
                <Link to="/">Back to Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import { useState } from "react";
import { resetPassword } from "../api/authApi";
import { Link, useNavigate } from "react-router-dom";

export default function ResetPassword() {
  const [data, setData] = useState({
    email: "",
    otp: "",
    password: ""
  });

  const navigate = useNavigate();

  const submit = async () => {
    try {
      await resetPassword(data);

      alert("Password reset successful. Redirecting to login...");

      // ✅ Redirect to Login page after reset
      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error) {
      alert("Failed to reset password");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-3">Reset Password</h4>

              <input
                className="form-control mb-2"
                placeholder="Email"
                value={data.email}
                onChange={(e) =>
                  setData({ ...data, email: e.target.value })
                }
                required
              />

              <input
                className="form-control mb-2"
                placeholder="OTP"
                value={data.otp}
                onChange={(e) =>
                  setData({ ...data, otp: e.target.value })
                }
                required
              />

              <input
                type="password"
                className="form-control mb-3"
                placeholder="New Password"
                value={data.password}
                onChange={(e) =>
                  setData({ ...data, password: e.target.value })
                }
                required
              />

              <button
                className="btn btn-success w-100"
                onClick={submit}
              >
                Reset Password
              </button>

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
import { useState } from "react";
import { generateOtp } from "../api/authApi";
import { useNavigate, Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOtp = async () => {
    try {
      await generateOtp(email);
      alert("OTP sent to email");

      // ✅ Auto redirect to Reset Password page
      navigate("/reset");

    } catch (error) {
      alert("Failed to send OTP");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow">
            <div className="card-body">
              <h4 className="text-center mb-3">Forgot Password</h4>

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Enter registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button
                type="button"
                className="btn btn-warning w-100"
                onClick={sendOtp}
              >
                Send OTP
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
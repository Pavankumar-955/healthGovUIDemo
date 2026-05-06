import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function LogoutButton() {
  const { logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => {
    logoutUser();          // ✅ token removed
    alert("Logout successful");
    navigate("/");         // ✅ redirect to login
  };

  return (
    <button className="btn btn-danger mt-3" onClick={logout}>
      Logout
    </button>
  );
}
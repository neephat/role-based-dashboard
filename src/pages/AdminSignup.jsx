import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, signUp } from "../features/auth/authSlice";
import { addUser } from "../features/users/usersSlice";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";

export default function AdminSignup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { token } = useSelector((s) => s.auth);

  const handleSignup = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setLoading(true);
    const user = {
      id: Date.now(),
      name: email.split("@")[0],
      email,
      password,
      role: "admin",
    };
    dispatch(addUser(user));
    dispatch(signUp({ token: "admin-token", role: "admin", user }));
    if (token) navigate("/dashboard/admin");
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-2xl font-semibold mb-2">Admin Signup</h1>
        <p className="text-sm text-gray-600 mb-4">
          Create an admin account (demo).
        </p>
        <form onSubmit={handleSignup} className="space-y-4 relative">
          <Loader loading={loading} />
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@corp.com"
            />
          </div>
          <div>
            <label className="label">Password</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div>
            <label className="label">Confirm Password</label>
            <input
              className="input"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Signup
          </button>
        </form>
        <div className="text-xs text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/login/admin" className="text-blue-600">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

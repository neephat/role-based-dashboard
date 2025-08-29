import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Loader from "../components/Loader";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard/admin";
  const usersList = useSelector((s) => s.users.list || []);
  const { token } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      dispatch(
        login({
          token: "admin-token",
          role: "admin",
          user: { email, password },
          usersList: usersList,
        })
      );
      if (token) {
        navigate(from, { replace: true });
      } else {
        setError("Incorrect Username or Password.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <>
      <div className="max-w-md mx-auto ">
        <div className="card">
          <h1 className="text-2xl font-semibold mb-2">Admin Login</h1>
          <p className="text-sm text-gray-600 mb-4">
            Use any email/password for demo.
          </p>
          <form onSubmit={handleSubmit} className="space-y-4 relative">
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
            {error && <div className="text-red-600 text-sm">{error}</div>}
            <button
              type="submit"
              className="btn-primary w-full"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
          <div className="text-xs text-gray-600 mt-4">
            Other:{" "}
            <Link className="text-blue-600" to="/login/merchant">
              Merchant
            </Link>{" "}
            •{" "}
            <Link className="text-blue-600" to="/login/member">
              Member
            </Link>
          </div>
          <div className="text-xs text-gray-600 mt-2">
            No account?{" "}
            <Link to="/signup/admin" className="text-green-600">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

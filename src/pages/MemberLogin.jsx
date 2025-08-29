import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate, useLocation, Link } from "react-router-dom";
import Loader from "../components/Loader";

export default function MemberLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard/member";
  const usersList = useSelector((s) => s.users.list || []);
  const { token } = useSelector((s) => s.auth);

  const requestOtp = () => {
    if (!email) {
      setError("Enter phone or email first.");
      return;
    }
    setError("");
    setOtpMode(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!email) {
      setError("Phone/Email is required.");
      return;
    }
    if (otpMode) {
      if (!otp || otp.length < 4) {
        setError("Enter the 4-digit OTP (demo accepts any).");
        return;
      }
    } else {
      if (!password) {
        setError("Password is required or use OTP.");
        return;
      }
    }
    setLoading(true);
    setTimeout(() => {
      dispatch(
        login({
          token: "member-token",
          role: "member",
          user: { email, password, otp },
          usersList: usersList,
        })
      );
      if (token) {
        setLoading(false);
        navigate(from, { replace: true });
      } else {
        setError("Incorrect Username or Password.");
      }
      setLoading(false);
    }, 600);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-2xl font-semibold mb-2">Member Login</h1>
        <p className="text-sm text-gray-600 mb-4">
          Use password or request OTP (simulated).
        </p>
        <form onSubmit={handleSubmit} className="space-y-4 relative">
          <Loader loading={loading} />
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
            />
          </div>
          {!otpMode && (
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
          )}
          {otpMode && (
            <div>
              <label className="label">OTP</label>
              <input
                className="input"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="1234"
                maxLength={6}
              />
            </div>
          )}
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <div className="flex gap-2">
            {!otpMode && (
              <button
                type="button"
                onClick={requestOtp}
                className="btn-secondary w-1/3"
              >
                Get OTP
              </button>
            )}
            <button
              type="submit"
              className="btn-primary flex-1"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </div>
        </form>
        <div className="text-xs text-gray-600 mt-4">
          Other:{" "}
          <Link className="text-blue-600" to="/login/admin">
            Admin
          </Link>{" "}
          •{" "}
          <Link className="text-blue-600" to="/login/merchant">
            Merchant
          </Link>
        </div>
        <div className="text-xs text-gray-600 mt-2">
          No account?{" "}
          <Link to="/signup/member" className="text-green-600">
            Sign up
          </Link>
        </div>
      </div>
    </div>
  );
}

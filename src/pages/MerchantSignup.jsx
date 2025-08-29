import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, signUp } from "../features/auth/authSlice";
import { addUser } from "../features/users/usersSlice";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";

export default function MerchantSignup() {
  const [storeName, setStoreName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { token } = useSelector((s) => s.auth);

  const handleSignup = (e) => {
    e.preventDefault();
    if (!storeName || !email || !password) {
      alert("All fields required!");
      return;
    }
    setLoading(true);
    const user = {
      id: Date.now(),
      name: storeName,
      email,
      password,
      role: "merchant",
      storeName,
    };
    dispatch(addUser(user));
    dispatch(signUp({ token: "merchant-token", role: "merchant", user }));
    if (token) navigate("/dashboard/merchant");
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-2xl font-semibold mb-2">Merchant Signup</h1>
        <p className="text-sm text-gray-600 mb-4">
          Register your store (demo).
        </p>
        <form onSubmit={handleSignup} className="space-y-4 relative">
          <Loader loading={loading} />
          <div>
            <label className="label">Store Name</label>
            <input
              className="input"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="Fresh Mart"
            />
          </div>
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="owner@shop.com"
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
          <button type="submit" className="btn-primary w-full">
            Signup
          </button>
        </form>
        <div className="text-xs text-gray-600 mt-4">
          Already have an account?{" "}
          <Link to="/login/merchant" className="text-blue-600">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

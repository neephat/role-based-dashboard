import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, signUp } from "../features/auth/authSlice";
import { addUser } from "../features/users/usersSlice";
import { useNavigate, Link } from "react-router-dom";
import Loader from "../components/Loader";

export default function MemberSignup() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { token } = useSelector((s) => s.auth);

  const handleSignup = (e) => {
    e.preventDefault();
    if (!identifier || !password) {
      alert("Please enter phone/email and password.");
      return;
    }
    setLoading(true);
    const user = {
      id: Date.now(),
      name: identifier.split("@")[0] || identifier,
      email: identifier.includes("@") ? identifier : null,
      identifier,
      password,
      role: "member",
      points: 0,
    };
    dispatch(addUser(user));
    dispatch(signUp({ token: "member-token", role: "member", user }));
    if (token) navigate("/dashboard/member");
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-2xl font-semibold mb-2">Member Signup</h1>
        <p className="text-sm text-gray-600 mb-4">Create your member account</p>
        <form onSubmit={handleSignup} className="space-y-4 relative">
          <Loader loading={loading} />
          <div>
            <label className="label">Email</label>
            <input
              className="input"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="name@example.com"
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
          <Link to="/login/member" className="text-blue-600">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}

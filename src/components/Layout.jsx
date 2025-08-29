import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/auth/authSlice";

export default function Layout({ children }) {
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { role, user } = useSelector((s) => s.auth);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold text-lg">
            BusinessCRM
          </Link>
          <div className="flex items-center gap-3">
            <div className="bg-gray-100 shadow rounded-full p-4">
              {user?.email && (
                <span className="text-lg text-gray-800 font-semibold">
                  {user?.email}
                </span>
              )}
              {role && (
                <span className="text-xs text-blue-600 font-bold mx-1 capitalize">
                  {"(" + role.toUpperCase() + ")"}
                </span>
              )}
            </div>
            {role ? (
              <button
                className="btn-secondary"
                onClick={() => {
                  dispatch(logout());
                  navigate(`/login/${role}`);
                }}
              >
                Logout
              </button>
            ) : null}
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}

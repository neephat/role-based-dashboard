import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import AdminLogin from "./pages/AdminLogin";
import MerchantLogin from "./pages/MerchantLogin";
import MemberLogin from "./pages/MemberLogin";

import AdminSignup from "./pages/AdminSignup";
import MerchantSignup from "./pages/MerchantSignup";
import MemberSignup from "./pages/MemberSignup";

import AdminDashboard from "./pages/AdminDashboard";
import MerchantDashboard from "./pages/MerchantDashboard";
import MemberDashboard from "./pages/MemberDashboard";
import { useEffect } from "react";
import { useSelector } from "react-redux";

export default function App() {
  const user = [
    {
      id: 1,
      name: "Alice Admin",
      email: "alice@corp.com",
      role: "admin",
      password: 123456,
    },
    {
      id: 2,
      name: "Marty Merchant",
      email: "marty@shop.com",
      role: "merchant",
      storeName: "Fresh Mart",
      password: 123456,
    },
    {
      id: 3,
      name: "Mina Member",
      email: "mina@example.com",
      role: "member",
      points: 1240,
      password: 123456,
    },
  ];
  const { role, token } = useSelector((s) => s.auth);
  useEffect(() => {
    localStorage.setItem("userInfo", JSON.stringify(user));
  }, []);
  return (
    <Router>
      <Routes>
        {/* Login routes */}
        {!role && !token && (
          <>
            <Route
              path="/login/admin"
              element={
                <Layout>
                  <AdminLogin />
                </Layout>
              }
            />
            <Route
              path="/login/merchant"
              element={
                <Layout>
                  <MerchantLogin />
                </Layout>
              }
            />
            <Route
              path="/login/member"
              element={
                <Layout>
                  <MemberLogin />
                </Layout>
              }
            />

            {/* Signup routes */}
            <Route
              path="/signup/admin"
              element={
                <Layout>
                  <AdminSignup />
                </Layout>
              }
            />
            <Route
              path="/signup/merchant"
              element={
                <Layout>
                  <MerchantSignup />
                </Layout>
              }
            />
            <Route
              path="/signup/member"
              element={
                <Layout>
                  <MemberSignup />
                </Layout>
              }
            />
          </>
        )}
        {/* Protected dashboards */}
        <Route
          path="/dashboard/admin"
          element={
            <ProtectedRoute role="admin">
              <Layout>
                <AdminDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/merchant"
          element={
            <ProtectedRoute role="merchant">
              <Layout>
                <MerchantDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/member"
          element={
            <ProtectedRoute role="member">
              <Layout>
                <MemberDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route path="/" element={<Navigate to="/login/admin" replace />} />
        {role && token ? (
          <Route
            path="*"
            element={<Navigate to={`/dashboard/${role}`} replace />}
          />
        ) : (
          <Route path="*" element={<Navigate to="/login/admin" replace />} />
        )}
      </Routes>
    </Router>
  );
}

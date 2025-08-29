import { createSlice } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";

const initialState = {
  token: localStorage.getItem("token"),
  role: localStorage.getItem("role"),
  user: JSON.parse(localStorage.getItem("user") || "null"),
  message: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      const { token, role, user, usersList } = action.payload;
      console.log("payload:: ", action.payload);
      let matchedUser = null;
      if (role == "member") {
        matchedUser =
          usersList?.length > 0 &&
          usersList?.find(
            (itm) =>
              (itm?.email == user?.email &&
                itm?.password == user?.password &&
                itm?.role == role) ||
              (itm?.email == user?.email && user?.otp && itm?.role == role)
          );
      } else {
        matchedUser =
          usersList?.length > 0 &&
          usersList?.find(
            (itm) =>
              itm?.email == user?.email &&
              itm?.password == user?.password &&
              itm?.role == role
          );
      }
      console.log("MATJHE:: ", matchedUser);

      if (matchedUser) {
        localStorage.setItem("token", token);
        localStorage.setItem("role", role);
        if (user) localStorage.setItem("user", JSON.stringify(user));
        state.token = token;
        state.role = role;
        state.user = user || null;
      } else {
        state.message = "Wrong Credentials";
      }
    },
    signUp: (state, action) => {
      const { token, role, user } = action.payload;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      if (user) {
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("userInfo", JSON.stringify(user));
      }
      state.token = token;
      state.role = role;
      state.user = user || null;
    },
    logout: (state) => {
      state.token = null;
      state.role = null;
      state.user = null;
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      localStorage.removeItem("user");
      localStorage.removeItem("userInfo");
    },
  },
});

export const { login, logout, signUp } = authSlice.actions;
export default authSlice.reducer;

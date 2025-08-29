import { createSlice } from "@reduxjs/toolkit";
import seedUsers from "../../data/users.json";

const persisted = JSON.parse(localStorage.getItem("registeredUsers") || "null");

const initialState = {
  list: persisted && Array.isArray(persisted) ? persisted : seedUsers,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    addUser: (state, action) => {
      const u = action.payload;
      state.list.push(u);
      // persist runtime changes to localStorage (simulating write to file)
      localStorage.setItem("registeredUsers", JSON.stringify(state.list));
    },
  },
});

export const { addUser } = usersSlice.actions;
export default usersSlice.reducer;

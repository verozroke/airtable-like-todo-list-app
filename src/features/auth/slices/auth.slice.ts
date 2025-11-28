import type { User } from "@/shared/types/user";
import { createSlice } from "@reduxjs/toolkit";

const savedAuth = JSON.parse(localStorage.getItem("auth") || "null");

type AuthState = {
  user: User | null,
  token: string | null,
  isLoggedIn: boolean,
}

const initialState: AuthState = savedAuth || {
  user: null,
  token: null,
  isLoggedIn: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isLoggedIn = true;

      localStorage.setItem(
        "auth",
        JSON.stringify({ user, token, isLoggedIn: true })
      );
    },

    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;

      localStorage.removeItem("auth");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

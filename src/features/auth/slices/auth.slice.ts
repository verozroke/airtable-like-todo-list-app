import type { User } from "@/shared/types/user";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type AuthState = {
  user: User | null,
  token: string | null,
  isLoggedIn: boolean,
}

const signedOut: AuthState = {
  user: null,
  token: null,
  isLoggedIn: false,
};

// Storage can be blocked (private mode, embedded page); the session then lasts until reload.
function load(): AuthState {
  try {
    return JSON.parse(localStorage.getItem("auth") || "null") || signedOut;
  } catch {
    return signedOut;
  }
}

function save(state: AuthState | null) {
  try {
    if (state) localStorage.setItem("auth", JSON.stringify(state));
    else localStorage.removeItem("auth");
  } catch {
    // see above
  }
}

const authSlice = createSlice({
  name: "auth",
  initialState: load,
  reducers: {
    setCredentials: (_state, action: PayloadAction<{ user: User; token: string }>) => {
      const { user, token } = action.payload;
      const next = { user, token, isLoggedIn: true };
      save(next);
      return next;
    },

    logout: () => {
      save(null);
      return signedOut;
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;

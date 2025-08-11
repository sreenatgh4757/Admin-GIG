import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthenticationState {
  isAuthenticated: boolean;
  data: string | null;
  rootLoading: boolean;
}

const initialState = {
  isAuthenticated: false,
  data: null,
  rootLoading: false,
} satisfies AuthenticationState as AuthenticationState;

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuthenticatedUser(state, action: PayloadAction<string | null>) {
      state.isAuthenticated = action.payload !== null && action.payload !== '';
      state.data = action.payload;
      state.rootLoading = false;
    },
    setRootLoading(state, action: PayloadAction<boolean | null>) {
      state.rootLoading = action?.payload ?? false;
    },
  },
});

export const { setAuthenticatedUser, setRootLoading } = authSlice.actions;

export default authSlice.reducer;

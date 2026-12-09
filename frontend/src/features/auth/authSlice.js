import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as authService from '../../services/auth.service';
import { parseApiError } from "../../utils/parseApiError";

const DEFAULT_ERROR = 'Terjadi kesalahan, silahkan coba lagi.';

const createFormState = () => ({
  status: 'idle', // 'idle' | 'loading' | 'succeed' | 'failed'
  error: null,
  fieldErrors: {}
});

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (values, { rejectWithValue }) => {
    try {
      return await authService.register(values);
    } catch (err) {
      const { status, message, fieldErrors } = parseApiError(error);

      return rejectWithValue({
        message,
        fieldErrors: status === 409 ? { email: message } : fieldErrors
      });
    }
  },
  {
    // Cegah request ganda saat register masih berjalan
    condition: (_, { getState }) => getState().auth.register.status !== 'loading'
  }
);

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await authService.login(credentials);
      return data.user;
    } catch (error) {
      const { message, fieldErrors } = parseApiError(error);
      // 401 (email/password salah) tampil sebagai pesan umum
      return rejectWithValue({ message, fieldErrors });
    }
  },
  {
    condition: (_, { getState }) => getState().auth.login.status !== 'loading',
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    register: createFormState(),
    login: createFormState()
  },
  reducers: {
    resetRegister(state) {
      state.register = createFormState();
    },
    resetLogin(state) {
      state.login = createFormState();
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.register = { status: 'loading', error: null, fieldErrors: {} };
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.register.status = 'succeeded';
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.register.status = 'failed';
        state.register.error = action.payload?.message ?? DEFAULT_ERROR;
        state.register.fieldErrors = action.payload?.fieldErrors ?? {};
      })

      // Login
      .addCase(loginUser.pending, (state) => {
        state.login = { status: 'loading', error: null, fieldErrors: {} };
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.login.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.login.status = 'failed';
        state.login.error = action.payload?.message ?? DEFAULT_ERROR;
        state.login.fieldErrors = action.payload?.fieldErrors ?? {};
      });
  }
});

export const { resetRegister, resetLogin } = authSlice.actions;

export const selectRegister = (state) => state.auth.register;
export const selectLogin = (state) => state.auth.login;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.user !== null;

export default authSlice.reducer;
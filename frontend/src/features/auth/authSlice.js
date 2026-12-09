import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import * as authService from '../../services/auth.service';
import { parseApiError } from "../../utils/parseApiError";

const createRegisterState = () => ({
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

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    register: createRegisterState()
  },
  reducers: {
    resetRegister(state) {
      state.register = createRegisterState();
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.register = { status: 'pending', error: null, fieldErrors: {} };
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.register.status = 'succeeded';
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.register.status = 'failed';
        state.register.error =
          action.payload?.message ?? 'Terjadi kesalahan, silahkan coba lagi.';
        state.register.fieldErrors = action.payload?.fieldErrors ?? {};
      });
  }
});

export const { resetRegister } = authSlice.actions;
export const selectRegister = (state) => state.auth.register;
export default authSlice.reducer;
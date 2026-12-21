import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { signIn, signOut } from 'next-auth/react';
import { toast } from 'sonner';
import {
  LoginState,
  SignUpState,
  SyncUser,
  UpdateUser,
  UpdateUserPassword,
  UserStateType,
} from '../../types/user';

export const signUp = createAsyncThunk<
  void,
  SignUpState,
  { rejectValue: string }
>('user/signUp', async (SignUpState, { rejectWithValue }) => {
  const { email, username, firstName, lastName, password } = SignUpState;
  try {
    const res = await fetch(`/api/account/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        username,
        firstName,
        lastName,
        password,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      return rejectWithValue(data.message);
    }

    return;
  } catch (error) {
    return rejectWithValue('Unexpected error');
  }
});

export const login = createAsyncThunk<
  void,
  LoginState,
  { rejectValue: string }
>('user/login', async (LoginState, { rejectWithValue }) => {
  const { identifier, password } = LoginState;
  const res = await signIn('credentials', {
    identifier,
    password,
    redirect: false,
  });

  if (!res) {
    return rejectWithValue('Unable to sign in. Please try again.');
  }

  if (!res?.ok) {
    return rejectWithValue(res.error || 'Login failed');
  }
});

export const logout = createAsyncThunk<void, void, { rejectValue: string }>(
  'user/logout',
  async (_, { rejectWithValue }) => {
    try {
      const res = await signOut({ redirect: false });

      if (!res || res.url === null) {
        throw new Error(`Logout failed.`);
      }
    } catch (error) {
      return rejectWithValue(`${error}`);
    }
  },
);

export const updateUser = createAsyncThunk<
  void,
  UpdateUser,
  { rejectValue: string }
>('user/update', async (UpdateUser, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/account/update', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(UpdateUser),
    });
    if (!res.ok) {
      throw new Error(`Update failed failed.`);
    }
  } catch (error) {
    return rejectWithValue(`${error}`);
  }
});

export const updateUserPassword = createAsyncThunk<
  void,
  UpdateUserPassword,
  { rejectValue: string }
>('user/updatePassword', async (data, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/account/update-password', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorData = await res.json();
      return rejectWithValue(errorData.error || 'Password update failed');
    }

    alert('Your password has been updated.');
  } catch (error) {
    return rejectWithValue('Network error');
  }
});

export const deleteUser = createAsyncThunk<
  string,
  void,
  { rejectValue: string }
>('user/delete', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/account/delete', {
      method: 'DELETE',
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
      return rejectWithValue(data?.error || 'Failed to delete user data');
    }

    return data?.message || 'User deleted successfully';
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Unknown error',
    );
  }
});

const initialState: UserStateType = {
  identifier: '',
  password: '',
  userName: '',
  email: '',
  firstName: '',
  lastName: '',
  editingField: null,
  loading: false,
  error: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIdentifier: (state, action: PayloadAction<string>) => {
      const trimIdentifier = action.payload.trim();
      state.identifier = trimIdentifier;
    },
    setPassword: (state, action: PayloadAction<string>) => {
      const trimPassword = action.payload.trim();
      state.password = trimPassword;
    },
    clearError: (state) => {
      state.error = '';
    },
    setFirstName: (state, action: PayloadAction<string>) => {
      const trimFirstName = action.payload.trim();
      state.firstName = trimFirstName;
    },
    setLastName: (state, action: PayloadAction<string>) => {
      const trimLastName = action.payload.trim();
      state.lastName = trimLastName;
    },
    syncUserData: (state, action: PayloadAction<SyncUser>) => {
      state.userName = action.payload.userName;
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.email = action.payload.email;
    },
    setEditingField: (
      state,
      action: PayloadAction<'firstName' | 'lastName' | null>,
    ) => {
      state.editingField = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // sign up
      .addCase(signUp.pending, (state) => {
        state.loading = true;
      })
      .addCase(signUp.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(signUp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Unknown error';
        toast.warning('Warning', {
          description: `${state.error}`,
        });
      })
      // update user
      .addCase(updateUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Unknown error';
        alert(`${state.error}`);
      })
      // update user password
      .addCase(updateUserPassword.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateUserPassword.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(updateUserPassword.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Unknown error';
        alert(`${state.error}`);
      })
      // login
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state) => {
        state.loading = false;
        state.identifier = '';
        state.password = '';
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Unknown error';
      })
      // logout
      .addCase(logout.pending, (state) => {
        state.loading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.identifier = '';
        state.password = '';
        state.userName = '';
        state.email = '';
        state.firstName = '';
        state.lastName = '';
        state.editingField = null;
        state.loading = false;
        state.error = '';
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Unknown error';
      })
      // delete
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state) => {
        state.identifier = '';
        state.password = '';
        state.userName = '';
        state.email = '';
        state.firstName = '';
        state.lastName = '';
        state.editingField = null;
        state.loading = false;
        state.error = '';
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Unknown error';
      });
  },
});

export const {
  setIdentifier,
  setPassword,
  clearError,
  syncUserData,
  setFirstName,
  setLastName,
  setEditingField,
} = userSlice.actions;

export default userSlice.reducer;

export interface UserStateType {
  identifier: string;
  password: string;
  userName: string;
  email: string;
  firstName: string;
  lastName: string;
  editingField: 'firstName' | 'lastName' | null;
  loading: boolean;
  error: string;
}

export interface SignUpState {
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  password: string;
}

export interface LoginState {
  identifier: string;
  password: string;
}

export interface SyncUser {
  userName: string;
  firstName: string;
  lastName: string;
  email: string;
}

export type UpdateUser = Partial<{
  firstName: string;
  lastName: string;
}>;

export interface UpdateUserPassword {
  currentPassword: string;
  newPassword: string;
}

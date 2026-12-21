'use client';

import { useAppDispatch, useAppSelector } from '@/state/hooks';
import {
  deleteUser,
  logout,
  setEditingField,
  setFirstName,
  setLastName,
  syncUserData,
  updateUser,
  updateUserPassword,
} from '@/state/user/userSlice';
import { UpdateUserPassword } from '@/types/user';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export const useAccount = () => {
  const dispatch = useAppDispatch();
  const { userName, email, firstName, lastName, editingField } = useAppSelector(
    (state) => state.user,
  );

  const { data: session, status, update } = useSession();
  const router = useRouter();

  useEffect(() => {
    const syncSessionToState = () => {
      if (status === 'loading') return;

      if (status === 'unauthenticated') {
        router.push('/user/login');
        return;
      }

      if (status === 'authenticated' && session) {
        dispatch(
          syncUserData({
            userName: session.user.username,
            firstName: session.user.firstName,
            lastName: session.user.lastName,
            email: session.user.email || '',
          }),
        );
      }
    };
    syncSessionToState();
  }, [status, session, dispatch, router]);

  const updateFirstName = (value: string) => {
    dispatch(setFirstName(value));
  };

  const updateLastName = (value: string) => {
    dispatch(setLastName(value));
  };

  const startEditing = (field: 'firstName' | 'lastName') => {
    dispatch(setEditingField(field));
  };

  const stopEditing = () => {
    dispatch(setEditingField(null));
  };

  const handleSave = async (field: 'firstName' | 'lastName') => {
    const updateOptions = {
      firstName: firstName,
      lastName: lastName,
    };

    const payload = {
      [field]: updateOptions[field].trim().slice(0, 50),
    };

    await dispatch(updateUser(payload));
    await update();

    dispatch(setEditingField(null));
  };

  const handleUpdatePassword = async (passwords: UpdateUserPassword) => {
    await dispatch(updateUserPassword(passwords));
    await update();
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleDeleteUser = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone.',
    );

    if (!confirmed) return;

    try {
      const message = await dispatch(deleteUser()).unwrap();

      alert(message);
      setTimeout(() => {
        dispatch(logout());
      }, 3000);
    } catch (error) {
      alert(error);
    }
  };

  return {
    userName,
    email,
    firstName,
    lastName,
    editingField,
    updateFirstName,
    updateLastName,
    startEditing,
    stopEditing,
    handleSave,
    handleLogout,
    handleDeleteUser,
    handleUpdatePassword,
  };
};

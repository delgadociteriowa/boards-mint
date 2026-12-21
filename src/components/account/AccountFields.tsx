'use client';

import { useAccount } from '@/app/hooks/useAccount';
import { useSession } from 'next-auth/react';
import Line from '../visuals/Line';
import Spinner from '../visuals/Spinner';
import AccountEditableField from './AccountEditableField';
import AccountField from './AccountField';

const AccountFields = () => {
  const { status } = useSession();
  const {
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
  } = useAccount();
  const isEditingFirst = editingField === 'firstName';
  const isEditingLast = editingField === 'lastName';
  return (
    <>
      {status === 'loading' ? (
        <Spinner />
      ) : (
        <>
          <AccountField label='user name' value={userName ?? '-'} />
          <Line />
          <AccountField label='email' value={email ?? '-'} />
          <Line />
          <AccountEditableField
            label='first name'
            value={firstName ?? '-'}
            editing={isEditingFirst}
            onChange={(value) => updateFirstName(value)}
            onEdit={() => startEditing('firstName')}
            onSave={() => handleSave('firstName')}
            onCancel={() => stopEditing()}
          />
          <Line />
          <AccountEditableField
            label='last name'
            value={lastName ?? '-'}
            editing={isEditingLast}
            onChange={(value) => updateLastName(value)}
            onEdit={() => startEditing('lastName')}
            onSave={() => handleSave('lastName')}
            onCancel={() => stopEditing()}
          />
          <Line />
        </>
      )}
    </>
  );
};

export default AccountFields;

import React from 'react';
import { type User, UserContext } from './UserContext';

const UserProvider = ({ user, children }: { user: User; children: React.ReactNode }) => {
  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

export default UserProvider;

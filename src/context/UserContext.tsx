import React, { createContext } from 'react';

type User = {
  id: string;
  name: string;
}

const UserContext = createContext<User | null>(null);

export { UserContext };
export type { User };

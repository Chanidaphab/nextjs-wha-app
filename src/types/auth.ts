export type UserRole = 'admin' | 'user';

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  image?: string | null;
  role: UserRole;
  emailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
};
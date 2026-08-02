import { createContext } from "react";
import type { UserProfile } from "../types/users";
import type { AccessToken, StoredToken } from "../types/authProps";

export interface AuthContextProps {
  profile: UserProfile | null;
  accessToken: StoredToken | null;
  setProfile: (user_profile: UserProfile | null) => void;
  setAccessToken: (newAccToken: AccessToken | null) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextProps | undefined>(
  undefined,
);

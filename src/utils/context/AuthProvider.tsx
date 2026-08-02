import { useState } from "react";
import type { UserProfile } from "../types/users";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { AccessToken, StoredToken } from "../types/authProps";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessTokenState] = useState<StoredToken | null>(
    () => {
      const localToken = localStorage.getItem("accessToken");
      return localToken ? JSON.parse(localToken) : null;
    },
  );

  const [profile, setProfileState] = useState<UserProfile | null>(() => {
    const storedProfile = localStorage.getItem("profile");
    return storedProfile ? JSON.parse(storedProfile) : null;
  });

  function setAccessToken(newAccToken: AccessToken | null) {
    if (newAccToken) {
      const temp: StoredToken = {
        ...newAccToken,
        expires_at: Date.now() + newAccToken.expires_in * 1000,
      };
      localStorage.setItem("accessToken", JSON.stringify(temp));
      setAccessTokenState(temp);
    } else {
      localStorage.removeItem("accessToken");
      setAccessTokenState(null);
    }
  }

  function setProfile(user_profile: UserProfile | null) {
    if (user_profile)
      localStorage.setItem("profile", JSON.stringify(user_profile));
    else localStorage.removeItem("profile");
    setProfileState(user_profile);
  }

  function logout() {
    setAccessToken(null);
    setProfile(null);
  }

  return (
    <AuthContext.Provider
      value={{ profile, accessToken, setProfile, setAccessToken, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

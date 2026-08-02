import { useState, useEffect } from "react";
import type { UserProfile } from "../types/users";

interface ProfileProps {
  user: UserProfile | null;
  loading: boolean;
  error: Error | null;
}

export function useUserProfile(): ProfileProps {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem("profile");
      if (storedProfile) {
        setUser(JSON.parse(storedProfile) as UserProfile, error: null);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err
          : new Error("Failed to parse stored profile"),
      );
    } finally {
      setLoading(false);
    }
  }, []);

  return { user, loading, error };
}

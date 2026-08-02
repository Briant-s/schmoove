import type { UserProfile } from "../types/users";
import type { AccessToken, StoredToken } from "../types/authProps";

const BUFFER = 30000;
const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;

export async function getAccessToken(
  clientID: string,
  redirect_uri: string,
  code: string,
): Promise<AccessToken> {
  const codeVerifier = localStorage.getItem("codeVerifier");
  // in getAccessToken
  const params = new URLSearchParams();
  params.append("client_id", clientID);
  params.append("grant_type", "authorization_code");
  params.append("code", code);
  params.append("redirect_uri", redirect_uri);
  params.append("code_verifier", codeVerifier!);

  const result = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params,
  });

  if (!result.ok) {
    const errorBody = await result.text();
    throw new Error(`Token exchange failed (${result.status}): ${errorBody}`);
  }

  return await result.json();
}

export async function getRefreshedToken(
  clientID: string,
  refresh_token: string,
): Promise<AccessToken> {
  const params = new URLSearchParams();
  params.append("grant_type", "refresh_token");
  params.append("refresh_token", refresh_token);
  params.append("client_id", clientID);

  const payload = {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params,
  };

  const result = await fetch("https://accounts.spotify.com/api/token", payload);

  if (!result.ok) {
    const errorBody = await result.text();
    throw new Error(`Token refresh failed (${result.status}): ${errorBody}`);
  }

  return await result.json();
}

export async function fetchProfile(acc_token: string): Promise<UserProfile> {
  const result = await fetch("https://api.spotify.com/v1/me", {
    method: "GET",
    headers: { Authorization: `Bearer ${acc_token}` },
  });

  return await result.json();
}

export async function getValidAccessToken(): Promise<string> {
  const storedToken = localStorage.getItem("accessToken");
  if (!storedToken) throw new Error("REAUTH Required");

  const accesToken: StoredToken = JSON.parse(storedToken);

  if (Date.now() < accesToken.expires_at - BUFFER) {
    return accesToken.access_token;
  }

  try {
    const refreshed = await getRefreshedToken(
      CLIENT_ID,
      accesToken.refresh_token,
    );
    const newToken: StoredToken = {
      ...refreshed,
      expires_at: Date.now() + refreshed.expires_in * 1000,
      refresh_token: refreshed.refresh_token ?? accesToken.refresh_token,
    };
    localStorage.setItem("accessToken", JSON.stringify(newToken));
    return newToken.access_token;
  } catch {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("profile");
    throw new Error("REAUTH Required");
  }
}

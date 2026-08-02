import { generateCodeVerifier, generateCodeChallenge } from "./proofGen";

// redirect flow
export async function redirectToAuthPKCEFlow(
  clientID: string,
  redirect_uri: string,
) {
  // 1. Generate proof key
  const codeVerifier = generateCodeVerifier(128);

  localStorage.setItem("codeVerifier", codeVerifier);
  const codeChallenge = await generateCodeChallenge(codeVerifier);

  // 2. Save in local storage for later
  localStorage.setItem("codeVerifier", codeVerifier);

  // 3. Create Auth Request
  const request = new URLSearchParams();
  request.append("client_id", clientID);
  request.append("response_type", "code");
  request.append("redirect_uri", redirect_uri);
  request.append(
    "scope",
    "user-read-private user-read-email user-top-read user-read-currently-playing",
  );
  request.append("code_challenge_method", "S256");
  request.append("code_challenge", codeChallenge);

  // 4. Redirect to Spotify
  document.location = `https://accounts.spotify.com/authorize?${request.toString()}`;
}

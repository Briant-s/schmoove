// Generates random secret to keep it locally
export function generateCodeVerifier(keyLength: number) {
  const array = new Uint8Array(keyLength);
  const charset =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~";
  window.crypto.getRandomValues(array);
  return Array.from(array, (byte) => charset[byte % charset.length]).join("");
}

export async function generateCodeChallenge(codeVerifier: string) {
  // convert string to raw bytes so can be used by digest
  const raw = new TextEncoder().encode(codeVerifier);
  // One way hashing using SHA-256
  const digest = await window.crypto.subtle.digest("SHA-256", raw);
  const uintstr = String.fromCharCode.apply(null, [...new Uint8Array(digest)]);

  // convert to base64
  return btoa(uintstr)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

import { Card } from "@mantine/core";
import { redirectToAuthPKCEFlow } from "../utils/auth/redirectFlow";
import { getAccessToken, fetchProfile } from "../utils/auth/profileFlow";
import { useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../utils/hooks/useAuth";

const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI;

function Callback() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("Logging in...");
  const { setAccessToken, setProfile } = useAuth();
  const hasRun = useRef(false);

  useEffect(() => {
    if (hasRun.current) return;
    hasRun.current = true;
    console.log("PKCEFlow effect running");

    async function PKCEFlow() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      if (!code) {
        redirectToAuthPKCEFlow(CLIENT_ID, REDIRECT_URI);
        // setStatus("DEBUG: no code param found — check console");
      } else {
        try {
          const accessToken = await getAccessToken(
            CLIENT_ID,
            REDIRECT_URI,
            code,
          );
          setAccessToken(accessToken);
          console.log("✅ Access token received");

          const profile = await fetchProfile(accessToken.access_token);
          setProfile(profile);
          console.log("✅ Profile received:");

          window.history.replaceState({}, document.title, "/me/home");
          navigate("/me/home", { replace: true });
        } catch (err) {
          console.error(err);
          setStatus("Login failed. Please Try Again.");
        }
      }
    }
    PKCEFlow();
  }, [navigate, setAccessToken, setProfile]);

  return <Card>{status}</Card>;
}

export default Callback;

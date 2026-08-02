import { Button, Card, Center, Stack, Text } from "@mantine/core";
import { FaSpotify } from "react-icons/fa";
import { useNavigate } from "react-router";
import { redirectToAuthPKCEFlow } from "../utils/auth/redirectFlow";

const CLIENT_ID = import.meta.env.VITE_CLIENT_ID;
const REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI;

function LoginPage() {
  function handleLogin() {
    redirectToAuthPKCEFlow(CLIENT_ID, REDIRECT_URI);
  }

  const navigate = useNavigate();
  return (
    <Stack h="100dvh" justify="center">
      <Center>
        <Card bg="none" w="480">
          <Stack align="center">
            <Text>Welcome to Schmoove, login with</Text>
            <Button
              fullWidth
              bg="#1DB954"
              leftSection={<FaSpotify size={14} />}
              onClick={handleLogin}
            >
              Spotify
            </Button>
            <Button
              fullWidth
              onClick={() => navigate("/registration", { replace: true })}
            >
              Create Account
            </Button>
          </Stack>
        </Card>
      </Center>
    </Stack>
  );
}

export default LoginPage;

import { Stack, Center, Text, Card, Anchor } from "@mantine/core";
import { Link } from "react-router";

function RegisPage() {
  return (
    <Stack h="100dvh" justify="center">
      <Center>
        <Card bg="none" w="480">
          <Stack align="center">
            <Stack gap="0.2">
              <Text size="xl">Welcome to Schmoove</Text>
              <Text size="sm">
                Already have an account?{" "}
                <Anchor underline="hover" component={Link} to="/login">
                  Login Here
                </Anchor>
              </Text>
            </Stack>
          </Stack>
        </Card>
      </Center>
    </Stack>
  );
}

export default RegisPage;

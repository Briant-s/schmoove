import { Stack } from "@mantine/core";
import Layout from "../Layout";
import { useAuth } from "../utils/hooks/useAuth";
import {
  ArtistsInsights,
  TracksInsights,
  GenreInsights,
  ColorInsights,
} from "../components/insights";

function MainInsights() {
  const { profile, logout } = useAuth();
  return (
    <Layout
      fullBleed
      user_avatar={profile?.images?.[0]?.url ?? null}
      logout={logout}
    >
      <Stack gap={0}>
        <TracksInsights c="green.1" />
        <ArtistsInsights c="blue.1" />
        <GenreInsights c="red.1" />
        <ColorInsights c="violet.1" />
      </Stack>
    </Layout>
  );
}

export default MainInsights;

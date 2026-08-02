import Layout from "../Layout";
import { Box, SimpleGrid, Stack } from "@mantine/core";
import { useAuth } from "../utils/hooks/useAuth";
import UserCard from "../components/UserCard";
import { useTopTracks } from "../utils/query/useTopTracks";
import CurrentListen from "../components/CurrentListenCard";
import { useCurrentlyListen } from "../utils/query/useCurrentlyListening";
import NavigationCard from "../components/NavigationCard";

function MainDash() {
  const { profile, logout } = useAuth();

  const tracksQuery = useTopTracks("short_term");
  const currentQuery = useCurrentlyListen();

  return (
    <Layout user_avatar={profile?.images?.[0]?.url ?? null} logout={logout}>
      <Box mt={30}>
        <UserCard
          display_name={profile?.display_name}
          external_url={profile?.external_urls.spotify}
          album_urls={
            tracksQuery.data?.items
              ?.map((item) => item.album?.images?.[0]?.url)
              .filter(Boolean) ?? []
          }
        />
        <SimpleGrid cols={{ base: 1, lg: 2 }}>
          <Stack gap="0.5rem">
            <CurrentListen
              current={currentQuery.data ?? null}
              isLoading={currentQuery.isLoading}
              error={currentQuery.error}
            />
            <NavigationCard />
          </Stack>
          {/* <ArtistsCard
            artists={artistsQuery.data?.items ?? []}
            isLoading={artistsQuery.isLoading}
            error={artistsQuery.error}
          /> */}
        </SimpleGrid>
      </Box>
    </Layout>
  );
}

export default MainDash;

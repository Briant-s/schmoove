import {
  Card,
  Stack,
  Text,
  Title,
  Skeleton,
  Group,
  Avatar,
  Anchor,
} from "@mantine/core";
import type { ArtistObject } from "../utils/types/queryObjects";

interface Props {
  artists: ArtistObject[];
  isLoading: boolean;
  error: Error | null;
}

function ArtistsCard({ artists, isLoading, error }: Props) {
  if (error) return <Text>Something went wrong</Text>;
  return (
    <Skeleton visible={isLoading}>
      <Card>
        <Stack>
          <Title order={6} c="dimmed">
            TOP ARTISTS LISTENED
          </Title>
          {artists.map((artist, index) => (
            <div key={artist.id}>
              <Group>
                <Text>{index + 1}</Text>
                <Group>
                  <Avatar src={artist.images[0].url} />
                  <Anchor
                    href={artist.external_urls.spotify}
                    underline="hover"
                    c="black"
                  >
                    <Text>{artist.name}</Text>
                  </Anchor>
                </Group>
              </Group>
            </div>
          ))}
        </Stack>
      </Card>
    </Skeleton>
  );
}

export default ArtistsCard;

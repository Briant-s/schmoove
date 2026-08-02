import {
  Center,
  Loader,
  SegmentedControl,
  Stack,
  Text,
  Spoiler,
  ScrollArea,
  Button,
  Box,
  SimpleGrid,
  Image,
  Flex,
  Group,
} from "@mantine/core";
import SectionPill from "../SectionPill";
import { useState } from "react";
import { useTopTracks } from "../../utils/query/useTopTracks";
import type { TimeRange } from "../../utils/query/useTopTracks";
import TracksCard from "../TracksCard";
import { useMediaQuery } from "@uidotdev/usehooks";
import { useTopArtists } from "../../utils/query/useTopArtists";

const PILL_OPTIONS = [
  { label: "Recent", value: "short_term" },
  { label: "This Season", value: "medium_term" },
  { label: "All Time", value: "long_term" },
];

interface Props {
  c?: string;
}

function ArtistsInsights({ c = "green.2" }: Props) {
  const [view, setView] = useState<TimeRange>("short_term");
  const isDekstopView = useMediaQuery("(min-width: 768px)");

  const artistsQuery = useTopArtists(view);

  return (
    <section
      style={{
        height: "100dvh",
        width: "100dvw",
        display: "flex",
        backgroundColor: `var(--mantine-color-${c?.replace(".", "-")})`,
        overflowY: "hidden",
      }}
    >
      <Center w="100%" h="100%" m="xl">
        <Stack h="100%" w="100%" pt="4dvh" align="center">
          <SectionPill title="Artists" c="blue.2" />
          <Text size="xl" fw={600}>
            Your Favorite Artists
          </Text>
          <SegmentedControl
            value={view}
            onChange={(val) => setView(val as TimeRange)}
            withItemsBorders={false}
            data={PILL_OPTIONS}
            styles={{
              label: { fontFamily: "RobotoMono, monospace" },
            }}
          />
          {artistsQuery.isLoading && <Loader color="blue" type="dots" />}
          {artistsQuery.isError && (
            <Text size="sm" c="red">
              Failed to load requested tracks
            </Text>
          )}
          {artistsQuery.data && (
            <Box w="90%" h={300}>
              <Flex h="100%" align="center" justify="center">
                <Flex
                  gap="3rem"
                  align={{ base: "colum", xs: "flex-end" }}
                  direction={{ base: "column", xs: "row" }}
                >
                  <Stack align="center">
                    <Image
                      radius="md"
                      h={120}
                      w="auto"
                      fit="contain"
                      src={artistsQuery.data?.items[1].images[0].url}
                    />
                    <Text size="xs">{artistsQuery.data?.items[1].name}</Text>
                  </Stack>
                  <Stack align="center">
                    <Image
                      radius="md"
                      h={160}
                      w="auto"
                      fit="contain"
                      src={artistsQuery.data?.items[0].images[0].url}
                    />
                    <Text size="xs">{artistsQuery.data?.items[0].name}</Text>
                  </Stack>
                  <Stack align="center">
                    <Image
                      radius="md"
                      h={120}
                      w="auto"
                      fit="contain"
                      src={artistsQuery.data?.items[2].images[0].url}
                    />
                    <Text size="xs">{artistsQuery.data?.items[2].name}</Text>
                  </Stack>
                </Flex>
              </Flex>
              <SimpleGrid cols={{ base: 1, xs: 3 }}>
                {artistsQuery.data?.items?.slice(3).map((artist, index) => (
                  <Group align="center" key={artist.id}>
                    <Text>{index + 4}</Text>
                    <Group>
                      <Image
                        radius="md"
                        h={40}
                        w="auto"
                        fit="contain"
                        src={artist.images[0].url}
                      />
                      <Text size="xs">{artist.name}</Text>
                    </Group>
                  </Group>
                ))}
              </SimpleGrid>
            </Box>
          )}
        </Stack>
      </Center>
    </section>
  );
}

export default ArtistsInsights;

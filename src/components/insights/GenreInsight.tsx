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

function GenresInsights({ c = "green.2" }: Props) {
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
          <SectionPill title="Genre" c="blue.2" />
          <Text size="xl" fw={600}>
            Your Genre Vibes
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
        </Stack>
      </Center>
    </section>
  );
}

export default GenresInsights;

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
} from "@mantine/core";
import SectionPill from "../SectionPill";
import { useState } from "react";
import { useTopTracks } from "../../utils/query/useTopTracks";
import type { TimeRange } from "../../utils/query/useTopTracks";
import TracksCard from "../TracksCard";
import { useMediaQuery } from "@uidotdev/usehooks";

const PILL_OPTIONS = [
  { label: "Recent", value: "short_term" },
  { label: "This Season", value: "medium_term" },
  { label: "All Time", value: "long_term" },
];

interface Props {
  c?: string;
}

function TracksInsights({ c = "green.2" }: Props) {
  const [view, setView] = useState<TimeRange>("short_term");
  const isDekstopView = useMediaQuery("(min-width: 768px)");

  const trackQuery = useTopTracks(view);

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
          <SectionPill title="Tracks" c="blue.2" />
          <Text size="xl" fw={600}>
            Your Music Journey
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
          {trackQuery.isLoading && <Loader color="blue" type="dots" />}
          {trackQuery.isError && (
            <Text size="sm" c="red">
              Failed to load requested tracks
            </Text>
          )}
          {trackQuery.data && (
            <ScrollArea
              h="70%"
              w={{ base: "100%", xs: "65%" }}
              px={{ base: 0, xs: "sm" }}
              type="auto"
            >
              <Spoiler
                maxHeight={450}
                showLabel={
                  <Button component="div" variant="light" radius="md" mt="md">
                    Show more tracks
                  </Button>
                }
                hideLabel={
                  <Button component="div" variant="light" radius="md" mt="sm">
                    Hide Tracks
                  </Button>
                }
                styles={{
                  control: {
                    width: "100%",
                    margin: "1.5 rem auto",
                    display: "flex",
                    justifyContent: "center",
                    fontWeight: 600,
                    textDecoration: "none",
                  },
                }}
              >
                <Box
                  style={{
                    columnCount: isDekstopView ? 2 : 1,
                    columnGap: "var(--mantine-spacing-md)",
                  }}
                >
                  {trackQuery.data.items.map((track, index) => (
                    <div key={track.id}>
                      <TracksCard index={index} track={track} />
                    </div>
                  ))}
                </Box>
              </Spoiler>
            </ScrollArea>
          )}
        </Stack>
      </Center>
    </section>
  );
}

export default TracksInsights;

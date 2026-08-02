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

interface Props {
  c?: string;
}

function ColorInsights({ c = "green.2" }: Props) {
  const [view, setView] = useState<TimeRange>("short_term");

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
          <SectionPill title="Aura" c="blue.2" />
          <Text size="xl" fw={600}>
            Your Music Taste Colorized
          </Text>
        </Stack>
      </Center>
    </section>
  );
}

export default ColorInsights;

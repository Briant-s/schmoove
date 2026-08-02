import { Stack, Text, Group, Image, Paper, Box } from "@mantine/core";
import type { TrackObject } from "../utils/types/queryObjects";

interface Props {
  index: number;
  track: TrackObject;
}

function TracksCard({ track, index }: Props) {
  return (
    <Paper
      p={8}
      bg="none"
      style={{
        breakInside: "avoid",
        display: "inline-block",
        width: "100%",
      }}
    >
      <Group wrap="nowrap">
        <Text size="sm">{index + 1}</Text>
        <Group wrap="nowrap">
          <Image
            radius="md"
            h={40}
            w="auto"
            fit="contain"
            src={track.album.images[0].url}
          />
          <Stack gap="0" style={{ flex: 1, overflow: "hidden" }} w="100%">
            <Text size="sm">{track.name}</Text>
            <Box w={{ base: "14em" }}>
              <Text
                ff="RobotoMono, monospace"
                c="dimmed"
                size="xs"
                truncate="end"
              >
                {track.artists.map((a) => a.name).join(", ")}
              </Text>
            </Box>
          </Stack>
        </Group>
      </Group>
    </Paper>
  );
}

export default TracksCard;

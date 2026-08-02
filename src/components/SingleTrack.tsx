import { Box, Group, Paper, Stack, Text, Image } from "@mantine/core";
import type { CurrentlyPlaying } from "../utils/types/queryObjects";
import { PiSpeakerHighFill, PiSpeakerNoneFill } from "react-icons/pi";

function SingleTrack(current: CurrentlyPlaying) {
  return (
    <Paper>
      <Group>
        <Group gap="0.4rem">
          {current.is_playing ? (
            <PiSpeakerHighFill size={14} />
          ) : (
            <PiSpeakerNoneFill size={14} />
          )}

          <Box
            w={8}
            h={8}
            bg={current.is_playing ? "green.5" : "gray.5"}
            style={{ borderRadius: "50%" }}
          />
        </Group>
        <Group gap="0.7rem">
          <Image
            h={40}
            src={current.item.album.images[0].url}
            radius="md"
            w="auto"
            fit="contain"
          />
          <Stack gap="0.1rem">
            <Text fz={{ base: 14, xs: "md" }}>{current.item.name}</Text>
            <Text fz={{ base: 10, xs: "sm" }} c="dimmed">
              {current.item.artists.map((a) => a.name).join(", ")}
            </Text>
          </Stack>
        </Group>
      </Group>
    </Paper>
  );
}

export default SingleTrack;

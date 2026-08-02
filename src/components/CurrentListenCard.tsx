import { Card, Skeleton, Stack, Text, Title } from "@mantine/core";
import SingleTrack from "./SingleTrack";
import type { CurrentlyPlaying } from "../utils/types/queryObjects";

interface Props {
  current: CurrentlyPlaying | null | undefined;
  isLoading: boolean;
  error: Error | null;
}

function CurrentListen({ current, isLoading, error }: Props) {
  if (error) return <Text>Something went wrong</Text>;

  return (
    <Card>
      <Stack>
        <Title order={6} c="dimmed">
          CURRENT PULSE
        </Title>
        <Skeleton visible={isLoading}>
          {current ? (
            <SingleTrack {...current} />
          ) : (
            <Text c="dimmed" size="sm">
              Nothing playing right now
            </Text>
          )}
        </Skeleton>
      </Stack>
    </Card>
  );
}

export default CurrentListen;

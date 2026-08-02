import {
  Anchor,
  Box,
  Card,
  Group,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import AlbumCard from "./AlbumCard";
import { HiArrowRight } from "react-icons/hi";
import { useMediaQuery } from "@mantine/hooks";

interface UserCardProps {
  display_name: string | undefined;
  external_url: string | undefined;
  album_urls: string[];
}

function UserCard({ display_name, external_url, album_urls }: UserCardProps) {
  const isSmallDevice = useMediaQuery("(max-width: 32em)");

  return (
    <Box
      pos="relative"
      h={{ base: 270, xs: 400, lg: 500 }}
      w={{ base: "100%", lg: 1000 }}
      mx="auto"
    >
      <Box h="100%" pos="relative" bg="">
        <Card h="100%" bg="none" pos="relative" style={{ zIndex: 10 }}>
          <Paper w="100%" h="100%" bg="none" m={0}>
            <Stack
              h="100%"
              w="100%"
              justify="center"
              align="center"
              gap="1.5rem"
            >
              <Stack gap="0.5rem">
                <Title order={4} c="dimmed" size="sm">
                  Your Musical Headspace,{" "}
                </Title>
                <Anchor href={external_url} c="black">
                  <Text
                    size="2rem"
                    style={{ textTransform: "lowercase" }}
                    ff="Cabin, sans-serif"
                  >
                    @{display_name}
                  </Text>
                </Anchor>
              </Stack>
              <Anchor underline="always">
                <Group gap="0.5rem">
                  <Text size="sm">based on your recent listens</Text>
                  <HiArrowRight size={14} />
                </Group>
              </Anchor>
            </Stack>
          </Paper>
        </Card>
        {album_urls[0] && (
          <AlbumCard
            src={album_urls[0]}
            size={{ base: 90, lg: 120 }}
            top={{ base: "20px", xs: "90px" }}
            right={{ base: "20px" }}
            rotate="8deg"
          />
        )}
        {!isSmallDevice && album_urls[1] && (
          <AlbumCard
            src={album_urls[1]}
            size={{ base: 90, lg: 120 }}
            top={{ base: "200px", lg: "300" }}
            right="50px"
            rotate="-10deg"
          />
        )}
        {album_urls[2] && (
          <AlbumCard
            src={album_urls[2]}
            size={{ base: 90, lg: 120 }}
            top={{ base: "20px", xs: "90px" }}
            left={{ base: "20px", lg: "5px" }}
            rotate="-4deg"
          />
        )}
        {!isSmallDevice && album_urls[3] && (
          <AlbumCard
            src={album_urls[3]}
            size={{ base: 90, lg: 120 }}
            top={{ base: "90px" }}
            left={{ base: "130px", lg: "160px" }}
            rotate="5deg"
          />
        )}
        {!isSmallDevice && album_urls[4] && (
          <AlbumCard
            src={album_urls[4]}
            size={{ base: 90, lg: 120 }}
            top={{ base: "200px", lg: "230px" }}
            left={{ base: "75px" }}
            rotate="10deg"
          />
        )}
      </Box>
    </Box>
  );
}

export default UserCard;

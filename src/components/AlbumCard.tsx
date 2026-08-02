import { Card, Image, Text } from "@mantine/core";

interface AlbumProps {
  src?: string;
  size?: number | Record<string, number>;
  top?: string | Record<string, string>;
  bottom?: string | Record<string, string>;
  right?: string | Record<string, string>;
  left?: string | Record<string, string>;
  rotate?: string;
}

function AlbumCard({
  src,
  size = 90,
  top,
  bottom,
  left,
  right,
  rotate,
}: AlbumProps) {
  return (
    <Card
      p={0}
      radius="md"
      shadow="md"
      w={size}
      h={size}
      top={top}
      bottom={bottom}
      right={right}
      left={left}
      pos="absolute"
      style={{
        transform: rotate ? `rotate(${rotate})` : undefined,
        zIndex: 1,
      }}
    >
      <Image src={src} w="100%" h="100%" fit="contain" />
    </Card>
  );
}

export default AlbumCard;

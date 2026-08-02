import { Card, Center, Text, Title } from "@mantine/core";

interface Props {
  title?: string;
  c?: string;
}

function SectionPill({ title, c }: Props) {
  return (
    <Card
      p="xs"
      w="fit-content"
      withBorder
      style={{
        borderColor: `var(--mantine-color-${c?.replace(".", "-")})`,
        borderWidth: 4,
      }}
      radius={16}
    >
      <Center>
        <Title order={5} c="dimmed" size="sm">
          {title}
        </Title>
      </Center>
    </Card>
  );
}

export default SectionPill;

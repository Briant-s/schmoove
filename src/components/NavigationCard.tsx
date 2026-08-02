import { Card, Group, Text, Title } from "@mantine/core";

interface NavItemProps {
  page_title: string;
  src?: string;
}

function NavItem({ page_title }: NavItemProps) {
  return (
    <Card>
      <Group>
        <Text ff="RobotoMono, monospace" size="sm">
          {page_title}
        </Text>
      </Group>
    </Card>
  );
}

function NavigationCard() {
  return (
    <Card>
      <Title order={4} size="sm" c="dimmed">
        EXPLORE YOUR HEADSPACE
      </Title>
      <NavItem page_title="Sound Trail" />
      <NavItem page_title="My Atmosphere" />
    </Card>
  );
}

export default NavigationCard;

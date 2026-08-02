import {
  AppShell,
  Text,
  Stack,
  Container,
  Grid,
  Paper,
  Card,
  Group,
  Button,
  ActionIcon,
  SimpleGrid,
  Switch,
  Avatar,
  Box,
} from "@mantine/core";
import { HiChevronDoubleLeft, HiChevronDoubleRight } from "react-icons/hi";
import { useState, type ReactNode } from "react";
import UserButton from "./components/UserButton";
import ThemeSwitch from "./components/ThemeSwitch";

interface LayoutProps {
  children: React.ReactNode;
  user_avatar: string | null;
  logout: () => void;
  fullBleed?: boolean;
}

function Layout({ children, user_avatar, logout, fullBleed }: LayoutProps) {
  return (
    <AppShell
      padding={fullBleed ? "" : "xl"}
      header={{ height: 60, offset: false }}
    >
      <AppShell.Header
        style={{
          padding: 10,
          alignItems: "center",
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          background: "transparent",
          border: "none",
        }}
      >
        <Card bg="transparent">
          <Text
            size="xl"
            fw={900}
            variant="gradient"
            gradient={{ from: "orange", to: "pink", deg: 90 }}
          >
            schmoove
          </Text>
        </Card>

        <Card bg="none">
          <Group justify="flex-end">
            <ThemeSwitch />
            <UserButton avatar_uri={user_avatar} logout={logout} />
          </Group>
        </Card>
      </AppShell.Header>
      <AppShell.Main
        style={{
          backgroundColor:
            "light-dark(var(--mantine-color-ink-1) ,var(--mantine-color-ink-8))",
          overflowY: "auto",
        }}
      >
        <SimpleGrid cols={1}>{children}</SimpleGrid>
      </AppShell.Main>
      <Box component="footer" mt="xl">
        <Card>Test</Card>
      </Box>
    </AppShell>
  );
}

export default Layout;

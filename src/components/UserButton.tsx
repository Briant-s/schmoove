import { Avatar, Menu, UnstyledButton } from "@mantine/core";
import { useNavigate } from "react-router";

interface UserButtonProps {
  avatar_uri: string | null;
  logout: () => void;
}

function UserButton({ avatar_uri, logout }: UserButtonProps) {
  const navigate = useNavigate();

  function handlelogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <Menu width={200}>
      <Menu.Target>
        <UnstyledButton>
          <Avatar src={avatar_uri} />
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item>Profile</Menu.Item>
        <Menu.Item>Settings</Menu.Item>
        <Menu.Item c="red.5" onClick={handlelogout}>
          Log out
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

export default UserButton;

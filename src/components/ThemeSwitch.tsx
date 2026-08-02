import {
  Switch,
  useMantineColorScheme,
  useComputedColorScheme,
} from "@mantine/core";
import { TbSun, TbMoonStars } from "react-icons/tb";

function ThemeSwitch() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme("light", {
    getInitialValueInEffect: true,
  });
  return (
    <Switch
      size="md"
      checked={computedColorScheme === "dark"}
      color="dark.4"
      onChange={(event) =>
        setColorScheme(event.currentTarget.checked ? "dark" : "light")
      }
      onLabel={<TbSun size={14} color="var(--mantine-color-yellow-4)" />}
      offLabel={<TbMoonStars size={14} color="var(--mantine-color-blue-4)" />}
    />
  );
}

export default ThemeSwitch;

import { MdDarkMode, MdLightMode } from "react-icons/md";
import { Button } from "@/shared/components/ui/button";
import { useTheme } from "@/shared/hooks/use-theme";


export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="gap-1.5 rounded-full bg-secondary px-3 text-xs text-muted-foreground hover:text-foreground"
    >
      {isDark ? (
        <MdDarkMode className="size-3.5 text-primary" />
      ) : (
        <MdLightMode className="size-3.5 text-primary" />
      )}
      <span>{isDark ? "Dark Mode" : "Light Mode"}</span>
    </Button>
  );
}

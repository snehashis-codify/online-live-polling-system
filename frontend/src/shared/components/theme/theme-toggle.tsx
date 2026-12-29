import { MdDarkMode, MdLightMode, MdOutlineDarkMode, MdOutlineLightMode } from "react-icons/md";
import { Button } from "@/shared/components/ui/button";
import { useTheme } from "@/shared/hooks/use-theme";

type ThemeToggleProps = {
  /** Square icon button without the "Light/Dark Mode" text (app top bar) */
  iconOnly?: boolean;
};

export function ThemeToggle({ iconOnly = false }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  if (iconOnly) {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleTheme}
        aria-label={label}
        className="rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        {isDark ? <MdOutlineDarkMode className="size-5" /> : <MdOutlineLightMode className="size-5" />}
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      aria-label={label}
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

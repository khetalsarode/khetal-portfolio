import { DevWorkspace } from "@/components/dev-portfolio/workspace";
import { ThemeProvider } from "@/components/theme-provider";

export default function Home() {
  return (
    <ThemeProvider>
      <DevWorkspace />
    </ThemeProvider>
  );
}

import Navbar from "./Navbar";
import Footer from "./Footer";
import ThemeBackground from "./ThemeBackground";
import { useTheme } from "../hooks/useTheme";

export default function Layout({ children }) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[var(--accent-btn-bg)] focus:text-[var(--accent-btn-text)]"
      >
        Skip to content
      </a>

      <ThemeBackground isDark={isDark} />
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />

      <main
        id="main-content"
        className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14"
      >
        {children}
      </main>

      <Footer />
    </div>
  );
}

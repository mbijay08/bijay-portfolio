"use client";

import Link from "next/link";
import { useTheme } from "next-themes";

const nav = [
  { href: "/", label: "Home" },
  { href: "/profile", label: "Profile" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const currentTheme = theme === "system" ? resolvedTheme : theme;

  return (
    <header className="border-b bg-white dark:bg-slate-950">
      <nav className="mx-auto max-w-5xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="font-semibold">
          Bijay
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}

          <button
            onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
            className="rounded-xl border px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-900"
            aria-label="Toggle dark mode"
            suppressHydrationWarning
          >
            {currentTheme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>
    </header>
  );
}

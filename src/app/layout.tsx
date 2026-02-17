import "./globals.css";
import Navbar from "@/components/Navbar";
import ThemeProvider from "@/components/ThemeProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="text-slate-900 bg-white dark:bg-slate-950 dark:text-slate-100">
        <ThemeProvider>
          <Navbar />
          <div className="mx-auto max-w-5xl px-6 py-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}

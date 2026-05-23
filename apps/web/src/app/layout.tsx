import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DIY Investor Toolkit 7.0",
  description:
    "Portfolio and dividend tracking — software for data management only, not financial advice.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen">
          <header className="border-b border-border bg-card">
            <div className="mx-auto max-w-6xl px-4 py-4">
              <h1 className="text-xl font-bold">DIY Investor Toolkit 7.0</h1>
              <p className="text-xs text-muted-foreground">
                Educational portfolio tracker — not financial advice.
              </p>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}

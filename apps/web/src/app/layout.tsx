import type { Metadata } from "next";
import { CurrencyToggle } from "@/components/currency-toggle";
import { RefreshQuotesButton } from "@/components/refresh-quotes-button";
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
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
              <div>
                <h1 className="text-xl font-bold">DIY Investor Toolkit 7.0</h1>
                <p className="text-xs text-muted-foreground">
                  Educational portfolio tracker — not financial advice.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <CurrencyToggle />
                <RefreshQuotesButton />
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}

import Link from "next/link";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Investment" },
  { href: "/dividends", label: "Dividends" },
  { href: "/positions", label: "Stocks" },
  { href: "/crypto", label: "Crypto" },
  { href: "/sold", label: "Sold" },
  { href: "/recordings", label: "Recording" },
  { href: "/calendar", label: "Calendar" },
  { href: "/calendar/daily", label: "Daily" },
];

export function Nav({ pathname }: { pathname: string }) {
  return (
    <nav className="flex flex-wrap gap-2 border-b border-border pb-4">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "rounded-md px-3 py-2 text-sm font-medium",
            pathname === link.href
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

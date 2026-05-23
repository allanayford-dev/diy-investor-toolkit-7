import Link from "next/link";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Investment" },
  { href: "/dividends", label: "Dividends" },
  { href: "/positions", label: "Stocks" },
  { href: "/crypto", label: "Crypto" },
  { href: "/recordings", label: "Recording" },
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

import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="border-b border-line bg-card/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="" width={40} height={40} />
          <span>
            <span className="block text-lg font-semibold tracking-tight">{site.name}</span>
            <span className="block text-xs text-muted">Building services engineering</span>
          </span>
        </Link>
        <nav className="flex flex-wrap items-center gap-4 text-sm font-medium">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-steel">
              {item.label}
            </Link>
          ))}
          <Link
            href="/search"
            className="rounded-full border border-line px-3 py-1.5 hover:border-steel"
          >
            Search
          </Link>
        </nav>
      </div>
    </header>
  );
}

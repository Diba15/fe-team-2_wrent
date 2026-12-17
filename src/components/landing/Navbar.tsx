import Link from "next/link";

const NAV_LINKS = [
  { href: "#collection", label: "Collection" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#fit-promise", label: "Fit Guide" },
  { href: "#designers", label: "Designers" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e5e5e5] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="text-lg font-semibold tracking-[0.18em] text-[#1a1a1a] uppercase"
        >
          WeRent
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-medium tracking-[0.14em] text-[#6b6b6b] uppercase transition-colors hover:text-[#1a1a1a]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#collection"
          className="border border-[#1a1a1a] bg-[#1a1a1a] px-4 py-2 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:bg-white hover:text-[#1a1a1a]"
        >
          Browse Edit
        </a>
      </div>
    </header>
  );
}

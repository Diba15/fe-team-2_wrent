import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function ReviewNavbar() {
  return (
    <nav className="relative py-10 shadow-[0_5px_10px_rgba(0,0,0,0.2)]">
      <Link
        href="/products/1"
        className="absolute left-8"
        aria-label="Back to Product Detail Page"
      >
        <ChevronLeft size={24} />
      </Link>

      <h1 className="text-center font-bold">REVIEWS (7)</h1>
    </nav>
  );
}

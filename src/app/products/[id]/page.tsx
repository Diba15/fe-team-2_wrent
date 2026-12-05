import Link from "next/link";
import DesignerCard from "@/components/product-detail/designerCard";

export default function ProductDetailPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* TODO 1 (Calvin): Implement Product Preview include image product, name, and rating (wait for kiki clear the component). */}

      {/* TODO 2 (Calvin): Implement Fixed Bottom Nav for product price and rent button. */}

      {/* TODO 3 (Robby): Implement Product Detail Section include Designers card, Fabric, Fit, and Size Guide. */}
      <section className="p-8 text-[#222222]">
        <div className="flex justify-between px-4 text-xs">
          <h2>M</h2>
          <Link href="/size-guide">VIEW SIZE GUIDE</Link>
        </div>

        <hr className="my-2 border-1 border-[#999999]" />

        <div>
          {/* Designers Title */}
          <div className="flex justify-between text-sm">
            <h2 className="font-bold">DESIGNERS</h2>
            <Link href="/collections">VIEW THE COLLECTION</Link>
          </div>

          {/* Designers Card */}
          <DesignerCard />
        </div>

        <hr className="my-2 border-1 border-[#999999]" />
      </section>

      {/* TODO 4 (Kiki): Review Section include stars components, Review categories with percentage, and review card(stars, measure size, height, helpful button, and date post). */}
    </main>
  );
}

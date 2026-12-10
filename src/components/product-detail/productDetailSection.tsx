import Link from "next/link";
import DesignerCard from "@/components/product-detail/designerCard";
import SizeGuideCard from "@/components/product-detail/sizeGuideCard";

export default function ProductDetailSection() {
  return (
    <section className="p-8 text-[#222222]">
      {/* Designer Section */}
      <hr className="mt-2 border-1 border-[#999999]" />

      <div>
        {/* Designers Title */}
        <div className="flex justify-between text-sm mt-2">
          <h2 className="font-bold">DESIGNERS</h2>
          <Link href="/collections">VIEW THE COLLECTION</Link>
        </div>

        {/* Designers Card */}
        <DesignerCard />
      </div>

      <hr className="mt-2 border-1 border-[#999999]" />

      {/* Product Detail Section */}
      <h2 className="font-bold text-sm mt-2">PRODUCT DETAIL</h2>

      <div className="flex flex-col gap-2 mt-2">
        {/* Fabric */}
        <div className="flex justify-between text-sm">
          <h3 className="font-bold">FABRIC</h3>
          <p>SILK</p>
        </div>

        {/* Fit */}
        <div className="flex justify-between text-sm">
          <h3 className="font-bold">FIT</h3>
          <p>TRUE TO SIZE</p>
        </div>

        {/* Size Guide */}
        <SizeGuideCard />
      </div>

      <hr className="mt-2 border-1 border-[#999999]" />
    </section>
  );
}

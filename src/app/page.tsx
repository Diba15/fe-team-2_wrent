import Image from "next/image";
import Link from "next/link";
import { UserRound } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import CollectionSection from "@/components/landing/CollectionSection";
import { dummyProducts } from "@/data/dummyProducts";

const RENTAL_STEPS = [
  {
    step: "01",
    title: "Select Your Piece",
    description:
      "Browse curated kaftans, kebaya, and evening silhouettes. Check fabric notes, size guide, and real renter fit reviews before booking.",
  },
  {
    step: "02",
    title: "Wear With Confidence",
    description:
      "Your piece arrives steamed and ready for your event. Enjoy transparent daily rates starting from Rp 250.000 per day.",
  },
  {
    step: "03",
    title: "Effortless Return",
    description:
      "Send it back once your occasion wraps up. Professional dry-cleaning and garment care are handled entirely by WeRent.",
  },
];

const FIT_HIGHLIGHTS = [
  { label: "Small", pct: 12 },
  { label: "True to Size", pct: 76 },
  { label: "Large", pct: 12 },
];

export default function Home() {
  const heroProduct = dummyProducts[0];

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a]">
      <Navbar />

      <main>
        {/* Editorial Hero */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 pt-8 pb-16 sm:px-8 md:grid-cols-12 md:items-center md:gap-12 md:pt-12 md:pb-24">
          <div className="order-2 md:order-1 md:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#6b6b6b] uppercase">
              Curated Designer Wardrobe
            </p>
            <h1 className="mt-4 text-4xl leading-[1.12] font-light tracking-tight text-[#1a1a1a] sm:text-5xl">
              Wear the piece.
              <br />
              Keep the moment.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#555555] sm:text-base">
              Sewa busana desainer terkurasi untuk acara formal, pesta pernikahan,
              dan momen spesial—lengkap dengan panduan ukuran dan ulasan fit
              asli dari penyewa sebelumnya.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#collection"
                className="bg-[#1a1a1a] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#333333]"
              >
                Explore Collection
              </a>
              <Link
                href={`/products/${heroProduct.id}`}
                className="border border-[#1a1a1a] px-6 py-3.5 text-xs font-medium tracking-[0.16em] text-[#1a1a1a] uppercase transition-colors hover:bg-[#f2f2f2]"
              >
                View Look 01
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-[#e5e5e5] pt-6">
              <div>
                <dt className="text-[10px] tracking-[0.16em] text-[#6b6b6b] uppercase">
                  Starting From
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#1a1a1a]">
                  Rp 250k / day
                </dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.16em] text-[#6b6b6b] uppercase">
                  Garment Care
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#1a1a1a]">
                  Dry-Clean Incl.
                </dd>
              </div>
              <div>
                <dt className="text-[10px] tracking-[0.16em] text-[#6b6b6b] uppercase">
                  Fit Reviews
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#1a1a1a]">
                  Verified Sizing
                </dd>
              </div>
            </dl>
          </div>

          <div className="order-1 md:order-2 md:col-span-6">
            <Link href={`/products/${heroProduct.id}`} className="group block">
              <div className="relative aspect-4/5 w-full overflow-hidden bg-[#f2f2f2]">
                <Image
                  src="/products/contoh-foto-catalog.jpg"
                  alt={heroProduct.name}
                  fill
                  preload={true}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-3 flex items-center justify-between border-b border-[#e5e5e5] pb-2 text-[11px] tracking-[0.16em] text-[#6b6b6b] uppercase">
                <span>Look 01 — {heroProduct.name}</span>
                <span className="text-[#1a1a1a] group-hover:underline">
                  Rent Now →
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* Featured Collection */}
        <CollectionSection products={dummyProducts} />

        {/* How It Works */}
        <section
          id="how-it-works"
          className="mx-auto max-w-6xl border-t border-[#e5e5e5] px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="max-w-xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#6b6b6b] uppercase">
              The Process
            </p>
            <h2 className="mt-2 text-2xl font-light tracking-tight text-[#1a1a1a] sm:text-3xl">
              How WeRent Works
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#e5e5e5] border-y border-[#e5e5e5] md:grid-cols-3 md:divide-x md:divide-y-0">
            {RENTAL_STEPS.map((item) => (
              <div
                key={item.step}
                className="py-8 md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <p className="font-mono text-xs tracking-[0.2em] text-[#6b6b6b]">
                  {item.step}
                </p>
                <h3 className="mt-4 text-base font-medium tracking-tight text-[#1a1a1a]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b6b6b]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Fit Transparency */}
        <section
          id="fit-promise"
          className="bg-[#f7f7f7] border-t border-[#e5e5e5]"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#6b6b6b] uppercase">
                Fit Transparency
              </p>
              <h2 className="mt-2 text-2xl font-light tracking-tight text-[#1a1a1a] sm:text-3xl">
                Sewa tanpa ragu soal ukuran.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#555555]">
                Setiap halaman produk dilengkapi detail kain, tabel size guide,
                dan ulasan penyewa lengkap dengan tinggi badan serta fit
                feedback agar kamu bisa memilih siluet yang paling pas.
              </p>
              <Link
                href={`/products/${heroProduct.id}/reviews`}
                className="mt-6 inline-block border-b border-[#1a1a1a] pb-1 text-xs font-medium tracking-[0.16em] text-[#1a1a1a] uppercase hover:opacity-70"
              >
                Read Renter Reviews
              </Link>
            </div>

            <div className="border border-[#e5e5e5] bg-white p-6 sm:p-8 md:col-span-6">
              <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-3">
                <span className="text-xs font-bold tracking-[0.14em] uppercase">
                  Sample Fit Breakdown
                </span>
                <span className="text-xs text-[#6b6b6b]">
                  {heroProduct.name}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {FIT_HIGHLIGHTS.map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-[#222222]">
                        {item.label}
                      </span>
                      <span className="text-[#6b6b6b]">{item.pct}%</span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full bg-[#ececec]">
                      <div
                        className="h-full bg-[#1a1a1a]"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Designer */}
        <section
          id="designers"
          className="mx-auto max-w-6xl border-t border-[#e5e5e5] px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold tracking-[0.18em] text-[#222222] uppercase">
              Featured Designer
            </h2>
            <Link
              href={`/products/${heroProduct.id}`}
              className="text-xs font-medium tracking-[0.14em] text-[#6b6b6b] uppercase hover:text-[#1a1a1a]"
            >
              View The Collection
            </Link>
          </div>

          <Link
            href={`/products/${heroProduct.id}`}
            className="mt-5 flex items-center justify-between bg-[#ECECEC] p-6 transition-colors hover:bg-[#e2e2e2] sm:p-8"
          >
            <div>
              <p className="text-[11px] tracking-[0.18em] text-[#6b6b6b] uppercase">
                Partner Atelier
              </p>
              <p className="mt-1 text-2xl font-medium tracking-tight text-[#1a1a1a]">
                n atelier
              </p>
              <p className="mt-1 text-xs text-[#555555]">
                Silk eveningwear, kaftans &amp; modern kebaya
              </p>
            </div>

            <div className="flex size-14 items-center justify-center rounded-full bg-[#D4D4D4]">
              <UserRound className="text-gray-600" />
            </div>
          </Link>
        </section>
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-[#e5e5e5] bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-sm font-semibold tracking-[0.18em] uppercase">
              WeRent
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-xs tracking-[0.12em] text-[#6b6b6b] uppercase">
            <a href="#collection" className="hover:text-[#1a1a1a]">
              Collection
            </a>
            <a href="#how-it-works" className="hover:text-[#1a1a1a]">
              How It Works
            </a>
            <a href="#fit-promise" className="hover:text-[#1a1a1a]">
              Fit Guide
            </a>
            <Link
              href={`/products/${heroProduct.id}`}
              className="hover:text-[#1a1a1a]"
            >
              Product Detail
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

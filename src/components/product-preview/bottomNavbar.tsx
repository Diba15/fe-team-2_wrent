interface BottomNavbarProps {
  priceText: string;
}

export default function BottomNavbar({ priceText }: BottomNavbarProps) {
  return (
    <nav
      suppressHydrationWarning
      aria-label="Rental options"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#e5e5e5] bg-white px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] shadow-[0_-2px_8px_rgba(0,0,0,0.08)]"
    >
      <div className="mx-auto flex max-w-screen-md items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#6b6b6b]">Rental price</p>
          <p className="font-semibold">{priceText}</p>
        </div>

        <button
          type="button"
          className="min-h-12 flex-1 rounded bg-black px-6 font-semibold text-white"
        >
          Rent Now
        </button>
      </div>
    </nav>
  );
}

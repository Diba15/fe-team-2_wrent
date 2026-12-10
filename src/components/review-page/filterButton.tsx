"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FilterButton() {
  const [activeFilter, setActiveFilter] = useState("all");

  return (
    <div className="grid grid-cols-4 gap-2 px-3 py-4 border-b-2 border-[#e2e2e2]">
      <button
        type="button"
        onClick={() => setActiveFilter("all")}
        className={`flex items-center justify-center py-2 text-xs 
          leading-none rounded-xs cursor-pointer transition-colors duration-200
          ${
            activeFilter === "all"
              ? "bg-[#C9A844] text-white font-bold"
              : "bg-[#D4D4D4] hover:bg-[#DFC98F]"
          }`}
      >
        All <br /> Reviews
      </button>

      <button
        type="button"
        onClick={() => setActiveFilter("media")}
        className={`flex items-center justify-center py-2 text-xs 
          leading-none rounded-xs cursor-pointer transition-colors duration-200
          ${
            activeFilter === "media"
              ? "bg-[#C9A844] text-white font-bold"
              : "bg-[#D4D4D4] hover:bg-[#DFC98F]"
          }`}
      >
        Photos/ <br /> Videos
      </button>

      <button
        type="button"
        onClick={() => setActiveFilter("newest")}
        className={`flex items-center justify-center py-2 text-xs 
          leading-none rounded-xs cursor-pointer transition-colors duration-200
          ${
            activeFilter === "newest"
              ? "bg-[#C9A844] text-white font-bold"
              : "bg-[#D4D4D4] hover:bg-[#DFC98F]"
          }`}
      >
        Newest <br /> Reviews
      </button>

      <button
        type="button"
        onClick={() => setActiveFilter("rating")}
        className={`flex items-center justify-center py-2 text-xs 
          leading-none rounded-xs cursor-pointer transition-colors duration-200
          ${
            activeFilter === "rating"
              ? "bg-[#C9A844] text-white font-bold"
              : "bg-[#D4D4D4] hover:bg-[#DFC98F]"
          }`}
      >
        Rating: All <ChevronDown size={14} />
      </button>
    </div>
  );
}

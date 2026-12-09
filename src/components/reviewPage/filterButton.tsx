import { ChevronDown } from "lucide-react";

export default function FilterButton() {
    return (
        <div className="grid grid-cols-4 gap-2 px-3 pt-4 pb-2">
          <button
            type="button"
            className="flex items-center justify-center bg-[#C9A844] py-2 text-xs leading-none text-white font-bold rounded-xs"
          >
            All <br /> Reviews
          </button>

          <button
            type="button"
            className="flex items-center justify-center bg-[#D4D4D4] py-2 text-xs leading-none rounded-xs"
          >
            Photos/ <br /> Videos
          </button>

          <button
            type="button"
            className="flex items-center justify-center bg-[#D4D4D4] py-2 text-xs leading-none rounded-xs"
          >
            Newest <br /> Reviews
          </button>

          <button
            type="button"
            className="flex items-center justify-center gap-1 bg-[#D4D4D4] py-2 text-xs whitespace-nowrap rounded-xs"
          >
            Rating: All <ChevronDown size={14} />
          </button>
        </div>
    );
}
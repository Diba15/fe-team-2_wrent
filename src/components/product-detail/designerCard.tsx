import { UserRound } from "lucide-react";

export default function DesignerCard() {
  return (
    <div className="bg-[#ECECEC] m-2 mb-4">
      <div className="h-20 flex justify-between items-center p-4">
        <h2 className="font-medium text-xl">n atelier</h2>

        <div className="flex size-14 items-center justify-center rounded-full bg-[#D4D4D4]">
          <UserRound className="text-gray-600" />
        </div>
      </div>
    </div>
  );
}

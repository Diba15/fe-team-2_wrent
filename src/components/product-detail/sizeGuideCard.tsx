import Link from "next/link";

export default function SizeGuideCard() {
  return (
    <div className="text-sm mt-2 mb-4">
      <div className="flex justify-between">
        <h3 className="font-bold">SIZE GUIDE</h3>
        <Link href="/size-guide" className="text-xs font-semibold">VIEW SIZE GUIDE</Link>
      </div>

      <table className="w-full table-fixed border-collapse border border-[#999999] text-center mt-1">
        {/* Size Guide Header */}
        <thead>
          <tr className="border-b-2 border-[#999999]">
            <th className="py-2">SIZE</th>
            <th className="py-2">BUST</th>
            <th className="py-2">LENGTH</th>
          </tr>
        </thead>

        {/* Size Guide Data */}
        <tbody>
          <tr className="border-b-2 border-[#999999]">
            <td className="py-2">M</td>
            <td className="py-2">78cm</td>
            <td className="py-2">89cm</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

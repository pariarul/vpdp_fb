import React from "react";

const AnnualPlanTableT16 = () => {
  return (
    <div
      className="w-[794px] mx-auto my-6 bg-white text-black text-xs p-4"
      style={{ minHeight: "1122px" }} // A4 portrait height
    >
      {/* TITLE */}
      <h2 className="text-center font-bold text-sm mb-3">
        ஆண்டு திட்டம் (2025–2026 ஆம் ஆண்டு செயல்படுத்த முன்மொழியப்பட்ட
        போகும் திட்டங்கள்) உள்கட்டமைப்பு மற்றும் இதர பொது வேலைகள்
      </h2>

      <table className="w-full border border-black border-collapse text-xs">
        <thead>
          <tr className="text-center font-bold align-middle bg-gray-200 h-[160px]">
            <th className="border border-black w-[4%]">வ. எண்</th>
            <th className="border border-black w-[14%]">
              கிராம ஊராட்சியின்
              <br />
              திட்டத்தின் பெயர்
            </th>
            <th className="border border-black w-[12%]">பணியின் பெயர்</th>
            <th className="border border-black w-[7%]">இடம்</th>
            <th className="border border-black w-[13%]">
              திட்டத்தினால் ஏற்படும்
              <br />
              பொது மதிப்பீடு
            </th>
            <th className="border border-black w-[5%]">
              <div className="rotate-90 whitespace-nowrap">ஒப்புதல் எண்</div>
            </th>
            <th className="border border-black w-[5%]">
              <div className="rotate-90 whitespace-nowrap">தொடக்க தேதி</div>
            </th>
            <th className="border border-black w-[7%]">
              <div className="rotate-90 whitespace-nowrap">
                நிறைவு
                <br />
                செய்யப்படும்
                <br />
                தேதி
              </div>
            </th>
            <th className="border border-black w-[6%]">
              <div className="rotate-90 whitespace-nowrap">செலவு</div>
            </th>
            <th className="border border-black w-[7%]">
              <div className="rotate-90 whitespace-nowrap">குறிப்பு</div>
            </th>
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: 15 }).map((_, index) => (
            <tr key={index} className="h-12">
              <td className="border border-black text-center">{index + 1}</td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
              <td className="border border-black"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AnnualPlanTableT16;

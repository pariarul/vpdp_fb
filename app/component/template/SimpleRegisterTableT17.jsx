import React from "react";

const SimpleRegisterTableT17 = ({ district, block, village }) => {
  return (
    <div
      className="w-[794px] mx-auto my-6 bg-white text-black text-sm  p-4"
      style={{ minHeight: "1122px" }} // A4 portrait height
    >
      {/* TITLE */}
      <h2 className="text-center font-bold text-base mb-4">
        {block} ஊராட்சி ஒன்றியம் – {village} கிராம ஊராட்சி
      </h2>

      <table className="w-full border border-black border-collapse text-sm">
        <thead>
          <tr className="font-bold text-center bg-gray-200">
            <th className="border border-black w-[8%] py-2">வ. எண்</th>
            <th className="border border-black w-[32%] py-2">பெயர்</th>
            <th className="border border-black w-[20%] py-2">கைபேசி எண்</th>
            <th className="border border-black w-[32%] py-2">கையொப்பம்</th>
          </tr>
        </thead>

        <tbody>
          {Array.from({ length: 20 }).map((_, index) => (
            <tr key={index} className="h-10">
              <td className=" text-center">{index + 1}</td>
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

export default SimpleRegisterTableT17;

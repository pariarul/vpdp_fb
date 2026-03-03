import React from "react";

const VillageDetailsT5 = ({
  village,
  district,
  block,smallvillage,
}) => {
  return (
    <div className="w-[794px] h-[1123px] mx-auto my-6 p-8 bg-white text-black font-sans ">

      {/* Title */}
      <h2 className="text-center font-bold text-lg mb-1">
        கிராம ஊராட்சி வளர்ச்சி திட்டம்
      </h2>
      <h3 className="text-center font-bold text-base mb-6">
        VILLAGE PANCHAYAT DEVELOPMENT PLAN <br /> 2025 - 2026
      </h3>

      {/* Main Table */}
      <table className="w-full border border-black border-collapse text-sm">
        <tbody>
          <tr>
            <td className="border border-black p-2 w-[35%]">
              கிராம ஊராட்சியின் பெயர்
            </td>
            <td className="border border-black p-2 w-[5%] text-center">:</td>
            <td className="border border-black p-2 w-[60%] text-center font-bold">
              {village}
            </td>
          </tr>

          <tr className="h-[350px]">
            <td className="border border-black p-2 align-middle">
             குக்கிராமம்			
            </td>
            <td className="border border-black text-center">:</td>
            <td className="border border-black text-center font-bold">
             {smallvillage}
            </td>
          </tr>

          <tr>
            <td className="border border-black p-2">வட்டாரம்</td>
            <td className="border border-black text-center">:</td>
            <td className="border border-black text-center font-bold">
              {block}
            </td>
          </tr>

          <tr>
            <td className="border border-black p-2">மாவட்டம்</td>
            <td className="border border-black text-center">:</td>
            <td className="border border-black text-center font-bold">
              {district}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Date Table */}
      <table className="w-full border border-black border-collapse text-sm mt-26">
        <tbody>
          <tr>
            <td className="border border-black p-2 w-[35%]">
             கிராம சபை,<br /> இந்த திட்டத்தை அங்கீகரித்த நாள்			
			

            </td>
            <td className="border border-black p-2 w-[5%] text-center">:</td>
            <td className="border border-black p-2 w-[60%] text-center font-bold">
              -
            </td>
          </tr>
        </tbody>
      </table>

    </div>
  );
};

export default VillageDetailsT5;

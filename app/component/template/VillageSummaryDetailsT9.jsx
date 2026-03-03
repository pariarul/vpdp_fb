import React from "react";

const VillageSummaryDetailsT9 = ({
  district,
  block,
  village,
  wardCount,
  habitationCount,
  habitationPopulation,
}) => {
  return (
    <div className="w-[794px] h-[1123px] mx-auto my-6 p-4 bg-white text-black text-[10px] ">

      {/* Title */}
      <h2 className="text-center text-lg font-bold mb-4">
        வறுமை ஒழிப்புத் திட்டம் 	2025 - 2026
      </h2>

      <h4 className="ml-5 text-[12px]">I. வறுமை ஒழிப்புத் திட்டம்		</h4>
      <h4 className="ml-5 text-[12px]">1. அடிப்படைத் தகவல்கள்			</h4>

      <table className=" ml-5 w-[750px] border border-black border-collapse h-[900px] mt-5">
        <tbody>

          <tr>
            <td className="border border-black p-2 w-[8%] text-center">i</td>
            <td className="border text-sm border-black p-2 w-[62%]">மாவட்டத்தின் பெயர்</td>
            <td className="border border-black p-2 w-[30%] text-center font-bold">{district}</td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">ii</td>
            <td className="border text-sm border-black p-2">ஒன்றியத்தின் பெயர்
</td>
            <td className="border border-black p-2 text-center font-bold">{block}</td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">iii</td>
            <td className="border text-sm border-black p-2">கிராம ஊராட்சியின் பெயர்</td>
            <td className="border border-black p-2 text-center font-bold">{village}</td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">iv</td>
            <td className="border text-sm border-black p-2">வார்டுகளின் எண்ணிக்கை</td>
            <td className="border border-black p-2 text-center font-bold">{wardCount}</td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">v</td>
            <td className="border text-sm border-black p-2">குக்கிராமங்களின் எண்ணிக்கை 
</td>
            <td className="border border-black p-2 text-center font-bold">{habitationCount}</td>
          </tr>

          <tr className="h-[280px]">
            <td className="border border-black p-2 text-center align-center">vi</td>
            <td className="border text-sm border-black p-2 align-center">குக்கிராமங்களின் பெயர் </td>
            <td className="border border-black p-2 text-center font-bold align-middle">{habitationPopulation}</td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">vii</td>
            <td className="border text-sm border-black p-2">சுய உதவிக்குழு கூட்டமைப்பின் பெயர்
</td>
            <td className="border border-black p-2"></td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">viii</td>
            <td className="border text-sm border-black p-2">சுய உதவிக்குழு கூட்டமைப்பில் உள்ள சுய உதவிக்குழுக்களின் எண்ணிக்கை 
</td>
            <td className="border border-black p-2"></td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">ix</td>
            <td className="border text-sm border-black p-2">
              வட்டார அளவிலான கூட்டமைப்பில் உள்ள கிராம கூட்டமைப்பின் எண்ணிக்கை

            </td>
            <td className="border border-black p-2"></td>
          </tr>

          <tr>
            <td className="border border-black p-2 text-center">x</td>
            <td className="border text-sm border-black p-2">
              வட்டார அளவிலான கூட்டமைப்பு (BMMU) அலுவலக மேலாளரின் பெயர் மற்றும் அலுவலக தொலைபேசி எண்
            </td>
            <td className="border border-black p-2"></td>
          </tr>

        </tbody>
      </table>
    </div>
  );
};

export default VillageSummaryDetailsT9;

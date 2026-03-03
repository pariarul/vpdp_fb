import React from "react";

const FinancialSourcesTableT15 = () => {
  return (
    <div
      className="w-[794px] mx-auto my-6 bg-white text-black text-sm  p-4"
      style={{ minHeight: "1122px" }} // A4 portrait height
    >
      {/* TITLE */}
      <h1 className="text-center font-bold text-lg mb-4">
        கிராம ஊராட்சியின் நிதி ஆதாரங்கள் – 2025 - 2026
      </h1>

      <table className="w-full border border-black border-collapse text-sm">
        <thead>
          <tr className="font-bold text-center bg-gray-200">
            <th className="border border-black w-[6%] py-2">வ. எண்</th>
            <th className="border border-black w-[64%] py-2">
              கிராம ஊராட்சியின் வரவினங்கள்
            </th>
            <th className="border border-black w-[30%] py-2">
              2025 - 26 ஆம் ஆண்டிற்கான
              <br />
              எதிர்பார்க்கப்படும் வரவினங்கள்
            </th>
          </tr>
        </thead>

        <tbody>
          {/* SECTION 1 */}
          <tr>
            <td colSpan={3} className="border border-black font-bold px-2 py-1">
              1. பல்வகை வரவினங்கள்
            </td>
          </tr>

          {[
            "வீட்டு வரி",
            "தொழில் வரி",
            "குடிநீர் வரி",
            "தண்ணீருக்கான நிர்வாகக் (பி) வரிச்சார்பு கட்டணங்களான குடிநீர் வரி",
            "ஊராட்சியின் வழிகாட்டும் தொகை வரி (நில வரி)",
            "கட்டணங்கள் மற்றும் அபராதங்கள்",
            "வியாபாரங்கள் மற்றும் தொழில்களுக்கு தொழில் உரிமக் கட்டணம்",
            "கட்டட வரி மற்றும் அனுமதி கட்டணம்",
            "பேருந்து நிலையம் மற்றும் வாகன நிறுத்த கட்டணங்கள்",
            "ஊராட்சி சொத்துக்களின் வாடகை மற்றும் உபயோக கட்டணம்",
            "பொது துப்புரவு கட்டணம்",
            "தனித்துவமான மற்றும் அபராதத் தொகை",
            "தொழில் கட்டணம்",
          ].map((item, index) => (
            <tr key={index}>
              <td className="  py-1"></td>
              <td className="border border-black px-2 py-1">{item}</td>
              <td className="border border-black py-1"></td>
            </tr>
          ))}

          {/* SECTION 2 */}
          <tr>
            <td colSpan={3} className="border border-black font-bold px-2 py-1">
              2. மாநில வருவாய்கள்
            </td>
          </tr>

          {[
            "மாநில நிதி ஆதாரம் மானியம்",
            "மத்திய நிதி ஆதாரம் மானியம்",
            "அரசால் ஒதுக்கப்படும் ஊராட்சிக்கு அனுப்பிக்கப்படும் மானியங்கள்",
            "2-ம் பரிசு வரி",
            "மீன் பாசி குத்தகை",
            "சந்தைகள், தோப்புகள் மற்றும் சுங்கக் கட்டண வருவாய்",
            "திருவிழா மற்றும் கண்காட்சி வருவாய்கள்",
            "ஊராட்சிக்கு வழங்கப்படும் கட்டணங்கள், அபராதங்கள், உதவித்தொகைகள்",
            "பிற்பட்ட மக்களிடம் இருந்து பெறப்படும் உதவித் தொகை / வாடகை வருவாய்கள்",
            "சுற்றுச்சூழல் ஊராட்சி கட்டுப்பாட்டில் உள்ள தோட்டங்களின் வருமானம்",
            "சாலைகளுக்கு விதிக்கப்பட்ட சுங்க வரி வசூல் செய்யப்படும் வட்டி",
          ].map((item, index) => (
            <tr key={index}>
              <td className=" py-1"></td>
              <td className="border border-black px-2 py-1">{item}</td>
              <td className="border border-black py-1"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FinancialSourcesTableT15;

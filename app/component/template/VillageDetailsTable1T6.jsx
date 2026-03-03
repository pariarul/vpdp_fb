import React from "react";

const VillageDetailsTable1T6  = () => {
  return (
    <div className="w-[794px] h-[1123px] mx-auto my-6 p-6 bg-white text-black text-sm ">

      <table className="w-full border border-black border-collapse">
        <thead>
          <tr>
            <th className="border border-black p-2 w-[8%] text-center">வ.<br />எண்</th>
            <th className="border border-black p-2 w-[62%] text-center">புள்ளி விபரங்கள்</th>
            <th className="border border-black p-2 w-[30%] text-center">தகவல்கள் / எண்ணிக்கை</th>
          </tr>
        </thead>

        <tbody>
          {/* Part 1 Header */}
          <tr>
            <td className="border border-black p-2 font-bold text-center" colSpan={3}>
              பகுதி - 1 : கிராம ஊராட்சியின் அடிப்படை புள்ளி விபரங்கள்
            </td>
          </tr>

          {/* 1.1 மக்கள் தொகை */}
          <tr>
            <td className="border border-black p-2 align-top text-center">1.1</td>
            <td className="border border-black p-2 font-bold">மக்கள் தொகை</td>
            <td className="border border-black"></td>
          </tr>
          {["ஆண்கள்", "பெண்கள்", "திருநங்கைகள்", "மொத்தம்"].map((item, i) => (
            <tr key={i}>
              <td className="border border-black"></td>
              <td className="border border-black p-2 pl-6">{item}</td>
              <td className="border border-black"></td>
            </tr>
          ))}

          {/* 1.2 வீடுகள் */}
          <tr>
            <td className="border border-black p-2 align-top text-center">1.2</td>
            <td className="border border-black p-2 font-bold">குடும்பங்கள்</td>
            <td className="border border-black"></td>
          </tr>
          {["ஆதிதிராவிடர்", "பழங்குடியினர்", "இதர", "மொத்தம்"].map((item, i) => (
            <tr key={i}>
              <td className="border border-black"></td>
              <td className="border border-black p-2 pl-6">{item}</td>
              <td className="border border-black"></td>
            </tr>
          ))}

          {/* 1.3 பழங்குடியினர் */}
          <tr>
            <td className="border border-black p-2 align-top text-center">1.3</td>
            <td className="border border-black p-2 font-bold">மாற்று  திருநாளிகள்</td>
            <td className="border border-black"></td>
          </tr>
          {[
            "கணபரன் உல்டர்",
            "காடு கொல்லர்",
            "நடுக்குவள்ளர்",
            "இவை தவிர",
            "மொத்தம்",
          ].map((item, i) => (
            <tr key={i}>
              <td className="border border-black"></td>
              <td className="border border-black p-2 pl-6">{item}</td>
              <td className="border border-black"></td>
            </tr>
          ))}

          {/* 1.4 வேலைவாய்ப்பு */}
          <tr>
            <td className="border border-black p-2 text-center">1.4</td>
            <td className="border border-black p-2 font-bold">வாழ்வ தரம்</td>
            <td className="border border-black"></td>
          </tr>

          {/* 1.4.1 வேலைவாய்ப்பு விவரம் */}
          <tr>
            <td className="border border-black p-2 text-center">1.4.1</td>
            <td className="border border-black p-2 font-bold">
              வாழ்வ தரம் (குடும்ப எண்ணிக்கை)
            </td>
            <td className="border border-black"></td>
          </tr>

          {[
            "வேளாண்மை தொழில்",
            "வேளாண்மை சார்ந்த தொழில்",
            "கைத்தொழில்",
            "வியாபாரம் / சில்லறை தொழில்",
            "பாரம்பரிய தொழில்",
            "தொழிலாளர் நலன்",
            "அரசு வேலை",
            "இதரவை (குறிப்பிட) (MGNREGS)",
            "மொத்தம்",
          ].map((item, i) => (
            <tr key={i}>
              <td className="border border-black"></td>
              <td className="border border-black p-2 pl-6">{item}</td>
              <td className="border border-black"></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VillageDetailsTable1T6 ;

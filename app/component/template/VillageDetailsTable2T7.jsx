import React from "react";

const VillageDetailsTable2T7 = ( ) => {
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
          {/* 1.5 வசதிகள் */}
          <tr>
            <td className="border border-black p-2 align-top text-center">1.5</td>
            <td className="border border-black p-2 font-bold">கால்நடை (எண்ணிக்கை)</td>
            <td className="border border-black"></td>
          </tr>

          {[
            "பசுக்கள்",
            "எருமை மாடுx",
            "ஆடுகள்",
            "கோழிகள்",
            "பன்றிகள்",
            "வாத்துகள்",
            "மற்றவை(குறிப்பிட)",
            "மொத்தம்",
          ].map((item, i) => (
            <tr key={i}>
              <td className="border border-black"></td>
              <td className="border border-black p-2 pl-6">{item}</td>
              <td className="border border-black"></td>
            </tr>
          ))}

          {/* 1.6 வீடுகளின் பொதுவான நிலை */}
          <tr>
            <td className="border border-black p-2 align-top text-center">1.6</td>
            <td className="border border-black p-2 font-bold">குடும்ப பொருளாதலா நிலை</td>
            <td className="border border-black"></td>
          </tr>

          {[
            "மிகவும் ஏழை",
            "ஏழை",
            "நடுத்தர குடும்பத்தினர்",
            "வசதி சாதக குடும்பத்தினர்",
            "மொத்தம்",
          ].map((item, i) => (
            <tr key={i}>
              <td className="border border-black"></td>
              <td className="border border-black p-2 pl-6">{item}</td>
              <td className="border border-black"></td>
            </tr>
          ))}

          {/* 1.7 விவசாய நிலங்கள் */}
          <tr>
            <td className="border border-black p-2 align-top text-center">1.7</td>
            <td className="border border-black p-2 font-bold">வீடுகளின் வகை</td>
            <td className="border border-black"></td>
          </tr>
          

          {[
            "குடிசை",
            "ஒட்டுச வீடுகள்",
            "அரசு திட்டங்களின் கீழ் நிலம்  வீடுகள்",
            "மாடி வீடுகள்",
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

export default VillageDetailsTable2T7;

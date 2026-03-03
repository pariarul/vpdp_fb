import React from "react";

const KurippugalTablePart4T13 = () => {
  return (
    <div
      className="w-[794px] mx-auto my-6 bg-white text-black text-sm  p-4"
      style={{ minHeight: "1122px" }} // Approx A4 portrait height
    >
      {/* HEADING */}
      <h2 className="text-center font-bold text-base mb-4">
        பொதுப்பணிகள் மற்றும் பொதுச் சேவைகள் திட்டம்
      </h2>

      <table className="w-full border border-black border-collapse text-sm">
        <thead>
          <tr className="text-center font-bold bg-gray-200">
            <th className="border border-black px-2 py-2 w-[5%]">வ. எண்</th>
            <th className="border border-black px-2 py-2 w-[20%]">
              பணி மற்றும் சேவையின் பெயர்
            </th>
            <th className="border border-black px-2 py-2 w-[35%]">
              விவரம்
            </th>
            <th className="border border-black px-2 py-2 w-[15%]">
              சம்பந்தப்பட்ட சட்டம் / விதிமுறை
            </th>
            <th className="border border-black px-2 py-2 w-[25%]">
              சேவைப் பயன்பாடு / பயனாளிகள்
            </th>
          </tr>
        </thead>

        <tbody>
          {/* ROW 12 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">12</td>
            <td className="border border-black px-2 py-2">
              பொது கழிவுநீர் வசதி
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் பொதுக் கழிவுநீர் வசதி ஏற்படுத்தப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              பொதுச் சுகாதார சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              ஊராட்சியில் வசிக்கும் பொதுமக்கள்
            </td>
          </tr>

          {/* ROW 13 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">13</td>
            <td className="border border-black px-2 py-2">
              பள்ளி, அங்கன்வாடி கட்டடங்கள்
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் பள்ளிகள் மற்றும் அங்கன்வாடி கட்டடங்கள் சீரமைக்கப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              பள்ளிக் கல்வி சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              மாணவர்கள், ஆசிரியர்கள் மற்றும் பெற்றோர்கள்
            </td>
          </tr>

          {/* ROW 14 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">14</td>
            <td className="border border-black px-2 py-2">
              பொது விழிப்புணர்வு திட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் பொது விழிப்புணர்வு திட்டங்கள் மூலம் மக்கள் நலன் மேம்படுத்தப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              சமூக நல சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              பொதுமக்கள், இளைஞர்கள் மற்றும் பெண்கள்
            </td>
          </tr>

          {/* ROW 15 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">15</td>
            <td className="border border-black px-2 py-2">
              அடிப்படை வசதிகள் மேம்பாடு
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் அடிப்படை வசதிகள் மேம்படுத்தப்பட்டு பொதுமக்களுக்கு பயன்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              அரசு வழங்கும் சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              12345 குடியிருப்புகளில் வசிக்கும் பொதுமக்கள்
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default KurippugalTablePart4T13;

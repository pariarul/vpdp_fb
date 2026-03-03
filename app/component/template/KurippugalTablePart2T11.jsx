import React from "react";

const KurippugalTablePart2T11 = () => {
  return (
    <div
      className="w-[794px] mx-auto my-6 bg-white text-black text-sm  p-4"
      style={{ minHeight: "1122px" }} // A4 height in pixels (portrait, 96dpi)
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
          {/* ROW 5 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">5</td>
            <td className="border border-black px-2 py-2">
              சாலை, குடிநீர் மற்றும் பிற வசதிகள் ஏற்பாடு
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் சாலை, குடிநீர் மற்றும் பிற வசதிகள் வார்டுகள் தத்தமது செய்யப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              அரசு வழங்கும் சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              பொதுமக்கள், விவசாயிகள், மாணவர்கள் மற்றும் பொதுச் சேவைகள் பெறுபவர்கள்
            </td>
          </tr>

          {/* ROW 6 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">6</td>
            <td className="border border-black px-2 py-2">
              ஊரக வளர்ச்சி திட்டங்கள்
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் ஊரக வளர்ச்சி திட்டங்கள் வழங்கப்பட வேண்டும்.
              <hr className="my-2 border-black" />
              குடிநீர் வழங்கல், சாலை வசதி மற்றும் அடிப்படை வசதிகள் மேம்படுத்தப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              அரசு வழங்கும் சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              ஊராட்சியில் வசிக்கும் அனைத்து பொதுமக்கள்
            </td>
          </tr>

          {/* ROW 7 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">7</td>
            <td className="border border-black px-2 py-2">
              வேலைவாய்ப்பு
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் வேலைவாய்ப்பு திட்டங்கள் செயல்படுத்தப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              அரசு வழங்கும் சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              வேலை தேடும் இளைஞர்கள் மற்றும் பொதுமக்கள்
            </td>
          </tr>

          {/* ROW 8 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">8</td>
            <td className="border border-black px-2 py-2">
              கழிவுநீர் கால்வாய்
            </td>
            <td className="border border-black px-2 py-2">
              கழிவுநீர் கால்வாய்கள் அமைத்து சுத்தமாக பராமரிக்க வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              அரசு வழங்கும் சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              பொதுமக்கள் சுகாதார பாதுகாப்பு
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default KurippugalTablePart2T11;

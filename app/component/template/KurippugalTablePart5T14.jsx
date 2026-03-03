import React from "react";

const KurippugalTablePart5T14 = ({ village }) => {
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
          {/* ROW 16 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">16</td>
            <td className="border border-black px-2 py-2">
              மரத்தூண், நிழற்குடை, மின்கம்பங்கள் மற்றும் இதரவை
            </td>
            <td className="border border-black px-2 py-2">
              {village} ஹெக்டேரில் கிராம மக்களுக்கு மரத்தூண், நிழற்குடை,
              மின்கம்பங்கள் போன்ற அடிப்படை வசதிகள் ஏற்படுத்தப்பட வேண்டும்.
              <hr className="my-2 border-black" />
              எங்களது ஊராட்சியில் மேற்கண்ட வசதிகள் உள்ளன.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              மரச்சூழல் சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              தெரு ஓரங்களில் நிழல், பொதுமக்கள் பயன்பாடு
            </td>
          </tr>

          {/* ROW 17 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">17</td>
            <td className="border border-black px-2 py-2">
              கான்கிரீட் நடைபாதை, குடிநீர் தொட்டி மற்றும் பிற
            </td>
            <td className="border border-black px-2 py-2">
              {village} ஹெக்டேரில் கிராமத்தில் உள்ள கான்கிரீட் நடைபாதை,
              குடிநீர் தொட்டி மற்றும் இதர வசதிகள் அமைக்கப்பட வேண்டும்.
              <hr className="my-2 border-black" />
              கான்கிரீட் நடைபாதை மற்றும் குடிநீர் தொட்டி போன்றவை செய்யப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              கான்கிரீட் சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              கான்கிரீட் நடைபாதை பயன்படுத்தும் பொதுமக்கள்
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default KurippugalTablePart5T14;

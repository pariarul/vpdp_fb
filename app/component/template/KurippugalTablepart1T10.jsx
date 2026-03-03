import React from "react";

const KurippugalTablepart1T10 = ({ village }) => {
  return (
    <div
      className="w-[794px] mx-auto my-6 bg-white text-black text-[13px]  p-4"
      style={{ minHeight: "1122px" }}
    >
      {/* HEADING */}
      <h2 className="text-center font-bold text-[18px] mb-4">
        பொதுப்பணிகள் மற்றும் பொதுச் சேவைகள் திட்டம்
      </h2>

      <table className="w-full border border-black border-collapse">
        <thead>
          <tr className="text-center font-bold bg-gray-200">
            <th className="border border-black w-[5%] p-2">வ. எண்</th>
            <th className="border border-black w-[20%] p-2">
              பணி மற்றும் சேவையின் பெயர்
            </th>
            <th className="border border-black w-[35%] p-2">
              விவரம்
            </th>
            <th className="border border-black w-[20%] p-2">
              சம்பந்தப்பட்ட சட்டம் / விதிமுறைகள்
            </th>
            <th className="border border-black w-[20%] p-2">
              தேவையான உத்தரவுகள்
            </th>
          </tr>
        </thead>

        <tbody className="align-top">

          {/* ROW 1 */}
          <tr>
            <td className="border border-black p-2 text-center">1</td>

            <td className="border border-black p-2">
              சாலை வசதி
            </td>

            <td className="border border-black p-2 leading-relaxed">
              <span className="font-bold ">{village}</span> ஊராட்சியில் அமைந்துள்ள சாலை வசதிகள்
              பின்வருமாறு உள்ளன:
              <br /><br />
              வார்டு சாலைகள்
              <br />
              மற்றும்
              <br />
              மாநில நெடுஞ்சாலைகள்
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              நெடுஞ்சாலை துறை
              <br />
              மற்றும்
              <br />
              நகர வளர்ச்சி துறை
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              சேதமடைந்த சாலைகளை
              <br />
              சரிசெய்ய வேண்டும்
            </td>
          </tr>

          {/* ROW 2 */}
          <tr>
            <td className="border border-black p-2 text-center">2</td>

            <td className="border border-black p-2">
              குடிநீர் வசதிகள்
            </td>

            <td className="border border-black p-2 leading-relaxed">
              <span className="font-bold ">{village}</span> ஊராட்சியில் கிராம மக்களுக்கு
              டேங்க் / கிணறு / மினி டேங்க் /
              கை பம்ப் ஆகியவற்றின் மூலம் குடிநீர்
              வழங்கப்பட்டு வருகிறது.
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              நகர வளர்ச்சி துறை
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              தேவையான டேங்க், கிணறு,
              மினி டேங்க், கை பம்ப் ஆகியவை
              அமைக்க வேண்டும்
            </td>
          </tr>

          {/* ROW 3 */}
          <tr>
            <td className="border border-black p-2 text-center">3</td>

            <td className="border border-black p-2">
              நீர் பாசன கட்டுமான பணிகள்
            </td>

            <td className="border border-black p-2 leading-relaxed">
              நீர் பாசன முறைகள் மூலம்
              மக்களுக்கு பயனளிக்கும்
              நீர்நிலைகள் மற்றும் கால்வாய்கள்
              முறையாக பராமரிக்கப்படுகிறது.
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              நகர வளர்ச்சி துறை
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              சேதமடைந்துள்ள
              கால்வாய்களை சரிசெய்ய வேண்டும்
            </td>
          </tr>

          {/* ROW 4 */}
          <tr>
            <td className="border border-black p-2 text-center">4</td>

            <td className="border border-black p-2">
              பள்ளி (உருசை, ஆரம்ப,
              மதிய உணவு, சத்துணவு
              கூடங்கள் மற்றும் பிற…)
            </td>

            <td className="border border-black p-2 leading-relaxed">
              எங்கள் ஊராட்சியில் 8 பள்ளிகள் உள்ளன.
              அதில் அரசு மற்றும் தனியார் நிர்வாகங்கள் உள்ளன.
              <br /><br />
              பள்ளிகளுக்கு தேவையான அடிப்படை வசதிகள்
              வழங்கப்பட்டு வருகிறது.
              <br /><br />
              மதிய உணவு திட்டத்தின் மூலம் மாணவர்களுக்கு
              தினசரி உணவு வழங்கப்படுகிறது.
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              பள்ளி கல்வி துறை
              <br />
              நகர வளர்ச்சி துறை
            </td>

            <td className="border border-black p-2 text-center font-semibold">
              பள்ளிகளுக்கு தேவையான
              கட்டிடங்கள் மற்றும் அடிப்படை
              வசதிகள் ஏற்படுத்த வேண்டும்
            </td>
          </tr>

        </tbody>
      </table>
    </div>
  );
};

export default KurippugalTablepart1T10;

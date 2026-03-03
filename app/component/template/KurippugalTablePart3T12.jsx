import React from "react";

const KurippugalTablePart3T12 = ({ village }) => {
  return (
    <div
      className="w-[794px] mx-auto my-6 bg-white text-black text-sm  p-4"
      style={{ minHeight: "1122px" }} // A4 height (portrait, 96dpi)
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
          {/* ROW 9 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">9</td>
            <td className="border border-black px-2 py-2">
              தெரு விளக்குகள்
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் தெரு விளக்குகள் சீராக பராமரிக்கப்பட்டு பொதுமக்களுக்கு பயன்பட வேண்டும்.
              <hr className="my-2 border-black" />
              Highmass Light பயன்பாடு அதிகரிக்க வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">
              மின்சார சட்டம்
            </td>
            <td className="border border-black px-2 py-2">
              12345 வார்டுகளில் பொதுமக்கள், வாகன ஓட்டிகள் மற்றும் பயணிகள் பயன்பெற வேண்டும்
            </td>
          </tr>

          {/* ROW 10 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">10</td>
            <td className="border border-black px-2 py-2">
              வீட்டு கட்டடங்கள் / பொதுச் சொத்துகள்
            </td>
            <td className="border border-black px-2 py-2">
              எங்களது ஊராட்சியில் பழுதடைந்த கட்டடங்கள் மற்றும் பொதுச் சொத்துகள் சீரமைக்கப்பட வேண்டும்.
              <hr className="my-2 border-black" />
              29 அரசு கட்டடங்கள் உள்ளன.
            </td>
            <td className="border border-black px-2 py-2">
              <div className="border-b border-black py-2 text-center">
                நகர வளர்ச்சி சட்டம்
              </div>
              <div className="border-b border-black py-2 text-center">
                பஞ்சாயத்து சட்டம்
              </div>
              <div className="py-2 text-center">
                உள்ளாட்சி சட்டம்
              </div>
            </td>
            <td className="border border-black px-2 py-2">
              பொதுமக்கள், அலுவலக ஊழியர்கள் மற்றும் சேவை பெறுவோர்
            </td>
          </tr>

          {/* ROW 11 */}
          <tr className="align-top">
            <td className="border border-black px-2 py-2 text-center">11</td>
            <td className="border border-black px-2 py-2">மின் இணைப்பு</td>
            <td className="border border-black px-2 py-2">
              {village} ஊராட்சியில் உள்ள அனைத்து வீடுகளுக்கும் மின் இணைப்பு வழங்கப்பட்டு முறையாக பராமரிக்கப்பட வேண்டும்.
            </td>
            <td className="border border-black px-2 py-2 text-center">மின்சார சட்டம்</td>
            <td className="border border-black px-2 py-2">
              பொதுமக்கள் மற்றும் வணிக நிறுவனங்கள் பயன்பெற வேண்டும்
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default KurippugalTablePart3T12;

import React from "react";

const VillagePlanApprovalT8 = ({ village }) => {
  return (
    <div className="w-[794px] min-h-[1123px] mx-auto my-4 bg-white text-black text-[10px] border-2 border-black">

      {/* Title */}
      <div className="text-center text-lg font-bold border-b border-black p-2">
        29 இணைகளின் மீது கிராம ஊராட்சியின் அதிகாரங்கள்
        <br />
        
      </div>
      <div className="text-center  text-lg font-bold border-b border-black p-2">
        (பிரிவு - 257 தமிழ்நாடு ஊராட்சிகள் சட்டம்)
      </div>

      <div className="text-center text-lg font-bold border-b border-black p-2">
        கிராம ஊராட்சியின் கடமைகள் மற்றும் மேற்கொள்ளப்பட வேண்டிய
        பணிகளின் விபரங்கள்
      </div>

      <table className=" ml-5 w-[760px] border-collapse border border-black mt-14">
        <thead>
          <tr>
            <th className="border border-black w-[4%] text-center">வ.<br />எண்</th>

            <th className="border border-black w-[6%] h-20">
              <div className="rotate-90 whitespace-nowrap text-center">
                செயல்பாட்டு
                <br />
                 வகை
              </div>
            </th>

            <th className="border border-black w-[8%]">
              <div className="rotate-90 whitespace-nowrap text-center">
                பொருள்
              </div>
            </th>

            <th className="border border-black w-[12%] text-center">
              அதிகாரங்கள் / பொறுப்புகள்
            </th>

            <th className="border border-black w-[70%] text-center">
              கடந்த ஐந்து ஆண்டுகளில் மேற்கொள்ளப்பட்ட நடவடிக்கைகள்
            </th>
          </tr>
        </thead>

        <tbody className="h-[700px]">

          {/* Row 1 */}
          <tr>
            <td className="border border-black text-center" rowSpan={3}>1</td>

            <td className="border border-black text-center font-bold" rowSpan={3}>
            வேளாண்மை துறை
            </td>
            <td className="border border-black text-center font-bold" rowSpan={3}>
            வேளாண்மை மற்றும் வேளாண்மை விரிவாக்கம்
            </td>
            


            <td className="border border-black p-2 font-bold">
              பயனாளிகளை அடையாளம் காணுதல்
            </td>

            <td className="border border-black p-2 leading-relaxed text-justify">
              <span className="font-bold text-black">{village} </span> ஊராட்சியில் வேளாண்மை மற்றும் வேளாண்மை பயனாளிகளை ஊராட்சியில் செயல்படும் வேளாண்மை துறை ஊழியர்கள் மூலம் பயனாளிகளை அடையாளம் காண்டிடும். அவர்களுக்கு தேவையான மானியம் வழங்கப்படும்.
            </td>
          </tr>

          <tr>
          

            <td className="border border-black p-2 font-bold">
              கிடைத்தின் செயல்படுத்தும் விதம்
            </td>

            <td className="border border-black p-2 leading-relaxed text-justify">
               <span className="font-bold text-black">{village} </span>ஊராட்சியில் வேளாண்மை துறையில் அவர்களுக்கு தேவையான உதவிகள் மானியமையில் வழங்கப்படும் மூலம் இந்த திட்டத்தை எளிமையாக செயல்படுத்த முடியும்.
            </td>
          </tr>

          <tr>
            <td className="border border-black p-2 font-bold">
             விவசாயிகளுக்கு கிடைக்கும் ஆதாரங்களை வழங்குதல்
            </td>
            <td className="border border-black p-2 leading-relaxed text-justify">
               <span className="font-bold text-black">{village} </span>  ஊராட்சியில் வேளாண்மை துறையில் அவர்களுக்கு தேவையான விவசாய கிடங்குகள் அமைப்பதன் மூலம் அதிகமான பொருட்களை கிடங்குகளில் வைத்தும், தேவையான நேரத்திற்கு நல்ல முறையில் வழங்கப்படும். இந்த திட்டத்தை எளிமையாக செயல்படுத்த முடியும்.
            </td>
          </tr>
      
{/* Row 2 */}
<tr>
  <td className="border border-black text-center" rowSpan={2}>2</td>

  <td className="border border-black text-center font-bold" rowSpan={2}>
    வருவாய்த் துறை
  </td>

  <td className="border border-black text-center font-bold">
    நிலச்சரிதத்தில் (ப) மாற்றம் வேண்டப்படுகிறது
  </td>

  <td className="border border-black p-2 font-bold">
    1. அரசு ஏரி புறம்போக்கு உட்புறத்தில் நீர் வரத்து மற்றும் அடைபான் கான்கரி
  </td>

  <td className="border border-black p-2 leading-relaxed text-justify">
    <span className="font-bold text-black">{village}</span> ஊராட்சியில் வருவாய்த் துறையில்
    நிலச்சரிதத்திற்குருத்த (ம) மண் வளப்படுத்தப்படுபு மூலம்
    ஏற்கனவே விவசாயிகள் பயன்படுத்தப்பட்டு இருக்கும்
    நிலங்கள் மற்றும் 20 ஆண்டுகளுக்கு மேலாக விவசாயம்
    செய்து வரும் மக்களுக்கு அவர்களின் பெயரில் பட்டா
    மாற்றம் செய்து வைக்கவும் அரசு உதவி செய்கின்றது.
    ஏற்கனவே பயன்படுத்தப்படும் நிலங்களை ஊரக ஏரி
    மக்களுக்கு உரிமை நிலம் வழங்க முடியும்.
  </td>
</tr>

{/* Row 3 */}
<tr>
  <td className="border border-black text-center font-bold">
    நிலச்சரிதத்தில் (ம) மாற்றம் வேண்டப்படுகிறது
  </td>

  <td className="border border-black p-2 font-bold">
    2. நிலத்திற்கு உரிமை கோருதல்
  </td>

  <td className="border border-black p-2 leading-relaxed text-justify">
    <span className="font-bold text-black">{village}</span> ஊராட்சியில் வருவாய்த் துறையில்
    நிலச்சரிதத்திற்குருத்த (ம) மண் வளப்படுத்தப்படுபு மூலம்
    ஏற்கனவே பயன்படுத்தப்படும் நிலங்களை ஊரக ஏரி
    மக்களுக்கு உரிமை நிலம் வழங்க முடியும்.
  </td>
</tr>

   

        </tbody>
      </table>

    </div>
  );
};

export default VillagePlanApprovalT8;

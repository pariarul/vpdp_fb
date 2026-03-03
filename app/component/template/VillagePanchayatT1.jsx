"use client";
import React from "react";

const DISTRICT_IMAGE_MAP = {
  "அரியலூர்": "/districts/ARIYALUR.jpg",
  "சென்னை": "/districts/CHENNAI.jpg",
  "கோயம்புத்தூர்": "/districts/COIMBATORE.jpg",
  "கடலூர்": "/districts/CUDDALORE.jpg",
  "தர்மபுரி": "/districts/DHARMAPURI.jpg",
  "திண்டுக்கல்": "/districts/DINDIGUL.jpg",
  "ஈரோடு": "/districts/ERODE.jpg",
  "காஞ்சிபுரம்": "/districts/KANCHIPURAM.jpg",
  "கன்னியாகுமரி": "/districts/KANYAKUMARI.jpg",
  "கரூர்": "/districts/KARUR.jpg",
  "கிருஷ்ணகிரி": "/districts/KRISHNAGIRI.jpg",
  "மதுரை": "/districts/MADURAI.jpg",
  "நாகப்பட்டினம்": "/districts/NAGAPATTINAM.jpg",
  "நாமக்கல்": "/districts/NAMAKKAL.jpg",
  "பெரம்பலூர்": "/districts/PERAMBALUR.jpg",
  "புதுக்கோட்டை": "/districts/PUDUKKOTTAI.jpg",
  "ராமநாதபுரம்": "/districts/RAMANATHAPURAM.jpg",
  "சேலம்": "/districts/SALEM.jpg",
  "சிவகங்கை": "/districts/SIVAGANGA.jpg",
  "தஞ்சாவூர்": "/districts/THANJAVUR.jpg",
  "தேனி": "/districts/THENI.jpg",
  "தூத்துக்குடி": "/districts/THOOTHUKUDI.jpg",
  "திருச்சிராப்பள்ளி": "/districts/TIRUCHIRAPPALLI.jpg",
  "திருநெல்வேலி": "/districts/TIRUNELVELI.jpg",
  "திருப்பூர்": "/districts/TIRUPPUR.jpg",
  "வேலூர்": "/districts/VELLORE.jpg",
  "விழுப்புரம்": "/districts/VILUPPURAM.jpg",
  "விருதுநகர்": "/districts/VIRUDHUNAGAR.jpg",
};

// fallback image
const DEFAULT_IMAGE = "/hero.jpg";

const VillagePanchayatT1 = ({ district, block, village }) => {
  // 🔑 IMPORTANT: trim only (NO lowercase)
  const cleanDistrict = district.trim();

  const heroImage =
    DISTRICT_IMAGE_MAP[cleanDistrict] || DEFAULT_IMAGE;

  return (
    <div className="w-[794px] h-[1123px] mx-auto my-5 p-5 border-[3px] border-black bg-white font-sans">

      {/* TOP LOGOS */}
      <div className="flex justify-between mb-3">
        <img src="/heard1.jpg" className="w-[120px] h-[90px]" />
        <img src="/heard2.jpg" className="w-[120px] h-[90px]" />
        <img src="/heard3.jpg" className="w-[120px] h-[90px]" />
      </div>

      {/* TITLE */}
      <div className="border-[6px] border-blue-700 rounded-3xl py-4">
        <h2 className="font-extrabold text-orange-600 text-[20px] ml-12">
          கிராம ஊராட்சி வளர்ச்சி திட்டம் - 2025-2026
        </h2>

        <h3 className="font-bold text-blue-700 text-[20px] ml-12 mt-2">
          (VILLAGE PANCHAYAT DEVELOPMENT PLAN - 2025-2026)
        </h3>

        <h2 className="font-bold text-green-600 text-[20px] text-center mt-2">
          திட்ட அறிக்கை
        </h2>
      </div>

      {/* DETAILS */}
      <div className="border-[3px] border-red-700 rounded-3xl py-4 mt-5 text-[20px]">
        <p className="font-bold text-red-600 ml-6">
          ஊராட்சி பெயர் :
          <span className="ml-3 text-black">{village || "-"}</span>
        </p>

        <p className="font-bold text-red-600 ml-6">
          ஒன்றியத்தின் பெயர் :
          <span className="ml-3 text-black">{block || "-"}</span>
        </p>

        <p className="font-bold text-red-600 ml-6">
          மாவட்டத்தின் பெயர் :
          <span className="ml-3 text-black">{district || "-"}</span>
        </p>
      </div>

      {/* ✅ DYNAMIC IMAGE */}
      <div className="mt-6">
        <img
          src={heroImage}
          alt={district}
          className="w-full h-[130mm] object-cover border border-black"
        />
      </div>


      {/* FOOTER */}
      <div className="border-[2px] border-black rounded-3xl py-4 mt-2">
        <p className="text-center font-bold text-green-700">
          உதவி இயக்குநர் (ஊராட்சிகள்) அலுவலகம்
        </p>

        <p className="text-center font-bold">
          மாவட்ட பெண்குட்ட வாகம் - {district || "-"}
        </p>

        <h3 className="text-center font-bold text-red-900 mt-3">
          RURAL DEVELOPMENT AND PANCHAYAT RAJ DEPARTMENT
        </h3>
      </div>

    </div>
  );
};

export default VillagePanchayatT1;